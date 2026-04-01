import {GAME_OBJECT_TYPE, GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;
    #velocityY = 0;
    #moving = false;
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

    set moving(value) {
        this.#moving = value;
    }

    get velocityY() {
        return this.#velocityY;
    }

    get grounded() {
        return this.#collisionState.hitBottom;
    }

    get collisionState() {
        return this.#collisionState;
    }

    get moving() {
        return this.#moving;
    }
}
