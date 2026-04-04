import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class Key extends GameObject {
    static KEY_RADIUS = 9;
    #colorTop;
    #colorBottom;
    #collected = false;

    constructor(posX, posY, colorTop, colorBottom) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, Key.KEY_RADIUS * 2, Key.KEY_RADIUS * 2);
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
    onPlayerTouch(player) {
        if (this.#collected) {
            return null;
        }

        this.#collected = true;
        player.hasKey = true;
        return GameEvent.create(GAME_EVENT_TYPE.KEY_PICKUP, {key: this});
    }
}
