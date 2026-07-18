import { Scene } from './Scene';
import { Player } from '../entities/Player';
import { Bullet } from '../entities/Bullet';
import { Asteroid } from '../entities/Asteroid';
import { ObjectPool } from '../core/ObjectPool';
import { gameEvents } from '../core/EventBus';
import { GameConfig } from '../config/GameConfig';
import { HUD } from '../ui/HUD';
import { randRange } from '../utils/MathUtils';
import { MobileControls } from '../ui/MobileControls';
import { Sprite } from 'pixi.js';

/**
 * Игровая сцена. Отвечает за:
 *  - жизненный цикл сущностей (спавн/апдейт/коллизии/возврат в пул);
 *  - нарастающую сложность (интервал спавна астероидов уменьшается со счётом);
 *  - публикацию событий в gameEvents (HUD и другие подписчики реагируют сами).
 *
 * Сцена намеренно не занимается рендером HUD "руками" — просто создаёт HUD
 * и дальше он живёт своей жизнью на событиях.
 */
export class GameScene extends Scene {
  private player!: Player;
  private hud!: HUD;

  private bulletPool!: ObjectPool<Bullet>;
  private asteroidPool!: ObjectPool<Asteroid>;
  private activeBullets: Bullet[] = [];
  private activeAsteroids: Asteroid[] = [];
  private activeExplosions: Sprite[] = [];

  private score = 0;
  private spawnTimerMs = 0;
  private nextSpawnInMs: number = GameConfig.asteroid.spawnIntervalMsStart;
  private isOver = false;

  constructor(private onGameOver: (score: number) => void) {
    super();
  }

  onEnter(): void {
    this.score = 0;
    this.isOver = false;
    this.spawnTimerMs = 0;
    this.nextSpawnInMs = GameConfig.asteroid.spawnIntervalMsStart;

    this.player = new Player();
    this.player.position.set(GameConfig.screen.width / 2, GameConfig.screen.height - 80);
    this.addChild(this.player);

    this.bulletPool = new ObjectPool(() => new Bullet(), (b) => b.reset(), GameConfig.bullet.poolSize);
    this.asteroidPool = new ObjectPool(() => new Asteroid(), (a) => a.reset(), GameConfig.asteroid.poolSize);
    this.activeBullets = [];
    this.activeAsteroids = [];

    this.hud = new HUD();
    this.addChild(this.hud);

    gameEvents.emit('scoreChanged', { score: 0 });
    gameEvents.emit('healthChanged', { health: this.player.health.current, maxHealth: this.player.health.max });

    this.addChild(new MobileControls());
  }

  onExit(): void {
    // Пулы и активные сущности живут только внутри сцены — уходят вместе с ней.
  }

  update(dt: number): void {
    if (this.isOver) return;

    this.player.update(dt);
    if (this.player.tryFire()) {
      this.spawnBullet();
    }

    this.updateSpawner(dt);
    this.updateBullets(dt);
    this.updateAsteroids(dt);
    this.updateExplosions(dt);
    this.handleCollisions();
  }

  private updateExplosions(dt: number): void {
    for (let i = this.activeExplosions.length - 1; i >= 0; i--) {
      const e = this.activeExplosions[i];
      const life = (e as any).lifetime - dt * 2.5;
      if (life <= 0) {
        e.destroy();
        this.activeExplosions.splice(i, 1);
      } else {
        (e as any).lifetime = life;
        e.alpha = life;
        e.scale.set(1 + (1 - life) * 1.5);
      }
    }
  }

  private spawnBullet(): void {
    const bullet = this.bulletPool.acquire();
    bullet.fire(this.player.x, this.player.y - 20);
    if (!bullet.parent) this.addChild(bullet);
    this.activeBullets.push(bullet);
  }

  private updateSpawner(dt: number): void {
    this.spawnTimerMs += dt * 1000;
    if (this.spawnTimerMs >= this.nextSpawnInMs) {
      this.spawnTimerMs = 0;
      this.spawnAsteroid();

      // сложность растёт вместе со счётом, но не опускается ниже минимума
      const ramp = this.score * GameConfig.asteroid.difficultyRampPerScore;
      this.nextSpawnInMs = Math.max(
        GameConfig.asteroid.spawnIntervalMsMin,
        GameConfig.asteroid.spawnIntervalMsStart - ramp,
      );
    }
  }

  private spawnAsteroid(): void {
    const asteroid = this.asteroidPool.acquire();
    const margin = GameConfig.asteroid.maxRadius;
    asteroid.spawn(randRange(margin, GameConfig.screen.width - margin));
    if (!asteroid.parent) this.addChild(asteroid);
    this.activeAsteroids.push(asteroid);
  }

  private updateBullets(dt: number): void {
    for (let i = this.activeBullets.length - 1; i >= 0; i--) {
      const bullet = this.activeBullets[i];
      bullet.update(dt);
      if (!bullet.alive) {
        this.bulletPool.release(bullet);
        this.activeBullets.splice(i, 1);
      }
    }
  }

  private updateAsteroids(dt: number): void {
    for (let i = this.activeAsteroids.length - 1; i >= 0; i--) {
      const asteroid = this.activeAsteroids[i];
      asteroid.update(dt);
      if (!asteroid.alive) {
        this.asteroidPool.release(asteroid);
        this.activeAsteroids.splice(i, 1);
      }
    }
  }

  private handleCollisions(): void {
    // пуля <-> астероид
    for (let bi = this.activeBullets.length - 1; bi >= 0; bi--) {
      const bullet = this.activeBullets[bi];
      for (let ai = this.activeAsteroids.length - 1; ai >= 0; ai--) {
        const asteroid = this.activeAsteroids[ai];
        if (bullet.intersects(asteroid)) {
          gameEvents.emit('asteroidDestroyed', { x: asteroid.x, y: asteroid.y });
          this.spawnExplosion(asteroid.x, asteroid.y);
          this.score += GameConfig.scoring.perKill;
          gameEvents.emit('scoreChanged', { score: this.score });

          bullet.alive = false;
          asteroid.alive = false;
          break;
        }
      }
    }

    // астероид <-> игрок
    for (const asteroid of this.activeAsteroids) {
      if (this.isOver) break;
      if (asteroid.alive && this.player.intersects(asteroid)) {
        asteroid.alive = false;
        this.damagePlayer();
      }
    }
  }

  private damagePlayer(): void {
    const isDead = this.player.health.damage(1);
    gameEvents.emit('playerHit', { remainingHealth: this.player.health.current });
    if (isDead) {
      this.endGame();
    }
  }

  private endGame(): void {
    this.isOver = true;
    gameEvents.emit('gameOver', { finalScore: this.score });
    this.onGameOver(this.score);
  }

  private spawnExplosion(x: number, y: number): void {
    const explosion = Sprite.from('asteroid');
    explosion.anchor.set(0.5);
    explosion.position.set(x, y);
    explosion.tint = 0x8888ff;
    (explosion as any).lifetime = 1.0;

    this.addChild(explosion);
    this.activeExplosions.push(explosion);
  }
}

