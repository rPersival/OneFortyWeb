import {Scene} from "../world/scene.js";
import {WorldRenderer} from "../render/worldRenderer.js";
import {Input} from "./input.js";

export class Game {
    #scene;
    #worldRenderer;
    #input;
    #lastFrameTime = 0;
    #frameId = null;

    start() {
        this.#scene = new Scene();
        this.#scene.background.color = "#836193";
        this.#worldRenderer = new WorldRenderer();
        this.#input = new Input();

        this.#input.attach();
        this.#frameId = requestAnimationFrame((time) => this.#onRenderFrame(time));
    }

    stop() {
        if (this.#frameId !== null) {
            cancelAnimationFrame(this.#frameId);
            this.#frameId = null;
        }
        if (this.#input) {
            this.#input.detach();
        }
    }

    #onRenderFrame(time) {
        const deltaSeconds = this.#lastFrameTime === 0 ? 0 : Math.min((time - this.#lastFrameTime) / 1000, 0.05);
        this.#lastFrameTime = time;

        this.#scene.updatePlayer(deltaSeconds, this.#input);
        this.#worldRenderer.draw(this.#scene);
        this.#frameId = requestAnimationFrame((nextTime) => this.#onRenderFrame(nextTime));
    }
}
