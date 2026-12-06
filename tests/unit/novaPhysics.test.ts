import {
  calculateNovaVerticalVelocity,
  deflectBuddyFromBalloon,
  didBuddyHitBalloon,
  INITIAL_BUDDY_MOVEMENT,
  updateBuddyMovement,
} from '../../src/features/nova-game/physics/novaPhysics';

describe('calculateNovaVerticalVelocity', () => {
  it('should increase upward velocity when blowing strongly', () => {
    const result = calculateNovaVerticalVelocity({
      blowPower: 1,
      currentVelocity: 0,
      deltaTime: 1,
    });

    expect(result).toBeGreaterThan(0);
  });

  it('should clamp blow power above 1', () => {
    const result = calculateNovaVerticalVelocity({
      blowPower: 2,
      currentVelocity: 0,
      deltaTime: 1,
    });

    expect(result).toBeCloseTo(5.88);
  });

  it('should clamp negative blow power to zero', () => {
    const result = calculateNovaVerticalVelocity({
      blowPower: -1,
      currentVelocity: 0,
      deltaTime: 1,
    });

    expect(result).toBeCloseTo(-1.96);
  });
});

describe('buddy movement and balloon collisions', () => {
  it('moves the buddy upward while blowing', () => {
    const result = updateBuddyMovement(INITIAL_BUDDY_MOVEMENT, {
      blowPower: 0.9,
      steerX: 0,
      steerDepth: 0,
      deltaTime: 0.05,
    });

    expect(result.y).toBeLessThan(INITIAL_BUDDY_MOVEMENT.y);
  });

  it('steers the buddy sideways while blowing', () => {
    const result = updateBuddyMovement(INITIAL_BUDDY_MOVEMENT, {
      blowPower: 0.8,
      steerX: 1,
      steerDepth: -0.5,
      deltaTime: 0.05,
    });

    expect(result.x).toBeGreaterThan(INITIAL_BUDDY_MOVEMENT.x);
    expect(result.depth).toBeLessThan(INITIAL_BUDDY_MOVEMENT.depth);
  });

  it('moves toward a nearby balloon while blowing', () => {
    const result = updateBuddyMovement(INITIAL_BUDDY_MOVEMENT, {
      blowPower: 0.8,
      steerX: 0,
      steerDepth: 0,
      targetX: 0.8,
      targetY: 0.3,
      targetDepth: 0.9,
      deltaTime: 0.05,
    });

    expect(result.x).toBeGreaterThan(INITIAL_BUDDY_MOVEMENT.x);
    expect(result.y).toBeLessThan(INITIAL_BUDDY_MOVEMENT.y);
    expect(result.depth).toBeGreaterThan(INITIAL_BUDDY_MOVEMENT.depth);
  });

  it('detects a collision when buddy and balloon overlap in screen and depth', () => {
    expect(
      didBuddyHitBalloon(
        INITIAL_BUDDY_MOVEMENT,
        { x: 200, y: 410, depth: 0.72, radius: 50 },
        { width: 400, height: 500 },
      ),
    ).toBe(true);
  });

  it('bounces away from a screen edge instead of stopping', () => {
    const result = updateBuddyMovement(
      { ...INITIAL_BUDDY_MOVEMENT, x: 0.94, velocityX: 1 },
      {
        blowPower: 0,
        steerX: 0,
        steerDepth: 0,
        deltaTime: 0.05,
        viewportWidth: 400,
      },
    );

    expect(result.x).toBeCloseTo(0.855);
    expect(result.velocityX).toBeLessThan(0);

    const leftBounce = updateBuddyMovement(
      { ...INITIAL_BUDDY_MOVEMENT, x: 0.145, velocityX: -1 },
      {
        blowPower: 0,
        steerX: 0,
        steerDepth: 0,
        deltaTime: 0.05,
        viewportWidth: 400,
      },
    );

    expect(leftBounce.x).toBeCloseTo(0.145);
    expect(leftBounce.velocityX).toBeGreaterThan(0);
  });

  it('nudges the buddy away after popping a balloon', () => {
    const result = deflectBuddyFromBalloon(
      INITIAL_BUDDY_MOVEMENT,
      { x: 200, y: 380 },
      { width: 400, height: 500 },
    );

    expect(result.velocityY).toBeGreaterThan(0);
  });
});
