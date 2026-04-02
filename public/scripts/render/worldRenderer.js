import {Canvas} from "./canvas.js";
import {getRgb} from "../util/stringUtil.js";
import {COLLISION_TYPE} from "../game/gameObject.js";
import {Player, RENDER_SHAPE} from "../game/player.js";
import {Obstacle} from "../game/obstacle.js";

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
        const layers = scene.background.getLayers(this.#canvas.width, this.#canvas.height);

        for (const layer of layers) {
            this.#drawBackgroundLayer(scene, layer);
        }
    }

    #drawBackgroundLayer(scene, layer) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((ctx) => {
            const parallaxX = Math.round((playerAnchor.centerX - camera.x) * layer.parallaxX);
            const parallaxY = Math.round((playerAnchor.centerY - camera.y) * layer.parallaxY);
            ctx.translate(parallaxX, parallaxY);

            let currentPos = -Math.floor(layer.columns.length / 2) * layer.columnWidth;
            const drawWidth = layer.columnWidth + 1;

            for (const columnTop of layer.columns) {
                this.drawRect(ctx, layer.color, currentPos, columnTop, drawWidth, this.#canvas.height + 1000);
                currentPos += layer.columnWidth;
            }
        });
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
        const playerColor = scene.background.playerColor;
        const playerAnchor = this.#getPlayerAnchor(player);

        this.#draw((ctx) => {
            switch (player.getRenderShape()) {
                case RENDER_SHAPE.MOVING:
                    this.drawCircle(ctx, playerColor, playerAnchor.x, playerAnchor.y, player.width, player.height);
                    break;
                case RENDER_SHAPE.IN_AIR:
                    this.drawTriangle(ctx, playerColor, playerAnchor.x, playerAnchor.y, player.width, player.height);
                    break;
                default: // or still
                    this.drawRect(ctx, playerColor, playerAnchor.x, playerAnchor.y, player.width, player.height);
                    break;
            }
        });
    }

    drawWorldObjects(scene) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((ctx) => {
            ctx.translate(playerAnchor.centerX - camera.x, playerAnchor.centerY - camera.y);
            // ctx.scale(camera.zoom, camera.zoom);

            for (const obj of scene.objects) {
                if (obj instanceof Player) {
                    continue;
                }

                // todo: platforms only for now
                this.drawObject(ctx, obj, scene.background.platformColor);
            }
        });
    }

    drawObject(ctx, obj, color) {
        if (obj instanceof Obstacle) {
            this.drawNoiseRect(ctx, obj);
            return;
        }

        this.drawRect(ctx, color, obj.posX, obj.posY, obj.width, obj.height);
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

    // todo: future (if not current) performance bottleneck
    //  will likely need to pregenerate it whenever i figure that out
    drawNoiseRect(ctx, obj, color = "#FFFFFF") {
        const imageData = this.#noiseContext.createImageData(obj.width, obj.height);
        const byteData = imageData.data;

        const { r, g, b } = getRgb(color);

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

    destroy() {
        this.#canvas.unmount();
    }
}
