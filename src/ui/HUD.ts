import { Container, Text } from 'pixi.js';
import { gameEvents } from '../core/EventBus';
import { GameConfig } from '../config/GameConfig';

/**
 * HUD ничего не знает про Player или GameScene напрямую — только слушает
 * события scoreChanged/healthChanged. Это ключевая демонстрация того,
 * зачем нужен EventBus: HUD можно вынести хоть в отдельный оверлей,
 * хоть удалить совсем, не трогая игровую логику.
 */
export class HUD extends Container {
  private scoreText: Text;
  private healthText: Text;
  private unsubscribers: Array<() => void> = [];

  constructor() {
    super();

    this.scoreText = new Text({
      text: 'Score: 0',
      style: { fill: 0xffffff, fontSize: 20, fontFamily: 'Arial, sans-serif' },
    });
    this.scoreText.position.set(12, 10);
    this.addChild(this.scoreText);

    this.healthText = new Text({
      text: `HP: ${GameConfig.player.maxHealth}`,
      style: { fill: 0xff8888, fontSize: 20, fontFamily: 'Arial, sans-serif' },
    });
    this.healthText.position.set(GameConfig.screen.width - 90, 10);
    this.addChild(this.healthText);

    this.unsubscribers.push(
      gameEvents.on('scoreChanged', ({ score }) => {
        this.scoreText.text = `Score: ${score}`;
      }),
      gameEvents.on('healthChanged', ({ health }) => {
        this.healthText.text = `HP: ${health}`;
      }),
    );
  }

  destroy(options?: any): void {
    this.unsubscribers.forEach((unsub) => unsub());
    super.destroy(options);
  }
}
