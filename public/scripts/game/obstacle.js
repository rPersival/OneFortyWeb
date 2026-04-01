import {GAME_OBJECT_TYPE, GameObject} from "./gameObject.js";

export class Obstacle extends GameObject {
    constructor(posX, posY, width, height) {
        super(GAME_OBJECT_TYPE.OBSTACLE, 'white', posX, posY, width, height);
    }
}