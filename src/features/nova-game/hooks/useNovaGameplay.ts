import { useCallback, useEffect, useRef, useState } from 'react';

import { NOVA_BALLOONS } from '../constants/balloon';
import { useBlowControls } from '../blowing/hooks/useBlowControls';
import {
  didBuddyHitBalloon,
  deflectBuddyFromBalloon,
  INITIAL_BUDDY_MOVEMENT,
  updateBuddyMovement,
  type BuddyMovementState,
} from '../physics/novaPhysics';

export interface BurstState {
  id: string;
  x: number;
  y: number;
  points: number;
  viewportWidth: number;
  viewportHeight: number;
}

interface Viewport {
  width: number;
  height: number;
}

const BALLOON_LAYOUTS = NOVA_BALLOONS.map((balloon) => ({
  balloon,
  xRatio: Number.parseFloat(balloon.left) / 100,
  yRatio: Number.parseFloat(balloon.top) / 100,
}));

export function useNovaGameplay(initialPoints = 0) {
  const controls = useBlowControls();
  const { stop: stopControls } = controls;
  const [buddy, setBuddy] = useState(INITIAL_BUDDY_MOVEMENT);
  const [activeBalloonIds, setActiveBalloonIds] = useState(
    () => new Set(NOVA_BALLOONS.map((balloon) => balloon.id)),
  );
  const [score, setScore] = useState(initialPoints);
  const [bursts, setBursts] = useState<BurstState[]>([]);
  const viewportRef = useRef<Viewport>({ width: 0, height: 0 });
  const buddyRef = useRef<BuddyMovementState>(INITIAL_BUDDY_MOVEMENT);
  const nextPopAtRef = useRef(0);
  const activeIdsRef = useRef(
    new Set(NOVA_BALLOONS.map((balloon) => balloon.id)),
  );
  const controlsRef = useRef(controls);

  useEffect(() => {
    controlsRef.current = controls;
  }, [controls]);

  const updateViewport = useCallback((width: number, height: number) => {
    viewportRef.current = { width, height };
  }, []);

  useEffect(() => {
    if (controls.status !== 'active') {
      return;
    }

    let frameId = 0;
    let previousTime = 0;
    let lastRenderTime = 0;

    const update = (time: number) => {
      const deltaTime = previousTime === 0 ? 0 : (time - previousTime) / 1000;
      previousTime = time;

      const currentControls = controlsRef.current;
      const viewport = viewportRef.current;
      const safeViewportHeight = Math.max(viewport.height, 1);

      let targetX: number | undefined;
      let targetY: number | undefined;
      let targetDepth: number | undefined;
      let nearestTargetDistance = Number.POSITIVE_INFINITY;

      for (const { balloon, xRatio, yRatio } of BALLOON_LAYOUTS) {
        if (!activeIdsRef.current.has(balloon.id)) {
          continue;
        }
        const y =
          yRatio + (balloon.size * 0.39 * balloon.depth) / safeViewportHeight;
        const dx = xRatio - buddyRef.current.x;
        const dy = y - buddyRef.current.y;
        const depthDifference = balloon.depth - buddyRef.current.depth;
        const distance =
          dx * dx + dy * dy + depthDifference * depthDifference * 0.28;
        if (distance < nearestTargetDistance) {
          nearestTargetDistance = distance;
          targetX = xRatio;
          targetY = y;
          targetDepth = balloon.depth;
        }
      }

      const nextBuddy = updateBuddyMovement(buddyRef.current, {
        blowPower: currentControls.detection.blowIntensity,
        steerX: currentControls.steerX,
        steerDepth: currentControls.steerDepth,
        deltaTime,
        viewportWidth: viewport.width,
        targetX,
        targetY,
        targetDepth,
      });
      buddyRef.current = nextBuddy;
      if (time - lastRenderTime >= 16) {
        setBuddy(nextBuddy);
        lastRenderTime = time;
      }

      if (
        currentControls.detection.isBlowing &&
        time >= nextPopAtRef.current &&
        viewport.width > 0 &&
        viewport.height > 0
      ) {
        const hitBalloons: {
          balloon: (typeof NOVA_BALLOONS)[number];
          x: number;
          y: number;
          distance: number;
        }[] = [];

        for (const { balloon, xRatio, yRatio } of BALLOON_LAYOUTS) {
          if (!activeIdsRef.current.has(balloon.id)) {
            continue;
          }

          const balloonX = xRatio * viewport.width;
          const balloonY =
            yRatio * viewport.height + balloon.size * 0.39 * balloon.depth;
          const didHit = didBuddyHitBalloon(
            nextBuddy,
            {
              x: balloonX,
              y: balloonY,
              depth: balloon.depth,
              radius: balloon.size * 0.34 * balloon.depth,
            },
            viewport,
          );

          if (didHit) {
            const dx = nextBuddy.x * viewport.width - balloonX;
            const dy = nextBuddy.y * viewport.height - balloonY;
            hitBalloons.push({
              balloon,
              x: balloonX,
              y: balloonY,
              distance: dx * dx + dy * dy,
            });
          }
        }

        if (hitBalloons.length > 0) {
          hitBalloons.sort((first, second) => first.distance - second.distance);
          const strongBlow = currentControls.detection.blowIntensity >= 0.72;
          const balloonsToPop = hitBalloons.slice(0, strongBlow ? 2 : 1);
          let pointsEarned = 0;
          const newBursts: BurstState[] = [];

          for (const hit of balloonsToPop) {
            activeIdsRef.current.delete(hit.balloon.id);
            pointsEarned += hit.balloon.points;
            buddyRef.current = deflectBuddyFromBalloon(
              buddyRef.current,
              { x: hit.x, y: hit.y },
              viewport,
            );
            newBursts.push({
              id: `${hit.balloon.id}-${time}`,
              x: hit.x,
              y: hit.y,
              points: hit.balloon.points,
              viewportWidth: viewport.width,
              viewportHeight: viewport.height,
            });
          }

          nextPopAtRef.current = time + (strongBlow ? 700 : 450);
          setActiveBalloonIds(new Set(activeIdsRef.current));
          setScore((currentScore) => currentScore + pointsEarned);
          setBursts((currentBursts) => [...currentBursts, ...newBursts]);

          if (activeIdsRef.current.size === 0) {
            stopControls();
            return;
          }
        }
      }

      frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [controls.status, stopControls]);

  const removeBurst = useCallback((id: string) => {
    setBursts((currentBursts) =>
      currentBursts.filter((burst) => burst.id !== id),
    );
  }, []);

  const reset = useCallback(() => {
    stopControls();
    buddyRef.current = INITIAL_BUDDY_MOVEMENT;
    nextPopAtRef.current = 0;
    activeIdsRef.current = new Set(NOVA_BALLOONS.map((balloon) => balloon.id));
    setBuddy(INITIAL_BUDDY_MOVEMENT);
    setActiveBalloonIds(new Set(activeIdsRef.current));
    setScore(initialPoints);
    setBursts([]);
  }, [stopControls, initialPoints]);

  return {
    ...controls,
    buddy,
    activeBalloonIds,
    score,
    bursts,
    updateViewport,
    removeBurst,
    reset,
  };
}
