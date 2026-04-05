import {Obstacle} from "./obstacle.js";

export class MovableObstacle extends Obstacle {
    #destinationX;
    #destinationY;
    #originalX;
    #originalY;
    #elapsedTime = 0;
    #lastPhase = -1;
    #offset;
    #duration;

    constructor(posX, posY, width, height, destinationX, destinationY, offset, duration) {
        super(posX, posY, width, height);
        this.#originalX = posX;
        this.#originalY = posY;
        this.#destinationX = destinationX;
        this.#destinationY = destinationY;
        this.#offset = offset;
        this.#duration = duration;
    }

    get offset() {
        return this.#offset;
    }

    get duration() {
        return this.#duration;
    }

    update(deltaTime) {
        this.#elapsedTime += deltaTime;

        if (this.#elapsedTime < this.#offset) {
            return null;
        }

        if (this.#duration <= 0) {
            const reachedDestination = this.posX === this.#destinationX && this.posY === this.#destinationY;
            if (!reachedDestination) {
                this.moveTo(this.#destinationX, this.#destinationY);
            }
            return null;
        }

        const activeTime = this.#elapsedTime - this.#offset;
        const phase = Math.floor(activeTime / this.#duration);

        if (phase === this.#lastPhase) {
            return null;
        }

        this.#lastPhase = phase;

        if (phase % 2 === 0) {
            this.moveSmoothlyTo(this.#destinationX, this.#destinationY, this.#duration);
        } else {
            this.moveSmoothlyTo(this.#originalX, this.#originalY, this.#duration);
        }

        return null;
    }
}
