import { describe, it, expect, vi } from 'vitest';
import { ObjectPool } from './ObjectPool';

class MockEntity {
    id = Math.random();
    active = false;
}

describe('ObjectPool', () => {
    it('should initialize with the correct number of items', () => {
        const createFn = vi.fn(() => new MockEntity());
        const resetFn = vi.fn();
        const initSize = 5;

        const pool = new ObjectPool(createFn, resetFn, initSize);

        expect(createFn).toHaveBeenCalledTimes(initSize);
        expect(pool.availableCount).toBe(initSize);
    });

    it('should acquire an item from the pool', () => {
        const pool = new ObjectPool(() => new MockEntity(), () => { }, 2);

        const initialCount = pool.availableCount;
        const item = pool.acquire();

        expect(item).toBeDefined();
        expect(pool.availableCount).toBe(initialCount - 1);
    });

    it('should release an item back to the pool and call resetFn', () => {
        const resetFn = vi.fn((item) => {
            item.active = false;
        });
        const pool = new ObjectPool(() => new MockEntity(), resetFn, 2);

        const item = pool.acquire();
        item.active = true;

        pool.release(item);

        expect(resetFn).toHaveBeenCalledWith(item);
        expect(item.active).toBe(false);
        expect(pool.availableCount).toBe(2);
    });

    it('should create new items if the pool is exhausted', () => {
        let createdCount = 0;
        const pool = new ObjectPool(() => {
            createdCount++;
            return new MockEntity();
        }, () => { }, 1);

        // Initial item
        expect(createdCount).toBe(1);

        // Acquire the only item
        pool.acquire();
        expect(pool.availableCount).toBe(0);

        // Acquire another when pool is empty
        const extraItem = pool.acquire();
        expect(extraItem).toBeDefined();
        expect(createdCount).toBe(2); // Should have created a new one
    });
});
