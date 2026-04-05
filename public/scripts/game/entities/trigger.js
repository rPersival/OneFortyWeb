/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {GAME_EVENT_TYPE, GameEvent} from "../events/gameEvent.js";

export const TRIGGERS = {
    SWITCH_SCENE: ({ beforeSwitch, afterSwitch } = {}) => {
        return (player) => {
            if (!player.key) {
                return { canceled: true };
            }

            if (beforeSwitch) {
                beforeSwitch(player);
            }

            const event = GameEvent.create(
                GAME_EVENT_TYPE.SWITCH_SCENE,
                { level: player.key.targetLevel }
            );

            if (afterSwitch) {
                afterSwitch(player, event);
            }

            return event;
        };
    },
    QUEUE_AMBIENCE_SWAP: ({ layer, trackName, gain } = {}) => {
        return () => {
            if (!layer || !trackName) {
                return { canceled: true };
            }

            return GameEvent.create(
                GAME_EVENT_TYPE.QUEUE_AMBIENCE_SWAP,
                { layer, trackName, gain }
            );
        };
    }
};

// non-solid collision box to fire the events on playerTouch.
export class Trigger extends GameObject {
    #onTrigger;
    #triggered = false;

    constructor(posX, posY, width, height, onTrigger) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, width, height);
        this.#onTrigger = onTrigger;
    }

    // override
    onPlayerTouch(player) {
        let triggerEvent = null;
        if (!this.#triggered) {
            triggerEvent = this.#onTrigger(player);
            if (triggerEvent?.canceled) {
                return null;
            }
        }
        this.#triggered = true;

        return triggerEvent;
    }
}


