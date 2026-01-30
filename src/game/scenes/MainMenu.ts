import { Scene } from 'phaser';

export class MainMenu extends Scene {
    constructor() {
        super('MainMenu');
    }

    create() {
        const { width, height } = this.scale;

        this.cameras.main.setBackgroundColor('#000000');

        const titleText = this.add.text(width / 2, height / 2 - 50, '미로', {
            fontFamily: 'Arial Black',
            fontSize: '120px',
            color: '#ffffff',
            stroke: '#333333',
            strokeThickness: 8
        }).setOrigin(0.5);

        const subtitleText = this.add.text(width / 2, height / 2 + 80, '아무키나 누르세요', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#cccccc'
        }).setOrigin(0.5);

        this.tweens.add({
            targets: subtitleText,
            alpha: 0.3,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.input.keyboard?.once('keydown', () => {
            this.cameras.main.fadeOut(600, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('MultiplayerMaze');
            });
        });

        this.input.once('pointerdown', () => {
            this.cameras.main.fadeOut(600, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('MultiplayerMaze');
            });
        });

        this.cameras.main.fadeIn(600, 0, 0, 0);
    }
}
