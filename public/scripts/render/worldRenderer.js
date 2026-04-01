import {Canvas} from "./canvas.js";
import {offsetRgb} from "../util/mathUtil.js";
import {getRgb, rgbToHex} from "../util/stringUtil.js";
import {GAME_OBJECT_TYPE} from "../game/gameObject.js";

export class WorldRenderer {
    #canvas;
    #noiseCanvas;
    #noiseContext;

    constructor() {
        this.#canvas = new Canvas();
        this.#canvas.mount();
        // todo: think of a better solution. maybe link it to the original canvas class?
        this.#noiseCanvas = document.createElement("canvas");
        this.#noiseContext = this.#noiseCanvas.getContext("2d", {willReadFrequently: true});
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

            const color = rgbToHex(offsetRgb(getRgb(background.color), dr * colorMultiplier, dg * colorMultiplier, db * colorMultiplier));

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
        const collisionState = player.collisionState;
        this.#draw((ctx) => {
            if (!collisionState.hitSide && !collisionState.hitBottom) {
                this.drawTriangle(ctx, player.color, playerAnchor.x, playerAnchor.y, player.width, player.height);
                return;
            }

            if (player.moving && !collisionState.hitSide) {
                this.drawCircle(ctx, player.color, playerAnchor.x, playerAnchor.y, player.width, player.height);
                return;
            }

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
                if (obj.gameObjectType === GAME_OBJECT_TYPE.PLAYER) {
                    continue;
                }

                this.drawObject(ctx, obj);
            }
        });
    }

    drawObject(ctx, obj) {
        if (obj.gameObjectType === GAME_OBJECT_TYPE.OBSTACLE) {
            this.drawNoiseRect(ctx, obj);
            return;
        }

        this.drawRect(ctx, obj.color, obj.posX, obj.posY, obj.width, obj.height);
    }

    drawRect(ctx, color, posX, posY, width, height) {
        ctx.fillStyle = color;
        ctx.fillRect(posX, posY, width, height);
    }

    drawTriangle(ctx, color, posX, posY, width, height) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(posX + width / 2, posY);
        ctx.lineTo(posX + width, posY + height);
        ctx.lineTo(posX, posY + height);
        ctx.closePath();
        ctx.fill();
    }

    drawCircle(ctx, color, posX, posY, width, height) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(posX + width / 2, posY + height / 2, Math.min(width, height) / 2, 0, Math.PI * 2);
        ctx.fill();
    }

    drawNoiseRect(ctx, obj) {
        const imageData = this.#noiseContext.createImageData(obj.width, obj.height);
        const byteData = imageData.data;

        const { r, g, b } = getRgb(obj.color);

        for (let i = 0; i < byteData.length; i += 4) {
            const brightness = Math.random();

            byteData[i] = Math.round(r * brightness);
            byteData[i + 1] = Math.round(g * brightness);
            byteData[i + 2] = Math.round(b * brightness);
            byteData[i + 3] = 255;
        }

        this.#noiseCanvas.width = obj.width;
        this.#noiseCanvas.height = obj.height;
        this.#noiseContext.putImageData(imageData, 0, 0);
        ctx.drawImage(this.#noiseCanvas, obj.posX, obj.posY, obj.width, obj.height);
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
