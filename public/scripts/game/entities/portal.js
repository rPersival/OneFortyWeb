/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE, GameObject} from "./gameObject.js";
import {Trigger, TRIGGERS} from "./trigger.js";

// every portal has a trigger that switches the scene in case player has a key
export class Portal extends GameObject {
    #trigger;

    constructor(posX, posY, radius, { beforeSwitch, afterSwitch } = {}) {
        super(COLLISION_TYPE.TRANSPARENT, posX, posY, radius * 2, radius * 2);
        this.#trigger = new Trigger(posX + 3/4 * radius, posY + radius / 2, this.radius / 2, this.radius / 2, TRIGGERS.SWITCH_SCENE({
            beforeSwitch: beforeSwitch,
            afterSwitch: afterSwitch
        }));
    }

    get radius() {
        return this.width / 2;
    }

    get trigger() {
        return this.#trigger;
    }
}

