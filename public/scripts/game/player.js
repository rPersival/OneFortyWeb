import {GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;

    constructor(gameObjectType, color, posX, posY, width, height, speed) {
        super(gameObjectType, color, posX, posY, width, height);
        this.#speed = speed;
    }

    get speed() {
        return this.#speed;
    }
}