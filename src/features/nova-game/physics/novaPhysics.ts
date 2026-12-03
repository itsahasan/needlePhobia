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
