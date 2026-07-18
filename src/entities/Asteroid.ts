import { Sprite } from 'pixi.js';
import { Entity } from './Entity';
import { GameConfig } from '../config/GameConfig';
import { randRange } from '../utils/MathUtils';

export class Asteroid extends Entity {
  private spr: Sprite;

  constructor() {
    super(GameConfig.asteroid.minRadius);
    this.spr = Sprite.from('asteroid');
    this.spr.anchor.set(0.5);
    this.addChild(this.spr);
    this.reset();
  }

  spawn(x: number): void {
    const { minRadius, maxRadius, minSpeed, maxSpeed } = GameConfig.asteroid;
    this.radius = randRange(minRadius, maxRadius);
    this.spr.width = this.radius * 2.5;
    this.spr.height = this.radius * 2.5;

    this.x = x;
    this.y = -this.radius;
    this.vy = randRange(minSpeed, maxSpeed);
    this.alive = true;
    this.visible = true;
  }

  update(dt: number): void {
    super.update(dt);
    if (this.y - this.radius > GameConfig.screen.height) {
      this.alive = false;
    }
  }

  reset(): void {
    this.alive = false;
    this.visible = false;
    this.x = -1000;
    this.y = -1000;
    this.vy = 0;
  }
}
