/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {BackgroundGenerator} from "./backgroundGenerator.js";

export class Background {
    #color;
    #playerColor;
    #platformColor;

    #layerTemplates;
    #overscanColumns;
    #generator;
    #layers = null;
    #size = null;

    constructor(color, playerColor, platformColor, layerTemplates = [], overscanColumns = 240, generator = new BackgroundGenerator()) {
        this.#color = color;
        this.#playerColor = playerColor;
        this.#platformColor = platformColor;
        this.#layerTemplates = layerTemplates.map((layer) => layer.clone());
        this.#overscanColumns = overscanColumns;
        this.#generator = generator;
    }

    getLayers(canvasWidth, canvasHeight) {
        if (this.#layers !== null && this.#size !== null &&
            this.#size.width === canvasWidth && this.#size.height === canvasHeight) {
            return this.#layers;
        }

        this.#size = {width: canvasWidth, height: canvasHeight};
        this.#layers = this.#generator.generate(this, canvasWidth, canvasHeight);
        return this.#layers;
    }

    get color() {
        return this.#color;
    }

    get playerColor() {
        return this.#playerColor;
    }

    get platformColor() {
        return this.#platformColor;
    }

    get layerTemplates() {
        return this.#layerTemplates.map((layer) => layer.clone());
    }

    get overscanColumns() {
        return this.#overscanColumns;
    }
}


