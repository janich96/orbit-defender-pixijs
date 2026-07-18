import { Application, Assets } from 'pixi.js';
import { SceneManager } from './SceneManager';
import { MenuScene } from '../scenes/MenuScene';
import { GameScene } from '../scenes/GameScene';
import { GameOverScene } from '../scenes/GameOverScene';
import { GameConfig, loadGameConfig } from '../config/GameConfig';

/**
 * Точка сборки игры. Знает про Application и SceneManager,
 * но не знает деталей того, как устроена каждая сцена изнутри —
 * только как между ними переключаться.
 */
export class Game {
  private app: Application;
  private sceneManager: SceneManager;

  private constructor(app: Application) {
    this.app = app;
    this.sceneManager = new SceneManager(app);
  }

  static async create(container: HTMLElement): Promise<Game> {
    await loadGameConfig();
    const app = new Application();
    await app.init({
      width: GameConfig.screen.width,
      height: GameConfig.screen.height,
      background: '#0b0e1a',
      antialias: true,
    });
    container.appendChild(app.canvas);

    // Preload assets
    await Assets.init();
    await Assets.load([
      { alias: 'player', src: './assets/player.svg' },
      { alias: 'asteroid', src: './assets/asteroid.svg' },
      { alias: 'bullet', src: './assets/bullet.svg' }
    ]);

    const game = new Game(app);
    game.start();
    return game;
  }

  private start(): void {
    this.goToMenu();
    this.app.ticker.add((ticker) => {
      this.sceneManager.update(ticker.deltaMS / 1000);
    });
  }

  private goToMenu(): void {
    this.sceneManager.goTo(new MenuScene(() => this.goToGame()));
  }

  private goToGame(): void {
    this.sceneManager.goTo(new GameScene((score) => this.goToGameOver(score)));
  }

  private goToGameOver(score: number): void {
    this.sceneManager.goTo(new GameOverScene(score, () => this.goToGame()));
  }
}
