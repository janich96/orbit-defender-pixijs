import { describe, it, expect, vi } from 'vitest';
import { EventBus } from './EventBus';

type TestEvents = {
    testEvent: { id: number; name: string };
    simpleEvent: void;
};

describe('EventBus', () => {
    it('should allow subscribing to and emitting events', () => {
        const bus = new EventBus<TestEvents>();
        const mockListener = vi.fn();

        bus.on('testEvent', mockListener);
        bus.emit('testEvent', { id: 1, name: 'Test' });

        expect(mockListener).toHaveBeenCalledTimes(1);
        expect(mockListener).toHaveBeenCalledWith({ id: 1, name: 'Test' });
    });

    it('should call multiple listeners for the same event', () => {
        const bus = new EventBus<TestEvents>();
        const mockListener1 = vi.fn();
        const mockListener2 = vi.fn();

        bus.on('simpleEvent', mockListener1);
        bus.on('simpleEvent', mockListener2);
        bus.emit('simpleEvent', undefined);

        expect(mockListener1).toHaveBeenCalledTimes(1);
        expect(mockListener2).toHaveBeenCalledTimes(1);
    });

    it('should stop calling a listener after unsubscribing', () => {
        const bus = new EventBus<TestEvents>();
        const mockListener = vi.fn();

        const unsubscribe = bus.on('simpleEvent', mockListener);
        bus.emit('simpleEvent', undefined); // Call 1

        unsubscribe();
        bus.emit('simpleEvent', undefined); // Should not call again

        expect(mockListener).toHaveBeenCalledTimes(1);
    });

    it('should stop calling a listener using off()', () => {
        const bus = new EventBus<TestEvents>();
        const mockListener = vi.fn();

        bus.on('simpleEvent', mockListener);
        bus.emit('simpleEvent', undefined); // Call 1

        bus.off('simpleEvent', mockListener);
        bus.emit('simpleEvent', undefined); // Should not call again

        expect(mockListener).toHaveBeenCalledTimes(1);
    });

    it('should clear all listeners', () => {
        const bus = new EventBus<TestEvents>();
        const mockListener = vi.fn();

        bus.on('simpleEvent', mockListener);
        bus.clear();
        bus.emit('simpleEvent', undefined);

        expect(mockListener).not.toHaveBeenCalled();
    });
});
