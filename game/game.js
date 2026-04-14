import Phaser from "phaser";
import MainScene from "./scenes/MainScene";

export function createGame(parent) {
    return new Phaser.Game({
        type: Phaser.AUTO,
        width: 1920,
        height: 1080,
        parent: parent,
        physics: {
            default: "arcade",
            arcade: {
                gravity: { y: 1000 },
            },
        },
        scene: [MainScene],
    });
}