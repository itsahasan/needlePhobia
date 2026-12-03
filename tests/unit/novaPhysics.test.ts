import { calculateNovaVerticalVelocity } from '../../src/features/nova-game/physics/novaPhysics';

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
