import {COLLISION_TYPE, GameObject} from "./gameObject.js";

export class Obstacle extends GameObject {
    constructor(posX, posY, width, height) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
    }
}