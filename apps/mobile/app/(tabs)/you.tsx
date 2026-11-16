import { XP_PER_LEVEL } from '@solace/shared';
// The You tab (spec 8.1, 8.9): your check-in calendar, mood trend, streak and level, and doors to everything else.
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { Bell, BookOpen, CloudOff, Info, LogOut, Moon, Shield, Sparkles, UserRound, Wind } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { Button, Card, EmptyState, Entrance, ListGroup, ListRow, MonthCalendar, MoodTrend, Screen, SkeletonCard, TabScene, Text, useTheme } from '../../src/components';
import { APPEARANCES, useAppearance } from '../../src/features/appearance';
import { logOut, useSession } from '../../src/features/auth/session';
import { SolaFigure } from '../../src/features/sola/Sola';
import { activeDays, CALENDAR_MONTHS_BACK, lastDays, localDay, moodTrend, TREND_DAYS, useCheckins, useMe } from '../../src/features/you/data';
import { kit, radius, spacing } from '../../src/theme/tokens';

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text variant="title">{value}</Text>
      <Text variant="footnote" tone="muted">
        {label}
      </Text>
    </View>
  );
}

export default function YouTab() {
  const router = useRouter();
  const user = useSession((s) => s.user);
  const me = useMe();
  const checkins = useCheckins();
  const appearance = useAppearance((s) => s.appearance);
  const tz = user?.timezone ?? 'UTC';
  const items = checkins.data?.items ?? [];
  const stats = me.data?.stats;
  const { palette } = useTheme();

  // A brand-new user sees a first step, not a row of zeros (Ddk, Nov 16).
  const isNew = stats ? stats.xp === 0 && stats.streak === 0 && !items.length : false;

  return (
    <TabScene>
    <Screen title="You" tabs>
      <Entrance index={0}>
        {isNew ? (
          <Card>
            <View style={styles.firstStep}>
              <SolaFigure size={kit.solaInline} tight />
              <View style={styles.firstText}>
                <Text variant="heading">Your first step is tonight</Text>
                <Text variant="footnote" tone="muted">
                  One mood check-in on Today starts your streak and your first XP.
                </Text>
              </View>
            </View>
            <Button label="Check in on Today" variant="secondary" onPress={() => router.navigate('/today')} wide />
          </Card>
        ) : (
          <Card>
            <View style={styles.stats}>
              <Stat value={stats ? String(stats.streak) : '–'} label="day streak" />
              <Stat value={stats ? String(stats.level) : '–'} label="level" />
              <Stat value={stats ? String(stats.xp) : '–'} label="XP" />
            </View>
            {stats ? (
              <View style={styles.progress} accessible accessibilityRole="progressbar" accessibilityLabel={`${stats.xpToNext} XP to level ${stats.level + 1}`}>
                <View style={[styles.track, { backgroundColor: palette.separator }]}>
                  <View style={[styles.bar, { backgroundColor: palette.accent, width: `${Math.round((1 - stats.xpToNext / XP_PER_LEVEL) * 100)}%` }]} />
                </View>
                <Text variant="footnote" tone="muted" center>
                  {stats.xpToNext} XP to level {stats.level + 1}
                </Text>
              </View>
            ) : null}
          </Card>
        )}
      </Entrance>

      <Entrance index={1}>
        {checkins.isPending ? (
          <SkeletonCard lines={3} />
        ) : checkins.isError && !items.length ? (
          <Card>
            <EmptyState icon={CloudOff} title="Couldn't load your check-ins" body="Check your connection. Nothing is lost." action={{ label: 'Try again', variant: 'secondary', onPress: () => void checkins.refetch() }} />
          </Card>
        ) : (
          <Card hero>
            <Text variant="heading">Your check-ins</Text>
            <Text variant="footnote" tone="muted">
              {items.length ? 'Filled days are days you checked in.' : 'Your first mood check-in on Today fills in today.'}
            </Text>
            <MonthCalendar today={localDay(new Date(), tz)} active={activeDays(items, tz)} monthsBack={CALENDAR_MONTHS_BACK} />
          </Card>
        )}
      </Entrance>

      <Entrance index={2}>
        <Card>
          <Text variant="heading">Two weeks of mood</Text>
          <MoodTrend points={moodTrend(items, tz)} days={lastDays(TREND_DAYS, tz)} />
        </Card>
      </Entrance>

      <Entrance index={3}>
        <ListGroup header="For you">
          <ListRow icon={Wind} title="Breathe" subtitle="Calm, Box or Sleep, about a minute" onPress={() => router.push('/breathe')} />
          <ListRow icon={Sparkles} title="Reflect" subtitle="Three friendly check-ins" onPress={() => router.push('/reflect')} />
          <ListRow icon={BookOpen} title="Resources" subtitle="Short guides and getting help" onPress={() => router.push('/resources')} />
        </ListGroup>
      </Entrance>

      <Entrance index={4}>
        <ListGroup header="Settings">
          <ListRow icon={UserRound} title="Name" trailing={{ kind: 'value', value: user?.name ?? '' }} onPress={() => router.push('/settings/profile')} />
          <ListRow icon={Bell} title="Reminders" onPress={() => router.push('/settings/reminders')} />
          <ListRow icon={Shield} title="Privacy and data" onPress={() => router.push('/settings/privacy')} />
          <ListRow icon={Moon} title="Appearance" trailing={{ kind: 'value', value: APPEARANCES.find((a) => a.value === appearance)?.label ?? 'Sky' }} onPress={() => router.push('/settings/appearance')} />
          <ListRow
            icon={LogOut}
            title="Log out"
            subtitle={user?.email}
            trailing={{ kind: 'none' }}
            onPress={() => {
              // Leave first, then clear: clearing while You is on screen flashed a signed-out You (Ddk, Nov 7).
              router.replace('/log-in');
              void logOut();
            }}
          />
        </ListGroup>
      </Entrance>
      {!user ? <Button label="Sign in" onPress={() => router.replace('/log-in')} wide /> : null}
      <Entrance index={5}>
        <ListGroup header="About">
          <ListRow icon={Info} title={`Solace ${Constants.expoConfig?.version ?? ''}`} subtitle="Not a substitute for professional help. In an emergency, call 112." trailing={{ kind: 'none' }} />
        </ListGroup>
      </Entrance>
    </Screen>
    </TabScene>
  );
}

const styles = StyleSheet.create({
  // Equal columns, so the bar and caption below line up with all three.
  stats: { flexDirection: 'row' },
  stat: { flex: 1, alignItems: 'center', gap: spacing.xs },
  firstStep: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  firstText: { flex: 1, gap: spacing.xs },
  progress: { gap: spacing.sm, marginTop: spacing.sm },
  track: { height: kit.progressHeight, borderRadius: radius.full, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: radius.full },
});
