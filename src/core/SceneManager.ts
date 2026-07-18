import { Application } from 'pixi.js';
import { Scene } from '../scenes/Scene';

/**
 * SceneManager реализует паттерн State на уровне всей игры:
 * Menu -> Game -> GameOver -> Menu ...
 *
 * Каждая сцена сама решает, во что переключиться (через callback,
 * переданный в конструктор), а менеджер только гарантирует корректный
 * onExit/onEnter и что на экране всегда ровно одна активная сцена.
 */
export class SceneManager {
  private app: Application;
  private current: Scene | null = null;

  constructor(app: Application) {
    this.app = app;
  }

  goTo(scene: Scene): void {
    if (this.current) {
      this.current.onExit();
      this.app.stage.removeChild(this.current);
      this.current.destroy({ children: true });
    }
    this.current = scene;
    this.app.stage.addChild(scene);
    scene.onEnter();
  }

  update(dt: number): void {
    this.current?.update(dt);
  }
}
