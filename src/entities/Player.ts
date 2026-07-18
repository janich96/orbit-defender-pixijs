import { Sprite } from 'pixi.js';
import { Entity } from './Entity';
import { Health } from './components/Health';
import { GameConfig } from '../config/GameConfig';
import { input } from '../core/InputManager';

/**
 * Игрок: движение по горизонтали + стрельба с кулдауном.
 * Здоровье вынесено в компонент Health.
 */
export class Player extends Entity {
  private cooldownRemaining = 0;
  readonly health: Health;

  constructor() {
    super(GameConfig.player.hitRadius);
    this.health = new Health(GameConfig.player.maxHealth);
    this.addComponent(this.health);

    const spr = Sprite.from('player');
    spr.anchor.set(0.5);
    // Для SVG ширина и высота могут быть сырыми, можно подогнать под radius * 2
    spr.width = this.radius * 2;
    spr.height = this.radius * 2;
    this.addChild(spr);
  }

  update(dt: number): void {
    super.update(dt);
    const speed = GameConfig.player.speed;
    this.vx = (input.moveRight ? speed : 0) - (input.moveLeft ? speed : 0);

    const half = GameConfig.player.hitRadius;
    this.x = Math.min(GameConfig.screen.width - half, Math.max(half, this.x));

    if (this.cooldownRemaining > 0) {
      this.cooldownRemaining -= dt * 1000;
    }
  }

  /** Возвращает true, если можно (и нужно было) выстрелить в этом кадре. */
  tryFire(): boolean {
    if (!input.firePressed || this.cooldownRemaining > 0) return false;
    this.cooldownRemaining = GameConfig.player.fireCooldownMs;
    return true;
  }
}
