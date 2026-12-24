import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRatingStore } from '@/store/useRatingStore';
import { novaColors, novaRadius, novaSpacing, novaTypography } from '@/theme';

import { NovaCameraBackground } from '../ar/NovaCameraBackground';
import { BalloonBurst } from '../components/BalloonBurst';
import { CelebrationModal } from '../components/CelebrationModal';
import { FloatingBalloon } from '../components/FloatingBalloon';
import { RatingModal } from '../components/RatingModal';
import { NOVA_BALLOONS } from '../constants/balloon';
import { MISSION_BUDDIES } from '../constants/missionBuddies';
import { useNovaGameplay } from '../hooks/useNovaGameplay';
import type { MissionBuddy } from '../types/missionBuddy.types';

interface NovaGameplayScreenProps {
  selectedBuddyId: string;
  fallbackBackground?: ImageSourcePropType;
  points?: number;
  onChangeBuddy?: () => void;
  onOpenRating?: () => void;
  onPointsChange?: (points: number) => void;
}

export function NovaGameplayScreen({
  selectedBuddyId,
  fallbackBackground,
  points = 0,
  onChangeBuddy,
  onOpenRating,
  onPointsChange,
}: NovaGameplayScreenProps) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isCompactLayout = screenWidth < 700 || screenWidth < screenHeight;
  const game = useNovaGameplay(points);
  const [buddyBob] = useState(() => new Animated.Value(0));
  const [isCelebrationDismissed, setIsCelebrationDismissed] = useState(false);
  const [isRatingVisible, setIsRatingVisible] = useState(false);
  const addReview = useRatingStore((state) => state.addReview);
  const buddy = useMemo<MissionBuddy | undefined>(
    () => MISSION_BUDDIES.find((item) => item.id === selectedBuddyId),
    [selectedBuddyId],
  );
  const buddyImage = buddy?.image ?? MISSION_BUDDIES[0].image;
  const isMissionComplete =
    game.activeBalloonIds.size === 0 && game.bursts.length === 0;

  const { reset: resetGame } = game;
  const handleCloseCelebration = useCallback(() => {
    setIsCelebrationDismissed(true);
  }, []);

  const handlePlayAgain = useCallback(() => {
    setIsCelebrationDismissed(false);
    resetGame();
  }, [resetGame]);

  const handleOpenRating = useCallback(() => {
    if (onOpenRating) {
      onOpenRating();
      return;
    }

    setIsRatingVisible(true);
  }, [onOpenRating]);

  const handleCloseRating = useCallback(() => {
    setIsRatingVisible(false);
  }, []);

  useEffect(() => {
    onPointsChange?.(game.score);
  }, [game.score, onPointsChange]);

  useEffect(() => {
    const bob = Animated.loop(
      Animated.sequence([
        Animated.timing(buddyBob, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(buddyBob, {
          toValue: 0,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    );
    bob.start();
    return () => bob.stop();
  }, [buddyBob]);

  const controlsContent = (
    <View
      style={isCompactLayout ? styles.compactControlsBar : styles.controlsPanel}
      testID="gameplay-controls-panel"
    >
      <View
        style={isCompactLayout ? styles.compactStatusRow : styles.statusStack}
      >
        <Text style={styles.gameInstructions}>
          Blow to lift | tilt to steer
        </Text>
        {game.status === 'active' ? (
          <Text style={styles.inputStatus}>
            {game.detection.isBlowing
              ? 'Blowing detected! Keep steering.'
              : 'Listening on this device'}
          </Text>
        ) : null}
        {game.message ? (
          <Text accessibilityRole="alert" style={styles.inputStatus}>
            {game.message}
          </Text>
        ) : null}
      </View>

      <View
        style={
          isCompactLayout ? styles.compactActionsRow : styles.wideActionsColumn
        }
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Restart game"
          onPress={handlePlayAgain}
          style={({ pressed }) => [
            styles.actionButton,
            isCompactLayout && styles.compactActionButton,
            pressed && styles.pressed,
          ]}
          testID="restart-game-button"
        >
          <Text style={styles.actionButtonText}>↺ Restart</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Rate NOVA"
          onPress={handleOpenRating}
          style={({ pressed }) => [
            styles.actionButton,
            isCompactLayout && styles.compactActionButton,
            pressed && styles.pressed,
          ]}
          testID="rating-button"
        >
          <Text style={styles.actionButtonText}>☆ Rating</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: game.status === 'requesting' }}
          disabled={game.status === 'requesting'}
          onPress={
            isMissionComplete
              ? handlePlayAgain
              : game.status === 'active'
                ? game.stop
                : game.start
          }
          style={({ pressed }) => [
            styles.micButton,
            isCompactLayout && styles.compactMicButton,
            game.status === 'active' && styles.micButtonActive,
            pressed && styles.pressed,
          ]}
          testID="blow-controls-button"
        >
          <Text style={styles.micButtonText}>
            {isMissionComplete
              ? 'Play again'
              : game.status === 'requesting'
                ? 'Starting…'
                : game.status === 'active'
                  ? 'Pause'
                  : 'Start'}
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <NovaCameraBackground fallbackSource={fallbackBackground}>
      {() => (
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.layoutRoot}>
            <View
              onLayout={({ nativeEvent }) =>
                game.updateViewport(
                  nativeEvent.layout.width,
                  nativeEvent.layout.height,
                )
              }
              style={styles.scene}
              testID="gameplay-playfield"
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Change mission buddy"
                onPress={onChangeBuddy}
                style={({ pressed }) => [
                  styles.changeBuddyButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.changeBuddyText}>← Change buddy</Text>
              </Pressable>

              <View
                accessibilityLabel={`${game.score} points`}
                style={styles.pointsPanel}
              >
                <Text style={styles.star}>★</Text>
                <Text style={styles.pointsText}>{game.score} Points</Text>
              </View>

              {NOVA_BALLOONS.filter((balloon) =>
                game.activeBalloonIds.has(balloon.id),
              ).map((balloon) => (
                <FloatingBalloon key={balloon.id} balloon={balloon} />
              ))}
              <View
                accessibilityLabel={buddy?.name ?? 'Mission buddy'}
                style={[
                  styles.buddyBadge,
                  {
                    left: `${game.buddy.x * 100}%`,
                    marginLeft: -58,
                    marginTop: -58,
                    top: `${game.buddy.y * 100}%`,
                    transform: [{ scale: 0.52 + game.buddy.depth * 0.78 }],
                    zIndex: 12 + Math.round(game.buddy.depth * 8),
                  },
                ]}
              >
                <Animated.Image
                  resizeMode="contain"
                  source={buddyImage}
                  style={[
                    styles.buddyImage,
                    {
                      transform: [
                        {
                          translateY: buddyBob.interpolate({
                            inputRange: [0, 1],
                            outputRange: [2, -3],
                          }),
                        },
                      ],
                    },
                  ]}
                  testID={`gameplay-buddy-image-${buddy?.id ?? MISSION_BUDDIES[0].id}`}
                />
              </View>
              {game.bursts.map((burst) => (
                <BalloonBurst
                  key={burst.id}
                  burst={burst}
                  onComplete={game.removeBurst}
                />
              ))}
              {!isCompactLayout ? controlsContent : null}
            </View>
            {isCompactLayout ? controlsContent : null}
            <CelebrationModal
              visible={isMissionComplete && !isCelebrationDismissed}
              points={game.score}
              onClose={handleCloseCelebration}
              onPlayAgain={handlePlayAgain}
            />
            <RatingModal
              visible={isRatingVisible}
              onClose={handleCloseRating}
              onSubmitRating={addReview}
            />
          </View>
        </SafeAreaView>
      )}
    </NovaCameraBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  layoutRoot: {
    flex: 1,
  },
  scene: {
    flex: 1,
  },
  changeBuddyButton: {
    alignItems: 'center',
    backgroundColor: novaColors.brand.primary,
    borderRadius: 11,
    elevation: 3,
    justifyContent: 'center',
    left: '5%',
    minHeight: 48,
    paddingHorizontal: 17,
    position: 'absolute',
    top: '5%',
    zIndex: 20,
  },
  changeBuddyText: {
    color: novaColors.text.inverse,
    fontSize: 17,
    fontWeight: '700',
  },
  pointsPanel: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.hudPanel,
    borderColor: novaColors.surface.white,
    borderRadius: novaRadius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: novaSpacing.sm,
    paddingHorizontal: 12,
    paddingVertical: novaSpacing.sm,
    position: 'absolute',
    right: '5%',
    top: '5%',
    zIndex: 20,
  },
  star: {
    alignItems: 'center',
    backgroundColor: novaColors.brand.star,
    borderRadius: 20,
    color: novaColors.text.inverse,
    fontSize: 17,
    height: 32,
    lineHeight: 32,
    overflow: 'hidden',
    textAlign: 'center',
    width: 32,
  },
  pointsText: {
    color: novaColors.text.score,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  buddyBadge: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.buddyBadge,
    borderColor: novaColors.border.buddyBadge,
    borderRadius: 64,
    borderWidth: 3,
    height: 116,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'absolute',
    width: 116,
  },
  controlsPanel: {
    alignItems: 'flex-end',
    bottom: novaSpacing.md,
    maxWidth: 180,
    right: 14,
    position: 'absolute',
    zIndex: 30,
  },
  compactControlsBar: {
    alignItems: 'center',
    gap: novaSpacing.sm,
    paddingBottom: 10,
    paddingHorizontal: 14,
    paddingTop: novaSpacing.sm,
    width: '100%',
    zIndex: 30,
  },
  statusStack: {
    alignItems: 'flex-end',
    marginBottom: novaSpacing.sm,
  },
  compactStatusRow: {
    alignItems: 'center',
    gap: novaSpacing.xs,
    width: '100%',
  },
  wideActionsColumn: {
    alignItems: 'flex-end',
    gap: 10,
    width: 132,
  },
  compactActionsRow: {
    flexDirection: 'row',
    gap: novaSpacing.sm,
    width: '100%',
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: novaColors.brand.primary,
    borderBottomColor: novaColors.shadow.primary,
    borderBottomWidth: 3,
    borderRadius: 11,
    elevation: 4,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: novaSpacing.md,
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 8,
    width: '100%',
  },
  compactActionButton: {
    flex: 1,
    paddingHorizontal: novaSpacing.sm,
    width: undefined,
  },
  actionButtonText: {
    color: novaColors.text.inverse,
    fontSize: 15,
    fontWeight: '700',
  },
  gameInstructions: {
    backgroundColor: novaColors.surface.hudChip,
    borderRadius: novaRadius.sm,
    color: novaColors.text.hud,
    fontSize: novaTypography.fontSize.xs,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  micButton: {
    alignItems: 'center',
    backgroundColor: novaColors.brand.primary,
    borderRadius: novaRadius.lg,
    elevation: 3,
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 104,
    paddingHorizontal: novaSpacing.md,
  },
  compactMicButton: {
    borderBottomColor: novaColors.shadow.primary,
    borderBottomWidth: 3,
    borderRadius: 11,
    flex: 1,
    minWidth: 0,
    paddingHorizontal: novaSpacing.sm,
  },
  micButtonActive: {
    backgroundColor: novaColors.brand.danger,
    borderBottomColor: novaColors.brand.danger,
  },
  micButtonText: {
    color: novaColors.text.inverse,
    fontSize: 15,
    fontWeight: '800',
  },
  inputStatus: {
    backgroundColor: novaColors.surface.hudPanel,
    borderRadius: novaRadius.sm,
    color: novaColors.text.secondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
    textAlign: 'center',
  },
  buddyImage: {
    height: 86,
    width: 86,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
