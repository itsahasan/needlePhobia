export interface NovaPhysicsInput {
  blowPower: number;
  currentVelocity: number;
  deltaTime: number;
}

export interface NovaPhysicsConfig {
  upwardForce: number;
  gravity: number;
  damping: number;
}

export interface BuddyMovementState {
  x: number;
  y: number;
  depth: number;
  velocityX: number;
  velocityY: number;
  velocityDepth: number;
}

export interface BuddyMovementInput {
  blowPower: number;
  steerX: number;
  steerDepth: number;
  deltaTime: number;
  viewportWidth?: number;
  targetX?: number;
  targetY?: number;
  targetDepth?: number;
}

export const INITIAL_BUDDY_MOVEMENT: BuddyMovementState = {
  x: 0.5,
  y: 0.82,
  depth: 0.7,
  velocityX: 0,
  velocityY: 0,
  velocityDepth: 0,
};

const DEFAULT_CONFIG: NovaPhysicsConfig = {
  upwardForce: 8,
  gravity: 2,
  damping: 0.98,
};

/**
 * Calculates the balloon's vertical velocity.
 *
 * @param input - Current blowing power and physics state.
 * @param config - Physics configuration.
 * @returns Updated vertical velocity.
 */
export function calculateNovaVerticalVelocity(
  input: NovaPhysicsInput,
  config: NovaPhysicsConfig = DEFAULT_CONFIG,
): number {
  const blowPower = Math.max(0, Math.min(1, input.blowPower));

  const acceleration = blowPower * config.upwardForce - config.gravity;

  const velocity = input.currentVelocity + acceleration * input.deltaTime;

  return velocity * config.damping;
}

/** Advances the buddy in normalized screen/depth coordinates. */
export function updateBuddyMovement(
  state: BuddyMovementState,
  input: BuddyMovementInput,
): BuddyMovementState {
  const deltaTime = Math.max(0, Math.min(input.deltaTime, 0.05));
  const blowPower = Math.max(0, Math.min(1, input.blowPower));
  const steerX = Math.max(-1, Math.min(1, input.steerX));
  const steerDepth = Math.max(-1, Math.min(1, input.steerDepth));
  const seekX =
    input.targetX === undefined
      ? 0
      : Math.max(-1, Math.min(1, (input.targetX - state.x) * 3.5));
  const seekY =
    input.targetY === undefined
      ? 0
      : Math.max(-1, Math.min(1, (input.targetY - state.y) * 3.5));
  const seekDepth =
    input.targetDepth === undefined
      ? 0
      : Math.max(-1, Math.min(1, (input.targetDepth - state.depth) * 3.5));

  let velocityX =
    (state.velocityX +
      (steerX * 0.75 + seekX * 1.2) * blowPower * 1.65 * deltaTime) *
    Math.exp(-2.8 * deltaTime);
  let velocityY =
    (state.velocityY +
      (input.targetY === undefined
        ? 0.12 - blowPower * 2.2
        : 0.12 + (seekY * 1.1 - 0.25) * blowPower * 2.2) *
        deltaTime) *
    Math.exp(-0.7 * deltaTime);
  let velocityDepth =
    (state.velocityDepth +
      (steerDepth * 0.75 + seekDepth * 1.1) * blowPower * 1.95 * deltaTime) *
    Math.exp(-2.5 * deltaTime);

  let x = state.x + velocityX * deltaTime;
  let y = state.y + velocityY * deltaTime;
  let depth = state.depth + velocityDepth * deltaTime;

  const horizontalInset = input.viewportWidth
    ? Math.min(0.28, 58 / input.viewportWidth)
    : 0.06;
  const leftEdge = horizontalInset;
  const rightEdge = 1 - horizontalInset;
  if (x < leftEdge || x > rightEdge) {
    x = Math.max(leftEdge, Math.min(rightEdge, x));
    velocityX = velocityX === 0 ? (x < 0.5 ? 0.35 : -0.35) : -velocityX * 0.68;
  }
  if (y < 0.12 || y > 0.86) {
    y = Math.max(0.12, Math.min(0.86, y));
    velocityY = velocityY === 0 ? (y < 0.5 ? 0.3 : -0.3) : -velocityY * 0.68;
  }
  if (depth < 0.05 || depth > 0.95) {
    depth = Math.max(0.05, Math.min(0.95, depth));
    velocityDepth =
      velocityDepth === 0
        ? depth < 0.5
          ? 0.25
          : -0.25
        : -velocityDepth * 0.68;
  }

  return { x, y, depth, velocityX, velocityY, velocityDepth };
}

/** Pushes the buddy gently away from a popped balloon so hits feel reactive. */
export function deflectBuddyFromBalloon(
  buddy: BuddyMovementState,
  balloon: { x: number; y: number },
  viewport: { width: number; height: number },
): BuddyMovementState {
  const dx = buddy.x * viewport.width - balloon.x;
  const dy = buddy.y * viewport.height - balloon.y;
  const length = Math.max(1, Math.hypot(dx, dy));
  return {
    ...buddy,
    velocityX: buddy.velocityX + (dx / length) * 0.75,
    velocityY: buddy.velocityY + (dy / length) * 0.75,
  };
}

export function didBuddyHitBalloon(
  buddy: BuddyMovementState,
  balloon: { x: number; y: number; depth: number; radius: number },
  viewport: { width: number; height: number },
): boolean {
  if (viewport.width <= 0 || viewport.height <= 0) {
    return false;
  }

  const distanceX = buddy.x * viewport.width - balloon.x;
  const distanceY = buddy.y * viewport.height - balloon.y;
  const collisionRadius = balloon.radius + 34;
  const withinDepth = Math.abs(buddy.depth - balloon.depth) <= 0.4;

  return (
    withinDepth &&
    distanceX * distanceX + distanceY * distanceY <=
      collisionRadius * collisionRadius
  );
}
