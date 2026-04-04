import {getRgb} from "../util/stringUtil.js";
import {Canvas} from "./canvas.js";

export class CanvasDrawer {
    #canvas;
    #ctx;
    #noiseCanvas;
    #noiseContext;

    constructor() {
        this.#canvas = new Canvas();
        this.#canvas.mount();

        this.#ctx = this.#canvas.context;

        // todo: think of a better solution. maybe link it to the original canvas class?
        this.#noiseCanvas = document.createElement("canvas");
        this.#noiseContext = this.#noiseCanvas.getContext("2d", {willReadFrequently: true});
    }

    draw(callback) {
        this.#canvas.draw(() => {
            this.#ctx.save();

            try {
                callback(this);
            } finally {
                this.#ctx.restore();
            }
        });
    }

    translate(x, y) {
        this.#ctx.translate(x, y);
    }

    drawRect(color, posX, posY, width, height) {
        this.#ctx.fillStyle = color;
        this.#ctx.fillRect(posX, posY, width, height);
    }

    drawTriangle(color, posX, posY, width, height = (Math.sqrt(3) / 2) * width) {
        this.#ctx.fillStyle = color;
        this.#ctx.beginPath();
        this.#ctx.moveTo(posX + width / 2, posY);
        this.#ctx.lineTo(posX + width, posY + height);
        this.#ctx.lineTo(posX, posY + height);
        this.#ctx.closePath();
        this.#ctx.fill();
    }

    drawCircle(color, posX, posY, radius) {
        this.#ctx.fillStyle = color;
        this.#ctx.beginPath();
        this.#ctx.arc(posX + radius, posY + radius, radius, 0, Math.PI * 2);
        this.#ctx.fill();
    }

    drawSplitCircles(posX, posY, radius, topColor, bottomColor) {
        this.drawSplitCircle(posX, posY, radius, topColor, Math.PI);

        this.drawSplitCircle(posX, posY, radius, bottomColor, 0);
    }

    drawSplitCircle(posX, posY, radius, color, startAngle) {
        this.#ctx.fillStyle = color;
        this.#ctx.beginPath();
        this.#ctx.arc(posX + radius, posY + radius, radius, startAngle, startAngle + Math.PI);
        this.#ctx.closePath();
        this.#ctx.fill();
    }

    // todo: future (if not current) performance bottleneck
    //  will likely need to pregenerate it whenever i figure that out
    drawNoiseRect(color, posX, posY, width, height) {
        const imageData = this.#noiseContext.createImageData(width, height);
        const byteData = imageData.data;

        const {r, g, b} = getRgb(color);

        for (let i = 0; i < byteData.length; i += 4) {
            const brightness = Math.random();

            byteData[i] = Math.round(r * brightness);
            byteData[i + 1] = Math.round(g * brightness);
            byteData[i + 2] = Math.round(b * brightness);
            byteData[i + 3] = 255;
        }

        this.#noiseCanvas.width = width;
        this.#noiseCanvas.height = height;
        this.#noiseContext.putImageData(imageData, 0, 0);

        this.#ctx.drawImage(this.#noiseCanvas, posX, posY, width, height);
    }

    clear(color = "#000000") {
        this.#canvas.clear();
        if (color !== null) {
            this.#canvas.drawBackground(color);
        }
    }

    destroy() {
        this.#canvas.unmount();
    }

    // todo: probably refactor to use cords instead
    get width() {
        return this.#canvas.width;
    }

    get height() {
        return this.#canvas.height;
    }
}
