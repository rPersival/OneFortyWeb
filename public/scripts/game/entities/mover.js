/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {MovingObstacle} from "./movingObstacle.js";

export const BEATS = {
    BEAT1: {
        offset: 0.215,
        duration: 0.1,
        delay: 1.588
    },
    BEAT2: {
        offset: 0.535,
        duration: 0.1,
        delay: 1.588
    }
}

export class Mover {

    static create(posX, posY, width, height, destinationX, destinationY, beat) {
        return new MovingObstacle(posX, posY, width, height, destinationX, destinationY, beat.offset, beat.duration, beat.delay, {
            syncLayerKey: "ambience-mover"
        })
    }
}


