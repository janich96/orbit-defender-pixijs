type Listener<T> = (payload: T) => void;

/**
 * Простая типобезопасная шина событий (Observer pattern).
 *
 * Зачем: UI (HUD), сцены и игровые сущности не должны знать друг о друге
 * напрямую. Игрок "не знает", что существует HUD — он просто публикует
 * событие PLAYER_HIT, а HUD на него подписан. Это резко снижает связность
 * и позволяет спокойно рефакторить/добавлять системы.
 */
export class EventBus<Events extends Record<string, any>> {
  private listeners: { [K in keyof Events]?: Set<Listener<Events[K]>> } = {};

  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = new Set();
    }
    this.listeners[event]!.add(listener);
    // возвращаем функцию отписки — удобно для cleanup в сценах
    return () => this.off(event, listener);
  }

  off<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    this.listeners[event]?.delete(listener);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }

  clear(): void {
    this.listeners = {};
  }
}

/** Карта событий игры — единственное место, где нужно смотреть, что вообще происходит в игре. */
export interface GameEvents {
  scoreChanged: { score: number };
  healthChanged: { health: number; maxHealth: number };
  playerHit: { remainingHealth: number };
  gameOver: { finalScore: number };
  asteroidDestroyed: { x: number; y: number };
}

export const gameEvents = new EventBus<GameEvents>();
