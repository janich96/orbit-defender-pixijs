import { Text } from 'pixi.js';
import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { GameConfig } from '../config/GameConfig';

export class GameOverScene extends Scene {
  constructor(private score: number, private onRestart: () => void) {
    super();
  }

  onEnter(): void {
    const title = new Text({
      text: 'GAME OVER',
      style: { fill: 0xff6b6b, fontSize: 36, fontFamily: 'Arial, sans-serif', fontWeight: '800' },
    });
    title.anchor.set(0.5);
    title.position.set(GameConfig.screen.width / 2, 260);
    this.addChild(title);

    const scoreText = new Text({
      text: `Score: ${this.score}`,
      style: { fill: 0xffffff, fontSize: 22, fontFamily: 'Arial, sans-serif' },
    });
    scoreText.anchor.set(0.5);
    scoreText.position.set(GameConfig.screen.width / 2, 320);
    this.addChild(scoreText);

    const prevBest = Number(localStorage.getItem('orbitBestScore')) || 0;
    const bestScore = Math.max(this.score, prevBest);
    localStorage.setItem('orbitBestScore', String(bestScore));

    const bestText = new Text({
      text: `Best: ${bestScore}`,
      style: { fill: 0x5ee3ff, fontSize: 18, fontFamily: 'Arial, sans-serif' },
    });
    bestText.anchor.set(0.5);
    bestText.position.set(GameConfig.screen.width / 2, 360);
    this.addChild(bestText);

    const restartBtn = new Button('Restart');
    restartBtn.position.set(GameConfig.screen.width / 2, 420);
    restartBtn.onClick(() => this.onRestart());
    this.addChild(restartBtn);
  }

  onExit(): void { }
  update(): void { }
}
