import { Sprite } from 'pixi.js';
import { Entity } from './Entity';
import { GameConfig } from '../config/GameConfig';

export class Bullet extends Entity {
  constructor() {
    super(GameConfig.bullet.radius);
    const spr = Sprite.from('bullet');
    spr.anchor.set(0.5);
    spr.width = GameConfig.bullet.radius * 2;
    spr.height = GameConfig.bullet.radius * 5;
    this.addChild(spr);
    this.reset();
  }

  fire(x: number, y: number): void {
    this.x = x;
    this.y = y;
    this.vy = -GameConfig.bullet.speed;
    this.alive = true;
    this.visible = true;
  }

  update(dt: number): void {
    super.update(dt);
    if (this.y < -this.radius) {
      this.alive = false;
    }
  }

  reset(): void {
    this.alive = false;
    this.visible = false;
    this.x = -1000;
    this.y = -1000;
    this.vx = 0;
    this.vy = 0;
  }
}
