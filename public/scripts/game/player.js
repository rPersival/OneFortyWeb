import {GameObject} from "./gameObject.js";

export class Player extends GameObject {

    constructor(gameObjectType, color, posX, posY, width, height) {
        super(gameObjectType, color, posX, posY, width, height);
    }
}