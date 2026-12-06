export interface BlowSignalSample {
  id: string;
  label: string;
  audioLevel: number;
  audioConfidence: number;
  durationMs: number;
  tiltX: number;
  tiltDepth: number;
  expectedBlowIntensity: number;
}
