import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class Obstacle extends GameObject {
    constructor(posX, posY, width, height) {
        super(COLLISION_TYPE.SOLID, posX, posY, width, height);
    }

    onPlayerTouch() {
        return GameEvent.create(GAME_EVENT_TYPE.PLAYER_DIED, {obstacle: this});
    }
}
