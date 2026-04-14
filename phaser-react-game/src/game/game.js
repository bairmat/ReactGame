import * as Phaser from "phaser";
import MainScene from "./scenes/MainScene";
import GameOverScene from "./scenes/GameoverScene";


export const gameEvents = new Phaser.Events.EventEmitter();

export function createGame(parent) {
    return new Phaser.Game({
        type: Phaser.AUTO,
        width: window.innerWidth,
        height: window.innerHeight,
        parent: parent,
        scale: {
            mode: Phaser.Scale.RESIZE,
            autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        physics: {
            default: "arcade",
            arcade: {
                gravity: { y: 1000 },
            },
        },
        scene: [MainScene, GameOverScene]
    });
}