import { Text } from 'pixi.js';
import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { GameConfig } from '../config/GameConfig';

export class MenuScene extends Scene {
  constructor(private onPlay: () => void) {
    super();
  }

  onEnter(): void {
    const title = new Text({
      text: 'ORBIT DEFENDER',
      style: { fill: 0x5ee3ff, fontSize: 34, fontFamily: 'Arial, sans-serif', fontWeight: '800' },
    });
    title.anchor.set(0.5);
    title.position.set(GameConfig.screen.width / 2, 220);
    this.addChild(title);

    const subtitle = new Text({
      text: '← → or A/D — Move\nSpace — Fire',
      style: { fill: 0xaab0c8, fontSize: 16, fontFamily: 'Arial, sans-serif', align: 'center' },
    });
    subtitle.anchor.set(0.5);
    subtitle.position.set(GameConfig.screen.width / 2, 300);
    this.addChild(subtitle);

    const playBtn = new Button('Play');
    playBtn.position.set(GameConfig.screen.width / 2, 420);
    playBtn.onClick(() => this.onPlay());
    this.addChild(playBtn);
  }

  onExit(): void { }
  update(): void { }
}
