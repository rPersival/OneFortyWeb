/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {Input} from "./input.js";

export class KeyHandler {
    #bindings = new Map();
    #input;
    #attached = false;

    constructor(input = new Input()) {
        this.#input = input;
    }

    bind(keys, callback) {
        for (const key of keys) {
            this.#bindings.set(key, callback);
        }
    }

    unbind(keys) {
        for (const key of keys) {
            this.#bindings.delete(key);
        }
    }

    attach() {
        if (this.#attached) {
            return;
        }

        this.#input.addKeyDownListener(this.#onKeyDown);
        this.#attached = true;
    }

    detach() {
        if (!this.#attached) {
            return;
        }

        this.#input.removeKeyDownListener(this.#onKeyDown);
        this.#attached = false;
    }

    clear() {
        this.#bindings.clear();
    }

    #onKeyDown = (event) => {
        this.#bindings.get(event.code)?.(event);
    }
}


