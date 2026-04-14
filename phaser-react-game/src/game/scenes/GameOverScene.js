import * as Phaser from "phaser";
import { gameEvents } from "../game";

export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    init(data) {
        this.score = data.score || 0;
    }

    create() {
        this.add.text(this.cameras.main.centerX, this.cameras.main.centerY - 100, "Game Over!", {
            fontSize: "64px",
            fill: "#fff"
        }).setOrigin(0.5);

        this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, `Score: ${this.score}`, {
            fontSize: "32px",
            fill: "#fff"
        }).setOrigin(0.5);

        this.add.text(this.cameras.main.centerX, this.cameras.main.centerY + 100, "Click to restart", {
            fontSize: "24px",
            fill: "#fff"
        }).setOrigin(0.5);

        this.input.on("pointerdown", () => {
            gameEvents.emit("restart");
            this.scene.start("MainScene");
        });
    }
}
