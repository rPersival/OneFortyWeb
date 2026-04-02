import {COLLISION_TYPE, GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;
    #velocityY = 0;
    #moving = false;
    #collisionState = {
        hitSide: false,
        hitBottom: false,
        hitTop: false,
    };

    constructor(posX, posY, width, height, speed) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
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

    getRenderShape() {
        if (!this.#collisionState.hitSide && !this.#collisionState.hitBottom) {
            return RENDER_SHAPE.IN_AIR;
        }

        if (this.#moving && !this.#collisionState.hitSide) {
            return RENDER_SHAPE.MOVING;
        }

        return RENDER_SHAPE.STILL;
    }
}

export const RENDER_SHAPE = {
    MOVING: 'circle',
    STILL: 'square',
    IN_AIR: 'triangle'
}
