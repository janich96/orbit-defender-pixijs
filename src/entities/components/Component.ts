import type { Entity } from '../Entity';

/** Контракт компонента: подключается к сущности, живёт своей логикой в update(). */
export abstract class Component {
  protected entity!: Entity;

  attach(entity: Entity): void {
    this.entity = entity;
  }

  update(_dt: number): void {
    // по умолчанию ничего не делает — переопределяется наследником
  }
}
