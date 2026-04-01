import {GAME_OBJECT_TYPE, GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;

    constructor(color, posX, posY, width, height, speed) {
        super(GAME_OBJECT_TYPE.PLAYER, color, posX, posY, width, height);
        this.#speed = speed;
    }

    get speed() {
        return this.#speed;
    }
}