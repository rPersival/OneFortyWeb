import {COLLISION_TYPE, GameObject} from "./gameObject.js";

export class Key extends GameObject {
    #colorTop;
    #colorBottom;

    constructor(posX, posY, radius, colorTop, colorBottom) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, radius * 2, radius * 2);
        // ^^^ this is an architectural violation right here,
        //  but it's not that bad in this case and I think rewriting the whole will be too much.
        //  technically get height() and get width() will always return the same value

        this.#colorTop = colorTop;
        this.#colorBottom = colorBottom;
    }

    get colorTop() {
        return this.#colorTop;
    }

    get colorBottom() {
        return this.#colorBottom;
    }

    get radius() {
        return this.width / 2;
    }
}