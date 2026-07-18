import { Container, Graphics, Text } from 'pixi.js';

/**
 * Простая переиспользуемая кнопка. Вынесена отдельно от сцен,
 * чтобы MenuScene/GameOverScene не дублировали разметку и обработку hover/click.
 */
export class Button extends Container {
  constructor(label: string, width = 220, height = 56) {
    super();

    const bg = new Graphics();
    bg.roundRect(-width / 2, -height / 2, width, height, 12).fill({ color: 0x2a2f4a });
    this.addChild(bg);

    const text = new Text({
      text: label,
      style: { fill: 0xffffff, fontSize: 22, fontFamily: 'Arial, sans-serif', fontWeight: '600' },
    });
    text.anchor.set(0.5);
    this.addChild(text);

    this.eventMode = 'static';
    this.cursor = 'pointer';

    this.on('pointerover', () => bg.tint = 0xaad4ff);
    this.on('pointerout', () => bg.tint = 0xffffff);
  }

  onClick(handler: () => void): this {
    this.on('pointertap', handler);
    return this;
  }
}
