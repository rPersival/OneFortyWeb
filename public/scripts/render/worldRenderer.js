import {Player, RENDER_SHAPE} from "../game/player.js";
import {Obstacle} from "../game/obstacle.js";
import {CanvasDrawer} from "./canvasDrawer.js";

export class WorldRenderer {
    #canvasDrawer;

    constructor() {
        this.#canvasDrawer = new CanvasDrawer();
    }

    draw(scene) {
        this.#canvasDrawer.clear(scene.background.color);
        this.drawBackground(scene);
        this.drawWorldObjects(scene);
        this.drawPlayer(scene);
    }

    // todo: nudge values for the parallax
    drawBackground(scene) {
        // todo: use cords later
        const layers = scene.background.getLayers(this.#canvasDrawer.width, this.#canvasDrawer.height);

        for (const layer of layers) {
            this.#drawBackgroundLayer(scene, layer);
        }
    }

    #drawBackgroundLayer(scene, layer) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((drawer) => {
            const parallaxX = Math.round((playerAnchor.centerX - camera.x) * layer.parallaxX);
            const parallaxY = Math.round((playerAnchor.centerY - camera.y) * layer.parallaxY);

            drawer.translate(parallaxX, parallaxY);

            let currentPos = -Math.floor(layer.columns.length / 2) * layer.columnWidth;
            const drawWidth = layer.columnWidth + 1;

            for (const columnTop of layer.columns) {
                // todo: cords
                drawer.drawRect(layer.color, currentPos, columnTop, drawWidth, this.#canvasDrawer.height + 1000);
                currentPos += layer.columnWidth;
            }
        });
    }

    drawPlayer(scene) {
        const player = scene.player;
        const playerColor = scene.background.playerColor;
        const playerAnchor = this.#getPlayerAnchor(player);

        this.#draw((drawer) => {
            switch (player.getRenderShape()) {
                case RENDER_SHAPE.MOVING:
                    drawer.drawCircle(playerColor, playerAnchor.x, playerAnchor.y, player.width, player.height);
                    break;
                case RENDER_SHAPE.IN_AIR:
                    drawer.drawTriangle(playerColor, playerAnchor.x, playerAnchor.y, player.width);
                    break;
                default:
                    drawer.drawRect(playerColor, playerAnchor.x, playerAnchor.y, player.width, player.height);
                    break;
            }
        });
    }

    drawWorldObjects(scene) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((drawer) => {
            drawer.translate(playerAnchor.centerX - camera.x, playerAnchor.centerY - camera.y);
            // drawer.scale(camera.zoom);

            for (const obj of scene.objects) {
                if (obj instanceof Player) {
                    continue;
                }

                // todo: platforms only for now
                this.drawWorldObject(drawer, obj, scene.background.platformColor);
            }
        });
    }

    drawWorldObject(drawer, obj, color) {
        if (obj instanceof Obstacle) {
            drawer.drawNoiseRect(color, obj.posX, obj.posY, obj.width, obj.height);
            return;
        }

        drawer.drawRect(color, obj.posX, obj.posY, obj.width, obj.height);
    }

    #draw(callback) {
        this.#canvasDrawer.draw(callback);
    }

    #getPlayerAnchor(player) {
        const x = (this.#canvasDrawer.width - player.width) / 2;
        const y = (this.#canvasDrawer.height - player.height) / 2 + this.#canvasDrawer.height * 0.1;

        return {
            x,
            y,
            centerX: x + player.width / 2,
            centerY: y + player.height / 2,
        };
    }

    destroy() {
        this.#canvasDrawer.destroy();
    }
}