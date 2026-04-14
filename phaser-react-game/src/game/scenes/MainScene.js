import * as Phaser from "phaser";
import { gameEvents } from "../game";
export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
    }

    preload() {
        this.load.image("sky", "assets/sky.png");
        this.load.image("ground", "assets/ground.png");
        this.load.image("star", "assets/star.png");
        this.load.image("axe", "assets/axe.png");
        this.load.spritesheet("dude", "assets/player.png", {
            frameWidth: 32,
            frameHeight: 40,
        });
        this.load.audio("collect", "assets/collect.wav");
    }

    create() {

        const level = [
            { x: 100, y: 900 },
            { x: 400, y: 700 },
            { x: 700, y: 500 },
        ];
        this.add.image(900, 500, "sky");

        this.platforms = this.physics.add.staticGroup();
        this.player = this.physics.add.sprite(100, 450, "dude");

        this.player.setBounce(0);
        this.player.setDragX(600);
        this.player.setMaxVelocity(300, 800);
        this.player.setCollideWorldBounds(true);

        level.forEach(p => {
            this.platforms.create(p.x, p.y, "ground");
        });

        // animations
        this.anims.create({
            key: "left",
            frames: this.anims.generateFrameNumbers("dude", { start: 0, end: 3 }),
            frameRate: 20,
            repeat: -1,
        });

        this.anims.create({
            key: "turn",
            frames: [{ key: "dude", frame: 4 }],
            frameRate: 20,
        });

        this.anims.create({
            key: "right",
            frames: this.anims.generateFrameNumbers("dude", { start: 5, end: 8 }),
            frameRate: 20,
            repeat: -1,
        });

        this.keys = this.input.keyboard.addKeys({
            w: Phaser.Input.Keyboard.KeyCodes.W,
            a: Phaser.Input.Keyboard.KeyCodes.A,
            s: Phaser.Input.Keyboard.KeyCodes.S,
            d: Phaser.Input.Keyboard.KeyCodes.D
        });

        // stars
        this.stars = this.physics.add.group({
            key: "star",
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 },
        });

        this.stars.getChildren().forEach((child) => {
            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
        });

        this.score = 0;


        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.stars, this.platforms);
        this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);

        // bombs
        this.bombs = this.physics.add.group();
        this.physics.add.collider(this.bombs, this.platforms);
        this.physics.add.collider(this.player, this.bombs, this.hitBomb, null, this);
    }

    collectStar(player, star) {
        star.disableBody(true, true);

        this.score += 10;
        gameEvents.emit("scoreUpdate", this.score);
        this.sound.play("collect");

        if (this.stars.countActive(true) === 0) {
            this.stars.getChildren().forEach((child) => {
                child.enableBody(true, child.x, 0, true, true);
            });


            const x =
                player.x < 400
                    ? Phaser.Math.Between(400, 800)
                    : Phaser.Math.Between(0, 400);

            this.bombs.create(x, 16, "axe")
                .setBounce(1)
                .setCollideWorldBounds(true)
                .setVelocity(Phaser.Math.Between(-200, 200), 20);
        }
    }


    hitBomb(player, bomb) {
        this.physics.pause();

        player.setTint(0xff0000);
        player.anims.play("turn");

        this.time.delayedCall(1000, () => {
            this.scene.start("GameOverScene", { score: this.score });
        });
    }

    update() {
        if (this.keys.a.isDown) {
            this.player.setVelocityX(-260);
            this.player.anims.play("left", true);
        }
        else if (this.keys.d.isDown) {
            this.player.setVelocityX(260);
            this.player.anims.play("right", true);
        }
        else {
            this.player.setVelocityX(0);
            this.player.anims.play("turn");
        }

        if (this.keys.w.isDown && this.player.body.blocked.down) {
            this.player.setVelocityY(-700);
        }

    }
}