import { Container, Graphics } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';
import { input } from '../core/InputManager';

export class MobileControls extends Container {
    constructor() {
        super();

        const btnSize = 80;
        const padding = 20;
        const yPos = GameConfig.screen.height - btnSize - padding;

        // Left Button
        const leftBtn = new Graphics()
            .roundRect(0, 0, btnSize, btnSize, 16)
            .fill({ color: 0xffffff, alpha: 0.2 });
        leftBtn.position.set(padding, yPos);
        leftBtn.eventMode = 'static';
        leftBtn.on('pointerdown', () => input.setMobileKey('ArrowLeft', true));
        leftBtn.on('pointerup', () => input.setMobileKey('ArrowLeft', false));
        leftBtn.on('pointerupoutside', () => input.setMobileKey('ArrowLeft', false));

        // Right Button
        const rightBtn = new Graphics()
            .roundRect(0, 0, btnSize, btnSize, 16)
            .fill({ color: 0xffffff, alpha: 0.2 });
        rightBtn.position.set(padding + btnSize + 10, yPos);
        rightBtn.eventMode = 'static';
        rightBtn.on('pointerdown', () => input.setMobileKey('ArrowRight', true));
        rightBtn.on('pointerup', () => input.setMobileKey('ArrowRight', false));
        rightBtn.on('pointerupoutside', () => input.setMobileKey('ArrowRight', false));

        // Fire Button
        const fireBtn = new Graphics()
            .roundRect(0, 0, btnSize * 1.5, btnSize, 16)
            .fill({ color: 0xff8888, alpha: 0.3 });
        fireBtn.position.set(GameConfig.screen.width - btnSize * 1.5 - padding, yPos);
        fireBtn.eventMode = 'static';
        fireBtn.on('pointerdown', () => input.setMobileKey('Space', true));
        fireBtn.on('pointerup', () => input.setMobileKey('Space', false));
        fireBtn.on('pointerupoutside', () => input.setMobileKey('Space', false));

        this.addChild(leftBtn, rightBtn, fireBtn);

        // Only show on touch devices (basic check)
        if (!('ontouchstart' in window)) {
            this.visible = false;
        }
    }
}
