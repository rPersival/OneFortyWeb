import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export class Portal extends GameObject {
    constructor(posX, posY, radius) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, radius * 2, radius * 2);
    }

    get radius() {
        return this.width / 2;
    }

    onPlayerTouch(player) {
        if (!player.hasKey) {
            return null;
        }

        return GameEvent.create(GAME_EVENT_TYPE.NEXT_SCENE);
    }
}