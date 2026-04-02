import {WorldRenderer} from "../render/worldRenderer.js";
import {Input} from "../input/input.js";
import {SceneFactory} from "../world/sceneFactory.js";
import {BackgroundFactory} from "../world/background/backgroundFactory.js";
import {WorldRuntime} from "../world/worldRuntime.js";

export class Game {
    #worldRuntime;
    #worldRenderer;
    #input;
    #lastFrameTime = 0;
    #frameId = null;

    start() {
        this.#lastFrameTime = 0;
        this.#worldRuntime = new WorldRuntime(SceneFactory.createTestScene(BackgroundFactory.getLevelTwo()));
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
        this.#lastFrameTime = 0;
        if (this.#input) {
            this.#input.detach();
        }

        this.#worldRenderer.destroy();
    }

    #onRenderFrame(time) {
        const deltaSeconds = this.#lastFrameTime === 0 ? 0 : Math.min((time - this.#lastFrameTime) / 1000, 0.05);
        this.#lastFrameTime = time;

        this.#worldRuntime.updatePlayer(deltaSeconds, this.#input);
        this.#worldRenderer.draw(this.#worldRuntime.scene);
        this.#frameId = requestAnimationFrame((nextTime) => this.#onRenderFrame(nextTime));
    }
}
