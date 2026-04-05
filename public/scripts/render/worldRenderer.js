/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {Player, RENDER_SHAPE} from "../game/entities/player.js";
import {Obstacle} from "../game/entities/obstacle.js";
import {CanvasDrawer} from "./canvasDrawer.js";
import {Key} from "../game/entities/key.js";
import {FadingBlock} from "../game/entities/fadingBlock.js";
import {getRgb, invertColor, rgbToHex} from "../util/stringUtil.js";
import {Portal} from "../game/entities/portal.js";
import {Trigger} from "../game/entities/trigger.js";

// High-level render class. WorldRenderer -> CanvasDrawer -> Canvas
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

    drawBackground(scene) {
        // Background layers are regenerated from viewport size so parallax fills the screen cleanly.
        const layers = scene.background.getLayers(this.#canvasDrawer.width, this.#canvasDrawer.height);

        for (const layer of layers) {
            this.#drawBackgroundLayer(scene, layer);
        }
    }

    #drawBackgroundLayer(scene, layer) {
        const camera = scene.camera;
        const playerAnchor = this.#getPlayerAnchor(scene.player);

        this.#draw((drawer) => {
            // The player stays anchored on screen, so the background parallax is derived from camera drift.
            const parallaxX = Math.round((playerAnchor.centerX - camera.x) * layer.parallaxX);
            const parallaxY = Math.round((playerAnchor.centerY - camera.y) * layer.parallaxY);

            drawer.translate(parallaxX, parallaxY);

            let currentPos = -Math.floor(layer.columns.length / 2) * layer.columnWidth;
            const drawWidth = layer.columnWidth + 1;

            for (const columnTop of layer.columns) {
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
                    drawer.drawCircle(playerColor, playerAnchor.x, playerAnchor.y,
                        Math.min(player.width / 2, player.height / 2));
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
            // World-space objects are translated relative to the centered player/camera pair.
            drawer.translate(playerAnchor.centerX - camera.x, playerAnchor.centerY - camera.y);

            for (const obj of scene.objects) {
                if (obj instanceof Player) {
                    continue;
                }

                this.drawWorldObject(drawer, obj, scene.background);
            }
        });
    }

    drawWorldObject(drawer, obj, sceneBackground) {
        if (obj instanceof Trigger) {
            // Triggers are intentionally invisible and only affect gameplay state.
            return;
        }

        if (obj instanceof Obstacle) {
            drawer.drawNoiseRect("#FFFFFF", obj.posX, obj.posY, obj.width, obj.height);
            return;
        }

        if (obj instanceof Key) {
            if (obj.collected) {
                return;
            }
            drawer.drawCircle(sceneBackground.playerColor, obj.posX, obj.posY, obj.radius);
            let offset = 3;
            drawer.drawSplitCircles(obj.posX + offset, obj.posY + offset, obj.radius - offset, obj.colorTop, obj.colorBottom);
            return;
        }

        if (obj instanceof Portal) {
            drawer.drawSplitCircle(obj.posX, obj.posY, obj.radius, sceneBackground.playerColor, 0);
            drawer.drawCircle(invertColor(sceneBackground.playerColor, true), obj.posX + (obj.radius - Key.KEY_RADIUS), obj.posY + 6/5 * obj.radius, Key.KEY_RADIUS);
            return;
        }

        if (obj instanceof FadingBlock && obj.fading) {
            let fadingProgress = obj.fadingProgress;
            let rgbColor = getRgb(sceneBackground.platformColor);

            // Fade blocks invert toward the background complement to telegraph danger before they move.
            const inverted = {
                r: 255 - rgbColor.r,
                g: 255 - rgbColor.g,
                b: 255 - rgbColor.b
            };

            const result = {
                r: Math.round(rgbColor.r + (inverted.r - rgbColor.r) * fadingProgress),
                g: Math.round(rgbColor.g + (inverted.g - rgbColor.g) * fadingProgress),
                b: Math.round(rgbColor.b + (inverted.b - rgbColor.b) * fadingProgress)
            };

            drawer.drawRect(rgbToHex(result), obj.posX, obj.posY, obj.width, obj.height);
            return;
        }

        drawer.drawRect(sceneBackground.platformColor, obj.posX, obj.posY, obj.width, obj.height);
    }

    #draw(callback) {
        this.#canvasDrawer.draw(callback);
    }

    #getPlayerAnchor(player) {
        // Keep the player slightly below center so there is more look-ahead above the jump arc.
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


