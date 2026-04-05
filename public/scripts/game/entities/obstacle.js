/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

// kills the player
export class Obstacle extends GameObject {
    constructor(posX, posY, width, height) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
    }

    onPlayerTouch() {
        return GameEvent.create(GAME_EVENT_TYPE.PLAYER_DIED, {obstacle: this});
    }
}


