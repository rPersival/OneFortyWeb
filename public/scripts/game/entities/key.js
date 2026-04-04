import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class Key extends GameObject {
    #colorTop;
    #colorBottom;
    #collected = false;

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

    get collected() {
        return this.#collected;
    }

    // override
    onPlayerTouch() {
        if (this.#collected) {
            return null;
        }

        this.#collected = true;
        return GameEvent.create(GAME_EVENT_TYPE.KEY_PICKUP, {key: this});
    }
}
