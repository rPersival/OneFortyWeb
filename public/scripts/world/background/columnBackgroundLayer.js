/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {getRandomInt} from "../../util/mathUtil.js";

export class ColumnBackgroundLayer {
    #color;
    #columns;
    #parallaxX;
    #parallaxY;
    #columnWidth;
    #colorOffset;
    #minTopRatio;
    #maxTopRatio;
    #startTopRatio;
    #maxStepRatio;

    constructor({
        color = null,
        columns = [],
        parallaxX,
        parallaxY,
        columnWidth,
        colorOffset = null,
        minTopRatio = null,
        maxTopRatio = null,
        startTopRatio = null,
        maxStepRatio = null,
    }) {
        this.#color = color;
        this.#columns = [...columns];
        this.#parallaxX = parallaxX;
        this.#parallaxY = parallaxY;
        this.#columnWidth = columnWidth;
        this.#colorOffset = colorOffset === null ? null : {...colorOffset};
        this.#minTopRatio = minTopRatio;
        this.#maxTopRatio = maxTopRatio;
        this.#startTopRatio = startTopRatio;
        this.#maxStepRatio = maxStepRatio;
    }

    get color() {
        return this.#color;
    }

    get columns() {
        return this.#columns;
    }

    get parallaxX() {
        return this.#parallaxX;
    }

    get parallaxY() {
        return this.#parallaxY;
    }

    get columnWidth() {
        return this.#columnWidth;
    }

    get colorOffset() {
        return this.#colorOffset === null ? null : {...this.#colorOffset};
    }

    get minTopRatio() {
        return this.#minTopRatio;
    }

    get maxTopRatio() {
        return this.#maxTopRatio;
    }

    get startTopRatio() {
        return this.#startTopRatio;
    }

    get maxStepRatio() {
        return this.#maxStepRatio;
    }

    clone() {
        return new ColumnBackgroundLayer({
            color: this.#color,
            columns: this.#columns,
            parallaxX: this.#parallaxX,
            parallaxY: this.#parallaxY,
            columnWidth: this.#columnWidth,
            colorOffset: this.#colorOffset,
            minTopRatio: this.#minTopRatio,
            maxTopRatio: this.#maxTopRatio,
            startTopRatio: this.#startTopRatio,
            maxStepRatio: this.#maxStepRatio,
        });
    }

    static generateLayer({minTop, maxTop, startTop, maxStep, amount, color, parallaxX, parallaxY, columnWidth}) {
        const columns = [];
        let currentTop = startTop;
        let direction = getRandomInt(0, 1) === 0 ? -1 : 1;

        while (columns.length < amount) {
            const stepCount = getRandomInt(3, 5);

            for (let i = 0; i < stepCount && columns.length < amount; i++) {
                columns.push(currentTop);

                const currentStep = getRandomInt(3, maxStep);
                currentTop += direction * currentStep;
                currentTop = Math.max(minTop, Math.min(maxTop, currentTop));
                if (currentTop === minTop || currentTop === maxTop) {
                    break;
                }
            }

            direction *= -1;
        }

        return new ColumnBackgroundLayer({
            color,
            columns,
            parallaxX,
            parallaxY,
            columnWidth,
        });
    }
}


