/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {Obstacle} from "./obstacle.js";
import {linearInterpolation} from "../../util/mathUtil.js";

// obstacle that is sync to the ambience
export class MovingObstacle extends Obstacle {
    #destinationX;
    #destinationY;
    #originalX;
    #originalY;
    #elapsedTime = 0;
    #offset;
    #duration;
    #delay;
    #syncLayerKey;

    constructor(posX, posY, width, height, destinationX, destinationY, offset, duration, delay = 0, options = {}) {
        super(posX, posY, width, height);
        this.#originalX = posX;
        this.#originalY = posY;
        this.#destinationX = destinationX;
        this.#destinationY = destinationY;
        this.#offset = offset;
        this.#duration = duration;
        this.#delay = delay;
        this.#syncLayerKey = options.syncLayerKey ?? null;
    }

    get offset() {
        return this.#offset;
    }

    get duration() {
        return this.#duration;
    }

    update(deltaTime, frameContext = {}) {
        super.update(deltaTime);

        const timelineTime = this.#resolveTimelineTime(deltaTime, frameContext);
        this.#applyTimeline(timelineTime);
        return null;
    }

    #resolveTimelineTime(deltaTime, frameContext) {
        if (!this.#syncLayerKey) {
            this.#elapsedTime += deltaTime;
            return this.#elapsedTime;
        }

        const layerState = frameContext.getAmbienceLayerState?.(this.#syncLayerKey);
        if (!layerState) {
            return null;
        }

        return layerState.playbackTime;
    }

    #applyTimeline(timelineTime) {
        if (timelineTime == null || timelineTime < this.#offset) {
            this.moveTo(this.#originalX, this.#originalY);
            return;
        }

        if (this.#duration <= 0) {
            this.moveTo(this.#destinationX, this.#destinationY);
            return;
        }

        const activeTime = timelineTime - this.#offset;
        const cycle = this.#duration + this.#delay;

        if (cycle <= 0) {
            this.moveTo(this.#destinationX, this.#destinationY);
            return;
        }

        const phase = Math.floor(activeTime / cycle);
        const timeInCycle = activeTime % cycle;
        const movingForward = phase % 2 === 0;

        if (timeInCycle >= this.#duration) {
            if (movingForward) {
                this.moveTo(this.#destinationX, this.#destinationY);
            } else {
                this.moveTo(this.#originalX, this.#originalY);
            }
            return;
        }

        const progress = timeInCycle / this.#duration;

        if (movingForward) {
            this.moveTo(
                linearInterpolation(this.#originalX, this.#destinationX, progress),
                linearInterpolation(this.#originalY, this.#destinationY, progress)
            );
            return;
        }

        this.moveTo(
            linearInterpolation(this.#destinationX, this.#originalX, progress),
            linearInterpolation(this.#destinationY, this.#originalY, progress)
        );
    }
}


