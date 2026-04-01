import {getRandomInt} from "../util/mathUtil.js";

export class Background {
    #color;
    #layers = null;
    #size = null;

    constructor(color = "#000000") {
        this.#color = color;
    }

    ensureLayers(canvasWidth, canvasHeight) {
        if (this.#layers !== null && this.#size !== null &&
            this.#size.width === canvasWidth && this.#size.height === canvasHeight) {
            return this.#layers;
        }

        const segmentWidth = 48;
        const segmentCount = Math.ceil(canvasWidth / segmentWidth) + 800;

        this.#size = {width: canvasWidth, height: canvasHeight};
        this.#layers = {
            segmentWidth: segmentWidth,
            far: this.generateLayer(0, Math.round(canvasHeight * 0.30), Math.round(canvasHeight * 0.12), Math.round(canvasHeight * 0.1), segmentCount),
            mid: this.generateLayer(Math.round(canvasHeight * 0.28), Math.round(canvasHeight * 0.60), Math.round(canvasHeight * 0.42), Math.round(canvasHeight * 0.1), segmentCount),
            near: this.generateLayer(Math.round(canvasHeight * 0.75), Math.round(canvasHeight), Math.round(canvasHeight * 0.74), Math.round(canvasHeight * 0.1), segmentCount),
        };

        return this.#layers;
    }

    generateLayer(minTop, maxTop, startTop, maxStep, amount) {
        const rectangles = [];
        let currentTop = startTop;
        let direction = getRandomInt(0, 1) === 0 ? -1 : 1;

        while (rectangles.length < amount) {
            // const runLength = Math.min(getRandomInt(1, 2), amount - rectangles.length);
            // for (let i = 0; i < 2; i++) {

            const stepCount = getRandomInt(3, 5);

            for (let i = 0; i < stepCount; i++) {
                rectangles.push(currentTop);

                let currentStep = getRandomInt(3, maxStep);
                currentTop += direction * currentStep;
                currentTop = Math.max(minTop, Math.min(maxTop, currentTop));
                if (currentTop === minTop || currentTop === maxTop) {
                    break;
                }
            }
            direction *= -1;
            // }
            // const stepCount = getRandomInt(1, 2);
        }

        return rectangles;
    }
    get color() {
        return this.#color;
    }

    set color(value) {
        this.#color = value;
    }
}
