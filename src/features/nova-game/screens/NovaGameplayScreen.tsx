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

import { DisplayPreferencesToggle } from '@/components/common/DisplayPreferencesToggle';
import { useRatingStore } from '@/store/useRatingStore';
import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

import { NovaCameraBackground } from '../ar/NovaCameraBackground';
import { BalloonBurst } from '../components/BalloonBurst';
import { CelebrationModal } from '../components/CelebrationModal';
import { FloatingBalloon } from '../components/FloatingBalloon';
import { GameplayControlsBar } from '../components/GameplayControlsBar';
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
  const { colors, getTextStyle } = useNovaTheme();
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

  const controlsBar = (
    <GameplayControlsBar
      isCompactLayout={isCompactLayout}
      isMissionComplete={isMissionComplete}
      status={game.status}
      isBlowing={game.detection.isBlowing}
      message={game.message}
      onStart={game.start}
      onStop={game.stop}
      onRestart={handlePlayAgain}
      onOpenRating={handleOpenRating}
    />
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
                  { backgroundColor: colors.brand.primary },
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.changeBuddyText,
                    { color: colors.text.inverse },
                    getTextStyle('700', 17),
                  ]}
                >
                  ← Change buddy
                </Text>
              </Pressable>

              <View style={styles.topRightHud}>
                <DisplayPreferencesToggle />

                <View
                  accessibilityLabel={`${game.score} points`}
                  style={[
                    styles.pointsPanel,
                    {
                      backgroundColor: colors.surface.hudPanel,
                      borderColor: colors.border.hudPanel,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.star,
                      {
                        backgroundColor: colors.brand.star,
                        color: colors.text.inverse,
                      },
                    ]}
                  >
                    ★
                  </Text>
                  <Text
                    style={[
                      styles.pointsText,
                      { color: colors.text.score },
                      getTextStyle('700', novaTypography.fontSize.md),
                    ]}
                  >
                    {game.score} Points
                  </Text>
                </View>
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
                    backgroundColor: colors.surface.buddyBadge,
                    borderColor: colors.border.buddyBadge,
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
              {!isCompactLayout ? controlsBar : null}
            </View>
            {isCompactLayout ? controlsBar : null}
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
    borderRadius: 11,
    elevation: 3,
    justifyContent: 'center',
    left: '5%',
    minHeight: 48,
    paddingHorizontal: 17,
    position: 'absolute',
    top: '4%',
    zIndex: 20,
  },
  changeBuddyText: {
    fontSize: 17,
    fontWeight: '700',
  },
  topRightHud: {
    alignItems: 'flex-end',
    gap: novaSpacing.sm,
    position: 'absolute',
    right: '5%',
    top: '4%',
    zIndex: 25,
  },
  pointsPanel: {
    alignItems: 'center',
    borderRadius: novaRadius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: novaSpacing.sm,
    paddingHorizontal: 12,
    paddingVertical: novaSpacing.sm,
  },
  star: {
    alignItems: 'center',
    borderRadius: 20,
    fontSize: 17,
    height: 32,
    lineHeight: 32,
    overflow: 'hidden',
    textAlign: 'center',
    width: 32,
  },
  pointsText: {
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  buddyBadge: {
    alignItems: 'center',
    borderRadius: 64,
    borderWidth: 3,
    height: 116,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'absolute',
    width: 116,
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
