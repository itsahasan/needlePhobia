import { shadeHexColor } from '../../src/features/nova-game/utils/color';

describe('shadeHexColor', () => {
  it('returns the original color when amount is 0', () => {
    expect(shadeHexColor('#6CCB9A', 0)).toBe('#6ccb9a');
  });

  it('lightens a color toward white for positive amounts', () => {
    expect(shadeHexColor('#000000', 0.5)).toBe('#808080');
    expect(shadeHexColor('#FF6B78', 1)).toBe('#ffffff');
  });

  it('darkens a color toward black for negative amounts', () => {
    expect(shadeHexColor('#FFFFFF', -0.5)).toBe('#808080');
    expect(shadeHexColor('#FF6B78', -1)).toBe('#000000');
  });

  it('clamps amounts outside [-1, 1]', () => {
    expect(shadeHexColor('#4FC7D9', 2)).toBe('#ffffff');
    expect(shadeHexColor('#4FC7D9', -2)).toBe('#000000');
  });
});
