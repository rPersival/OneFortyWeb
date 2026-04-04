import {BackgroundGenerator} from "./backgroundGenerator.js";

export class Background {
    // todo: separate class for colors would be nice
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
