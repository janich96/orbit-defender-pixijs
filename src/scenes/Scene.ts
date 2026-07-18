import { Container } from 'pixi.js';

/**
 * Базовый класс сцены. Каждая сцена — это Container + жизненный цикл.
 * SceneManager работает только через этот контракт и не знает о
 * конкретных MenuScene/GameScene — это позволяет добавлять новые сцены
 * (PauseScene, SettingsScene...), не трогая менеджер.
 */
export abstract class Scene extends Container {
  /** Вызывается сразу после того, как сцена стала активной и добавлена на сцену рендера. */
  abstract onEnter(): void;

  /** Вызывается перед удалением сцены — самое время отписаться от событий, очистить таймеры. */
  abstract onExit(): void;

  /** Игровой тик. dt — время с прошлого кадра в секундах. */
  abstract update(dt: number): void;
}
