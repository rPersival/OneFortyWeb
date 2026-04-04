export class Input {
    #pressed = new Set();
    #movementCodes = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Space", "KeyP", "KeyL"]);

    attach() {
        window.addEventListener("keydown", this.#onKeyDown);
        window.addEventListener("keyup", this.#onKeyUp);
    }

    detach() {
        window.removeEventListener("keydown", this.#onKeyDown);
        window.removeEventListener("keyup", this.#onKeyUp);
    }

    #onKeyDown = (event) => {
        if (this.#movementCodes.has(event.code)) {
            event.preventDefault();
        }
        this.#pressed.add(event.code);
    };

    #onKeyUp = (event) => {
        if (this.#movementCodes.has(event.code)) {
            event.preventDefault();
        }
        this.#pressed.delete(event.code);
    };

    isDown(code) {
        return this.#pressed.has(code);
    }
}
