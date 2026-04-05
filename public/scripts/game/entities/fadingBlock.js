/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

// A hazard/platform hybrid that flashes, relocates, and can trigger additional scripted behavior.
export class FadingBlock extends GameObject {
    #destinationX;
    #destinationY;
    #originalX;
    #originalY;
    #moved;
    #fading = false;
    #fadingTime = 1.5;
    #fadingProgress = 0;
    #callback;

    constructor(posX, posY, width, height, destinationX, destinationY, callback = null) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
        this.#originalX = posX;
        this.#originalY = posY;
        this.#destinationX = destinationX;
        this.#destinationY = destinationY;
        this.#fading = false;
        this.#callback = callback;
    }

    get fading() {
        return this.#fading;
    }

    get fadingProgress() {
        return this.#fadingProgress;
    }

    update(deltaTime) {
        super.update(deltaTime);

        if (!this.#fading) {
            return null;
        }

        this.#fadingProgress += deltaTime / this.#fadingTime;

        if (this.#fadingProgress < 1) {
            return null;
        }

        // The block alternates between two fixed positions after the warning fade completes.
        if (!this.#moved) {
            this.moveTo(this.#destinationX, this.#destinationY);
        } else {
            this.moveTo(this.#originalX, this.#originalY);
        }

        this.#moved = !this.#moved;
        this.#fading = false;
        this.#fadingProgress = 0;

        if (this.#callback !== null) {
            return this.#callback();
        }
        return null;
    }

    // override
    onPlayerTouch() {
        if (this.#fading) {
            return null;
        }

        // Touching the block arms the delayed teleport and lets the renderer/audio react immediately.
        this.#fading = true;
        this.#fadingProgress = 0;

        return GameEvent.create(GAME_EVENT_TYPE.FADING_BLOCK, {block: this});
    }
}
