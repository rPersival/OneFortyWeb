import {MovingObstacle} from "./movingObstacle.js";

export const BEATS = {
    BEAT1: {
        offset: 0.215,
        duration: 0.125,
        delay: 1.588
    },
    BEAT2: {
        offset: 0.535,
        duration: 0.125,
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
