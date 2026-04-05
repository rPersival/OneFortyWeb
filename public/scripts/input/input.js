/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
export class Input {
    #pressed = new Set();
    #preventDefaultCodes = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Space", "KeyP", "KeyL"]);
    #keyDownListeners = new Set();
    #keyUpListeners = new Set();
    #attached = false;

    attach() {
        if (this.#attached) {
            return;
        }

        window.addEventListener("keydown", this.#onKeyDown);
        window.addEventListener("keyup", this.#onKeyUp);
        window.addEventListener("blur", this.#onBlur);
        this.#attached = true;
    }

    detach() {
        if (!this.#attached) {
            return;
        }

        window.removeEventListener("keydown", this.#onKeyDown);
        window.removeEventListener("keyup", this.#onKeyUp);
        window.removeEventListener("blur", this.#onBlur);
        this.#pressed.clear();
        this.#attached = false;
    }

    #onKeyDown = (event) => {
        if (this.#preventDefaultCodes.has(event.code)) {
            event.preventDefault();
        }

        const firstPress = !this.#pressed.has(event.code);
        this.#pressed.add(event.code);

        if (!firstPress) {
            return;
        }

        for (const listener of this.#keyDownListeners) {
            listener(event);
        }
    };

    #onKeyUp = (event) => {
        if (this.#preventDefaultCodes.has(event.code)) {
            event.preventDefault();
        }

        this.#pressed.delete(event.code);

        for (const listener of this.#keyUpListeners) {
            listener(event);
        }
    };

    #onBlur = () => {
        this.#pressed.clear();
    };

    isDown(code) {
        return this.#pressed.has(code);
    }

    addKeyDownListener(listener) {
        this.#keyDownListeners.add(listener);
    }

    removeKeyDownListener(listener) {
        this.#keyDownListeners.delete(listener);
    }

    addKeyUpListener(listener) {
        this.#keyUpListeners.add(listener);
    }

    removeKeyUpListener(listener) {
        this.#keyUpListeners.delete(listener);
    }
}


