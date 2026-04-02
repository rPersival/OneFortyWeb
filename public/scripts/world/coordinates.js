// todo: implement later and tie all objects to the world coordinates and stop relying on canvas
export class Coordinates {
    #x;
    #y;

    constructor(x, y) {
        this.#x = x;
        this.#y = y;
    }

    static fromCanvas(canvasX, canvasY) {
        // todo: implement
        return new Coordinates(canvasX, canvasY);
    }

    toCanvas() {
        return { x: this.#x, y: this.#y };
    }
}
