import {COLLISION_TYPE, GameObject} from "./gameObject.js";

export class Player extends GameObject {
    #speed;
    #velocityY = 0;
    #collisionState = {
        hitSide: false,
        hitBottom: false,
        hitTop: false,
    };
    #playerState = {
        jumped: false,
        moving: false
    };
    #hasKey;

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

    set jumped(value) {
        this.#playerState.jumped = value;
    }

    set moving(value) {
        this.#playerState.moving = value;
    }

    set hasKey(value) {
        this.#hasKey = value;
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
        return this.#playerState.moving;
    }

    get jumped() {
        return this.#playerState.jumped;
    }

    get hasKey() {
        return this.#hasKey;
    }

    getRenderShape() {
        if (!this.#collisionState.hitSide && !this.#collisionState.hitBottom || this.#playerState.jumped) {
            return RENDER_SHAPE.IN_AIR;
        }

        if (this.#playerState.moving && !this.#collisionState.hitSide) {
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
