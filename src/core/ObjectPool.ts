/**
 * Generic Object Pool.
 *
 * В играх с частым спавном (пули, частицы, враги) постоянные new/delete
 * дают нагрузку на GC и просадки FPS. Пул заранее создаёт объекты,
 * дальше они просто переиспользуются (acquire/release).
 */
export class ObjectPool<T> {
  private pool: T[] = [];
  private createFn: () => T;
  private resetFn: (item: T) => void;

  constructor(createFn: () => T, resetFn: (item: T) => void, initialSize: number) {
    this.createFn = createFn;
    this.resetFn = resetFn;
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(this.createFn());
    }
  }

  acquire(): T {
    const item = this.pool.pop();
    if (item) return item;
    // пул исчерпан — на всякий случай создаём ещё один, а не роняем игру
    return this.createFn();
  }

  release(item: T): void {
    this.resetFn(item);
    this.pool.push(item);
  }

  get availableCount(): number {
    return this.pool.length;
  }
}
