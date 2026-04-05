/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";

// The player stores transient physics and render state on top of the base game object bounds.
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
    #key;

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

    set key(value) {
        this.#key = value;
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

    get key() {
        return this.#key;
    }

    getRenderShape() {
        // Shape changes provide immediate feedback for grounded, moving, and airborne states.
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


