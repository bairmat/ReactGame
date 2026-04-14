import Phaser from "phaser";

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
    }

    create() {
        this.add.image(900, 500, "sky");

        this.platforms = this.physics.add.staticGroup();
        this.player = this.physics.add.sprite(100, 450, "dude");

        this.player.setBounce(0);
        this.player.setDragX(600);
        this.player.setMaxVelocity(300, 800);
        this.player.setCollideWorldBounds(true);

        this.platforms.create(800, 900, "ground").setScale(6).refreshBody();
        this.platforms.create(700, 500, "ground");
        this.platforms.create(750, 220, "ground");
        this.platforms.create(1650, 250, "ground");
        this.platforms.create(150, 650, "ground");
        this.platforms.create(250, 450, "ground");
        this.platforms.create(350, 250, "ground");
        this.platforms.create(1250, 650, "ground");
        this.platforms.create(1102, 565, "ground");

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

        this.cursors = this.input.keyboard.createCursorKeys();

        // stars
        this.stars = this.physics.add.group({
            key: "star",
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 },
        });

        this.stars.children.iterate((child) => {
            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
        });

        this.score = 0;
        this.scoreText = this.add.text(16, 16, "Score: 0", {
            fontSize: "22px",
            fill: "#000",
        }).setScrollFactor(0);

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
        this.scoreText.setText("Score: " + this.score);

        if (this.stars.countActive(true) === 0) {
            this.stars.children.iterate((child) => {
                child.enableBody(true, child.x, 0, true, true);
            });

            const x =
                player.x < 400
                    ? Phaser.Math.Between(400, 800)
                    : Phaser.Math.Between(0, 400);

            const bomb = this.bombs.create(x, 16, "axe");
            bomb.setBounce(1);
            bomb.setCollideWorldBounds(true);
            bomb.setVelocity(Phaser.Math.Between(-200, 200), 20);
        }
    }

    hitBomb(player) {
        this.physics.pause();
        player.setTint(0xff0000);
        player.anims.play("turn");
    }

    update() {
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-260);
            this.player.anims.play("left", true);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(260);
            this.player.anims.play("right", true);
        } else {
            this.player.setVelocityX(0);
            this.player.anims.play("turn");
        }

        if (this.cursors.up.isDown && this.player.body.blocked.down) {
            this.player.setVelocityY(-700);
        }
    }
}