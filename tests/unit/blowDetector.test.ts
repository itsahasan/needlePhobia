import { BlowDetector } from '../../src/features/nova-game/blowing/services/blowDetector';

const SAMPLE_RATE = 48000;

function makeNoise(length: number, amplitude: number, seed: number) {
  const samples = new Float32Array(length);
  let state = seed;

  for (let index = 0; index < length; index += 1) {
    state = (state * 16807) % 2147483647;
    samples[index] = ((state / 2147483647) * 2 - 1) * amplitude;
  }

  return samples;
}

function makeTone(length: number, amplitude: number, frequency: number) {
  return Float32Array.from(
    { length },
    (_, index) =>
      amplitude * Math.sin((2 * Math.PI * frequency * index) / SAMPLE_RATE),
  );
}

describe('BlowDetector', () => {
  it('detects sustained noise-like blowing', () => {
    const detector = new BlowDetector();
    let result = detector.process(makeNoise(4800, 0.12, 4), SAMPLE_RATE);
    result = detector.process(makeNoise(4800, 0.12, 8), SAMPLE_RATE);

    expect(result.isBlowing).toBe(true);
    expect(result.blowIntensity).toBeGreaterThan(0.1);
  });

  it('rejects a sustained voiced tone as speech-like input', () => {
    const detector = new BlowDetector();
    let result = detector.process(makeTone(4800, 0.12, 180), SAMPLE_RATE);
    result = detector.process(makeTone(4800, 0.12, 180), SAMPLE_RATE);

    expect(result.isBlowing).toBe(false);
    expect(result.blowIntensity).toBe(0);
  });

  it('does not trigger on a short noise burst', () => {
    const detector = new BlowDetector();
    detector.process(makeNoise(480, 0.4, 12), SAMPLE_RATE);
    let result = detector.process(new Float32Array(480), SAMPLE_RATE);

    for (let index = 0; index < 12; index += 1) {
      result = detector.process(new Float32Array(480), SAMPLE_RATE);
    }

    expect(result.isBlowing).toBe(false);
  });
});
