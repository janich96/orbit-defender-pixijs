import { describe, it, expect } from 'vitest';
import { randRange, clamp } from './MathUtils';

describe('MathUtils', () => {
  describe('randRange', () => {
    it('should return a number between min and max', () => {
      for (let i = 0; i < 100; i++) {
        const val = randRange(10, 20);
        expect(val).toBeGreaterThanOrEqual(10);
        expect(val).toBeLessThan(20);
      }
    });

    it('should handle negative numbers', () => {
      const val = randRange(-20, -10);
      expect(val).toBeGreaterThanOrEqual(-20);
      expect(val).toBeLessThan(-10);
    });
  });

  describe('clamp', () => {
    it('should return the value if within range', () => {
      expect(clamp(15, 10, 20)).toBe(15);
    });

    it('should return the min if value is below range', () => {
      expect(clamp(5, 10, 20)).toBe(10);
    });

    it('should return the max if value is above range', () => {
      expect(clamp(25, 10, 20)).toBe(20);
    });

    it('should handle negative ranges', () => {
      expect(clamp(-5, -10, 0)).toBe(-5);
      expect(clamp(-15, -10, 0)).toBe(-10);
      expect(clamp(5, -10, 0)).toBe(0);
    });
  });
});
