/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {Background} from "./background.js";

export class BackgroundBuilder {
    #color = "#000000";
    #playerColor = "#000000";
    #platformColor = "#000000";
    #overscanColumns = 240;
    #layers = [];

    setColor(color) {
        this.#color = color;
        return this;
    }

    setPlayerColor(color) {
        this.#playerColor = color;
        return this;
    }

    setPlatformColor(color) {
        this.#platformColor = color;
        return this;
    }

    setOverscanColumns(overscanColumns) {
        this.#overscanColumns = overscanColumns;
        return this;
    }

    addLayer(layer) {
        this.#layers.push(layer.clone());
        return this;
    }

    build() {
        return new Background(this.#color, this.#playerColor, this.#platformColor, this.#layers, this.#overscanColumns);
    }
}


