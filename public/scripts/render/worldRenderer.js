import {Canvas} from "./canvas.js";
import {offsetRgb} from "../util/mathUtil.js";
import {getRgbFromHex, rgbToHex} from "../util/stringUtil.js";
import {GAME_OBJECT_TYPE} from "../game/gameObject.js";

export class WorldRenderer {
    #canvas;

    constructor() {
        this.#canvas = new Canvas();
        this.#canvas.mount();
    }

    draw(scene) {
        this.clear(scene.background.color);
        this.drawBackground(scene);
        this.drawWorldObjects(scene);
        this.drawPlayer(scene);
    }

    // todo: nudge values for the parallax
    drawBackground(scene) {
        this.#drawBackgroundLayer(scene, 0, 3, 1);
        this.#drawBackgroundLayer(scene, 1, 2, 2);
        this.#drawBackgroundLayer(scene, 2, 1, 3);
    }

    #drawBackgroundLayer(scene, layer, parallax, colorMultiplier) {
        const camera = scene.camera;
        const background = scene.background;
        const playerAnchor = this.#getPlayerAnchor(scene.player);
        // todo: too many calls
        const layers = background.ensureLayers(this.#canvas.width, this.#canvas.height);
        let currentLayer = null;

        // todo: make it better
        switch (layer) {
            case 0:
                currentLayer = layers.far;
                break;
            case 1:
                currentLayer = layers.mid;
                break;
            case 2:
                currentLayer = layers.near;
                break;
        }

        this.#draw((ctx) => {
            const parallaxX = Math.round((playerAnchor.centerX - camera.x) / parallax);
            const parallaxY = Math.round((playerAnchor.centerY - camera.y) / (parallax * 3));
            ctx.translate(parallaxX, parallaxY);

            const dr = 13;
            const dg = 22;
            const db = 13;

            const color = rgbToHex(offsetRgb(getRgbFromHex(background.color), dr * colorMultiplier, dg * colorMultiplier, db * colorMultiplier));

            let currentPos = -layers.segmentWidth * 300;
            const drawWidth = layers.segmentWidth + 1;

            for (let i = 0; i < currentLayer.length; i++) {
                this.drawRect(ctx, color, currentPos, currentLayer[i], drawWidth, 1000);

                currentPos += layers.segmentWidth;
            }
        })
    }

    // drawPlayer(scene) {
    //     // todo: create and use player object
    //     const camera = scene.camera;
    //     const objWidth = 30;
    //     const objHeight = 30;
    //     const posX = (this.#canvas.width - objWidth) / 2;
    //     const posY = (this.#canvas.height - objHeight) / 2 + this.#canvas.height * 0.1;
    //     const color = 'black';
    //
    //     this.#draw((ctx) => {
    //         this.drawRect(ctx, color, posX, posY, objWidth, objHeight);
    //     });
    // }

    drawPlayer(scene) {
        const player = scene.player;
        const playerAnchor = this.#getPlayerAnchor(player);

        this.#draw((ctx) => {
            this.drawRect(ctx, player.color, playerAnchor.x, playerAnchor.y, player.width, player.height);
        });
    }

    drawWorldObjects(scene) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((ctx) => {
            ctx.translate(playerAnchor.centerX - camera.x, playerAnchor.centerY - camera.y);
            // ctx.scale(camera.zoom, camera.zoom);

            for (const obj of scene.objects) {
                if (obj.gameObjectType !== GAME_OBJECT_TYPE.PLAYER)
                this.drawRect(ctx, obj.color, obj.posX, obj.posY, obj.width, obj.height);
                // this.generateWhiteNoise(ctx, obj.posX, obj.posY, obj.width, obj.height);
            }
        });
    }

    drawRect(ctx, color, posX, posY, width, height) {
        ctx.fillStyle = color;
        ctx.fillRect(posX, posY, width, height);
    }

    generateWhiteNoise(ctx, posX, posY, width, height) {
        const imageData = ctx.createImageData(width, height);
        const byteData = imageData.data;

        for (let i = 0; i < byteData.length; i += 4) {
            const value = Math.random() * 255;

            byteData[i] = value      // R
            byteData[i + 1] = value; // G
            byteData[i + 2] = value; // B
            byteData[i + 3] = 255;   // A
        }

        ctx.putImageData(imageData, posX, posY);
    }

    clear(color = "#000000") {
        this.#canvas.clear();
        if (color !== null) {
            this.#canvas.drawBackground(color);
        }
    }

    #draw(callback) {
        this.#canvas.draw(callback);
    }

    #getPlayerAnchor(player) {
        const x = (this.#canvas.width - player.width) / 2;
        const y = (this.#canvas.height - player.height) / 2 + this.#canvas.height * 0.1;

        return {
            x,
            y,
            centerX: x + player.width / 2,
            centerY: y + player.height / 2,
        };
    }
}
