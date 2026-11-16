import { ArrowUp, Phone } from 'lucide-react-native';
import { memo, useEffect, useState, type ReactNode } from 'react';
import { Linking, StyleSheet, TextInput, View } from 'react-native';
import Animated, { cancelAnimation, ReduceMotion, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { easing, typing } from '../theme/motion';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { font, fontSize, kit, lineHeightRatio, radius, screenPadding, spacing, touchTarget } from '../theme/tokens';
import { Button } from './Button';
import { Card } from './Card';
import { Entrance } from './Entrance';
import { PressScale } from './PressScale';
import { Text } from './Text';
import { useFill, useTheme } from './ThemeProvider';

/**
 * One message. The user's sits right in the accent; Sola's sits left on the surface. Rises in once,
 * except `instant` (a reply that is streaming in): fully opaque from its first word. Memoised: a token
 * for the live reply must not re-render the older bubbles.
 */
export const ChatBubble = memo(function ChatBubble({ role, children, footer, instant = false }: { role: 'user' | 'assistant'; children: string; footer?: ReactNode; instant?: boolean }) {
  const { palette } = useTheme();
  const fill = useFill();
  const mine = role === 'user';
  const Row = instant ? View : Entrance;
  return (
    <Row style={[styles.bubbleRow, mine ? styles.mine : styles.theirs]}>
      <View
        style={[styles.bubble, mine ? [styles.bubbleMine, { backgroundColor: palette.accent }] : [styles.bubbleTheirs, { backgroundColor: fill }]]}
        accessible
        accessibilityLabel={`${mine ? 'You' : 'Sola'}: ${children}`}
        testID={mine ? 'bubble-you' : 'bubble-sola'}
      >
        <Text variant="body" tone={mine ? 'onAccent' : 'ink'} selectable>
          {children}
        </Text>
      </View>
      {footer}
    </Row>
  );
});

function TypingDot({ index, color }: { index: number; color: string }) {
  const t = useSharedValue(0);
  useEffect(() => {
    const beat = withSequence(
      withTiming(1, { duration: typing.half, easing, reduceMotion: ReduceMotion.System }),
      withTiming(0, { duration: typing.half, easing, reduceMotion: ReduceMotion.System }),
      // Rest so the three dots finish together and the wave restarts from the first.
      withTiming(0, { duration: typing.stagger * (TYPING_DOTS - 1) }),
    );
    t.set(withDelay(index * typing.stagger, withRepeat(beat, -1)));
    return () => cancelAnimation(t);
  }, [index, t]);
  const style = useAnimatedStyle(() => ({
    opacity: typing.rest + (1 - typing.rest) * t.get(),
    transform: [{ translateY: -typing.lift * t.get() }],
  }));
  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

const TYPING_DOTS = 3;

/** Sola is thinking: three dots rising one after another, in the accent. */
export function TypingBubble() {
  const fill = useFill();
  const { palette } = useTheme();
  return (
    <Entrance style={[styles.bubbleRow, styles.theirs]}>
      <View style={[styles.bubble, styles.bubbleTheirs, styles.dots, { backgroundColor: fill }]} accessible accessibilityLabel="Sola is typing" testID="sola-typing">
        {Array.from({ length: TYPING_DOTS }, (_, i) => (
          <TypingDot key={i} index={i} color={palette.accent} />
        ))}
      </View>
    </Entrance>
  );
}

/** Tele-MANAS, India's free mental health helpline. Shown on any crisis signal. Never hidden behind a tap. */
export function HelplineCard({ name = 'Tele-MANAS', number = '14416', hours = 'Free, 24 hours, every day', emergencyNumber = '112', onTalkToSola }: {
  name?: string;
  number?: string;
  hours?: string;
  emergencyNumber?: string;
  onTalkToSola?: () => void;
}) {
  return (
    <Card hero accessibilityLabel="Support is available">
      <Text variant="heading" accessibilityRole="header">
        You don&apos;t have to carry this alone
      </Text>
      <Text variant="callout">
        {name} is free and confidential. Call {number} ({hours}). In an emergency, call {emergencyNumber}.
      </Text>
      <Button label={`Call ${name} ${number}`} icon={Phone} onPress={() => void Linking.openURL(`tel:${number}`)} wide accessibilityHint="Opens your phone's dialer" />
      {onTalkToSola ? <Button label="Keep talking with Sola" variant="text" align="center" onPress={onTalkToSola} /> : null}
      <Text variant="footnote" tone="muted">
        Sola is not a substitute for professional help.
      </Text>
    </Card>
  );
}

/** The message box. Put it inside a KeyboardAvoidingView so it rides the keyboard; send is disabled until there is text. */
export function Composer({
  onSend,
  disabled = false,
  placeholder = 'Message Sola',
  clear = false,
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
  /** Over a backdrop (the chat's sky): no bar fill or hairline, only the field and send button. */
  clear?: boolean;
}) {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const canSend = text.trim().length > 0 && !disabled;
  const send = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <View
      style={[
        styles.composer,
        { paddingBottom: insets.bottom + spacing.sm },
        clear ? null : { backgroundColor: palette.background, borderTopColor: palette.separator, borderTopWidth: StyleSheet.hairlineWidth },
      ]}
    >
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder={placeholder}
          placeholderTextColor={palette.muted}
          selectionColor={palette.accent}
          cursorColor={palette.accent}
          multiline
          maxLength={kit.messageMax}
          accessibilityLabel="Message to Sola"
          testID="field-message"
          style={[styles.input, { color: palette.ink, backgroundColor: palette.surface }]}
        />
        <PressScale
          onPress={send}
          disabled={!canSend}
          accessibilityRole="button"
          accessibilityLabel="Send"
          testID="button-send"
          accessibilityState={{ disabled: !canSend }}
          style={[styles.send, { backgroundColor: palette.accent, opacity: canSend ? 1 : kit.sendDisabled }]}
        >
          <ArrowUp size={kit.icon} color={palette.onAccent} strokeWidth={kit.iconStrokeBold} />
        </PressScale>
      </View>
  );
}

const styles = StyleSheet.create({
  bubbleRow: { gap: spacing.sm, maxWidth: '86%' },
  mine: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirs: { alignSelf: 'flex-start' },
  bubble: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.card },
  bubbleMine: { borderBottomRightRadius: radius.petal / 2 },
  bubbleTheirs: { borderBottomLeftRadius: radius.petal / 2 },
  dots: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: touchTarget - spacing.sm },
  dot: { width: kit.typingDot, height: kit.typingDot, borderRadius: radius.full },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: screenPadding,
    paddingTop: spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: touchTarget,
    maxHeight: kit.composerMax,
    borderRadius: radius.button,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontFamily: font.regular,
    fontSize: fontSize.body,
    lineHeight: Math.round(fontSize.body * lineHeightRatio.body),
  },
  send: { width: touchTarget, height: touchTarget, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
