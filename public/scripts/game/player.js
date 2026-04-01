import {GAME_OBJECT_TYPE, GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;
    #velocityY = 0;
    #collisionState = {
        hitSide: false,
        hitBottom: false,
        hitTop: false,
    };

    constructor(color, posX, posY, width, height, speed) {
        super(GAME_OBJECT_TYPE.PLAYER, color, posX, posY, width, height);
        this.#speed = speed;
    }

    get speed() {
        return this.#speed;
    }

    set velocityY(value) {
        this.#velocityY = value;
    }

    set collisionState(value) {
        this.#collisionState = value;
    }

    set grounded(value) {
        this.#collisionState.hitBottom = value;
    }

    get velocityY() {
        return this.#velocityY;
    }

    get grounded() {
        return this.#collisionState.hitBottom;
    }

    get touching() {
        return this.#collisionState.hitSide || this.#collisionState.hitTop || this.#collisionState.hitBottom;
    }
}