/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class Key extends GameObject {
    static KEY_RADIUS = 9;
    #colorTop;
    #colorBottom;
    #collected = false;
    #targetLevel;

    constructor(posX, posY, colorTop, colorBottom, targetLevel) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, Key.KEY_RADIUS * 2, Key.KEY_RADIUS * 2);
        // ^^^ this is an architectural violation right here,
        //  but it's not that bad in this case and I think rewriting the whole will be too much.
        //  technically get height() and get width() will always return the same value

        this.#colorTop = colorTop;
        this.#colorBottom = colorBottom;
        this.#targetLevel = targetLevel;
    }

    set collected(value) {
        this.#collected = value;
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

    get collected() {
        return this.#collected;
    }

    get targetLevel() {
        return this.#targetLevel;
    }

    // override
    onPlayerTouch(player) {
        if (this.#collected) {
            return null;
        }

        if (player.key) {
            player.key.collected = false;
        }

        this.#collected = true;
        player.key = this;
        return GameEvent.create(GAME_EVENT_TYPE.KEY_PICKUP);
    }
}


