import {Input} from "./input.js";

// todo: might need later in another form
// todo: remove
export class KeyHandler {
    #keyMap = new Map();
    #input = new Input();

    constructor() {
        this.startListening();
    }

    handleKeyDown(keys, callback) {
        keys.forEach((key) => { this.#keyMap.set(key, callback); });
    }

    startListening() {
        this.#input.attach();
    }

    stopListening() {
        this.#keyMap.clear();
        this.#input.detach();
    }
}
