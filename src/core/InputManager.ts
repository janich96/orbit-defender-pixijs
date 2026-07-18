/**
 * Централизованный обработчик ввода.
 * Сущности спрашивают "зажата ли клавиша", а не вешают свои
 * addEventListener — так проще тестировать и переключать раскладки
 * (например, заменить стрелки на WASD в одном месте).
 */
export class InputManager {
  private keys = new Set<string>();

  constructor() {
    window.addEventListener('keydown', (e) => this.keys.add(e.code));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
  }

  setMobileKey(code: string, isDown: boolean): void {
    if (isDown) this.keys.add(code);
    else this.keys.delete(code);
  }

  isDown(code: string): boolean {
    return this.keys.has(code);
  }

  get moveLeft(): boolean {
    return this.isDown('ArrowLeft') || this.isDown('KeyA');
  }

  get moveRight(): boolean {
    return this.isDown('ArrowRight') || this.isDown('KeyD');
  }

  get firePressed(): boolean {
    return this.isDown('Space');
  }
}

export const input = new InputManager();
