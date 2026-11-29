// Security review R-08 (Nov 29 2026): Solace is a private demo while it uses Gemini's unpaid tier.
import { errorResponseSchema } from '@solace/shared';
import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { users } from '../db/schema';
import { PASSWORD, signup, signupBody, useTestDb } from '../test/helpers';
import { parseAllowlist, signupPolicyFromEnv } from './signup-policy';

const ctx = useTestDb();

describe('signupPolicyFromEnv', () => {
  it('a list allows only those emails, case and spaces ignored', () => {
    const allow = signupPolicyFromEnv({ NODE_ENV: 'production', SIGNUP_ALLOWLIST: ' Demo@Example.test, tester@example.test ;' });
    expect(allow('demo@example.test')).toBe(true);
    expect(allow('  TESTER@example.test ')).toBe(true);
    expect(allow('stranger@example.test')).toBe(false);
  });

  it('fails securely: production with no list closes sign-up', () => {
    for (const value of [undefined, '', '  ,; ']) {
      expect(signupPolicyFromEnv({ NODE_ENV: 'production', SIGNUP_ALLOWLIST: value })('anyone@example.test')).toBe(false);
    }
  });

  it('development and tests stay open without a list; "*" opens production on purpose', () => {
    expect(signupPolicyFromEnv({ NODE_ENV: 'development' })('anyone@example.test')).toBe(true);
    expect(signupPolicyFromEnv({ NODE_ENV: 'test' })('anyone@example.test')).toBe(true);
    expect(signupPolicyFromEnv({ NODE_ENV: 'production', SIGNUP_ALLOWLIST: '*' })('anyone@example.test')).toBe(true);
  });

  it('parses comma, semicolon and whitespace separated lists', () => {
    expect(parseAllowlist('a@x.test,b@x.test; c@x.test\nd@x.test')).toEqual(['a@x.test', 'b@x.test', 'c@x.test', 'd@x.test']);
  });
});

describe('POST /auth/signup with a closed or listed policy', () => {
  it('refuses an email that is not listed with 403 signup_closed, and creates nothing', async () => {
    const app = ctx.app({ signupPolicy: signupPolicyFromEnv({ NODE_ENV: 'production', SIGNUP_ALLOWLIST: 'demo@example.test' }) });
    const refused = await app.inject({ method: 'POST', url: '/auth/signup', payload: signupBody({ email: 'stranger@example.test' }) });
    expect(refused.statusCode).toBe(403);
    expect(errorResponseSchema.parse(refused.json()).error.code).toBe('signup_closed');
    expect(await ctx.db.select().from(users).where(eq(users.email, 'stranger@example.test'))).toHaveLength(0);

    const allowed = await app.inject({ method: 'POST', url: '/auth/signup', payload: signupBody({ email: 'Demo@Example.test' }) });
    expect(allowed.statusCode).toBe(201);
  });

  it('existing accounts keep logging in when sign-up is closed', async () => {
    const open = ctx.app();
    await signup(open, { email: 'existing@example.test' });

    const closed = ctx.app({ signupPolicy: signupPolicyFromEnv({ NODE_ENV: 'production' }) });
    const login = await closed.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'existing@example.test', password: PASSWORD },
    });
    expect(login.statusCode).toBe(200);
    const newcomer = await closed.inject({ method: 'POST', url: '/auth/signup', payload: signupBody({ email: 'new@example.test' }) });
    expect(newcomer.statusCode).toBe(403);
  });
});
