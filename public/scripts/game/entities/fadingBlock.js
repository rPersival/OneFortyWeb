import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class FadingBlock extends GameObject {
    #destinationX;
    #destinationY;
    #originalX;
    #originalY;
    #moved;
    #fading = false;
    #fadingTime = 1.5;
    #fadingProgress = 0;

    constructor(posX, posY, width, height, destinationX, destinationY) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
        this.#originalX = posX;
        this.#originalY = posY;
        this.#destinationX = destinationX;
        this.#destinationY = destinationY;
        this.#fading = false;
    }

    get fading() {
        return this.#fading;
    }

    get fadingProgress() {
        return this.#fadingProgress;
    }

    update(deltaTime) {
        if (!this.#fading) {
            return;
        }

        this.#fadingProgress += deltaTime / this.#fadingTime;

        if (this.#fadingProgress < 1) {
            return;
        }

        if (!this.#moved) {
            this.moveTo(this.#destinationX, this.#destinationY);
        } else {
            this.moveTo(this.#originalX, this.#originalY);
        }

        this.#moved = !this.#moved;
        this.#fading = false;
        this.#fadingProgress = 0;
    }

    // override
    onPlayerTouch() {
        if (this.#fading) {
            return null;
        }

        this.#fading = true;
        this.#fadingProgress = 0;

        return GameEvent.create(GAME_EVENT_TYPE.FADING_BLOCK, {block: this});
    }
}
