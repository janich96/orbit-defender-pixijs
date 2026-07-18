import { Component } from './Component';
import { gameEvents } from '../../core/EventBus';

/**
 * Компонент здоровья. Не знает ничего о HUD или сцене — просто
 * публикует событие при изменении. Кто угодно может подписаться.
 */
export class Health extends Component {
  current: number;
  readonly max: number;

  constructor(max: number) {
    super();
    this.max = max;
    this.current = max;
  }

  damage(amount = 1): boolean {
    this.current = Math.max(0, this.current - amount);
    gameEvents.emit('healthChanged', { health: this.current, maxHealth: this.max });
    return this.current <= 0; // true, если сущность "умерла"
  }

  get isDead(): boolean {
    return this.current <= 0;
  }
}
