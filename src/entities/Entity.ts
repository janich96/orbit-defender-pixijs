import { Container } from 'pixi.js';
import { Component } from './components/Component';

/**
 * Базовая игровая сущность: позиция, скорость, коллизионный радиус
 * и лёгкая система компонентов (composition over inheritance).
 *
 * Общая физика/жизненный цикл живут здесь, а специфичное поведение
 * (например, здоровье) подключается компонентом — это не полноценный ECS
 * (для демо-проекта он избыточен), но принцип тот же: не раздувать
 * иерархию наследования ради каждой новой способности.
 */
export abstract class Entity extends Container {
  vx = 0;
  vy = 0;
  radius: number;
  alive = true;

  private components: Component[] = [];

  protected constructor(radius: number) {
    super();
    this.radius = radius;
  }

  addComponent(component: Component): this {
    this.components.push(component);
    component.attach(this);
    return this;
  }

  getComponent<T extends Component>(type: new (...args: any[]) => T): T | undefined {
    return this.components.find((c) => c instanceof type) as T | undefined;
  }

  /** Базовое перемещение по скорости. Наследники вызывают super.update(dt) и добавляют своё. */
  update(dt: number): void {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    for (const c of this.components) c.update(dt);
  }

  intersects(other: Entity): boolean {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const distSq = dx * dx + dy * dy;
    const r = this.radius + other.radius;
    return distSq <= r * r;
  }
}
