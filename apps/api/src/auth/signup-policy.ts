/**
 * Who may create a new account (security review R-08, Nov 29 2026). While Solace runs on Gemini's unpaid tier,
 * Google may use prompts to improve its products and its terms say not to send sensitive personal data, so
 * Solace stays a private demo: only listed emails can sign up. Existing accounts are never affected.
 *
 * SIGNUP_ALLOWLIST:
 * - a list of emails (comma, semicolon or space separated): only those can sign up;
 * - "*": sign-up is open to everyone (an explicit choice, for when the data question is solved);
 * - unset or empty: closed in production (fail securely: forgetting the setting closes the door),
 *   open in development and tests.
 */
export type SignupPolicy = (email: string) => boolean;

export const OPEN_SIGNUP: SignupPolicy = () => true;

export function parseAllowlist(value: string | undefined): string[] {
  return (value ?? '')
    .split(/[\s,;]+/)
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export function signupPolicyFromEnv(env: { NODE_ENV: string; SIGNUP_ALLOWLIST?: string | undefined }): SignupPolicy {
  const list = parseAllowlist(env.SIGNUP_ALLOWLIST);
  if (list.includes('*')) return OPEN_SIGNUP;
  if (list.length > 0) {
    const allowed = new Set(list);
    return (email) => allowed.has(email.trim().toLowerCase());
  }
  return env.NODE_ENV === 'production' ? () => false : OPEN_SIGNUP;
}
