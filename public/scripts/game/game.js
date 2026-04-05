/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {WorldRenderer} from "../render/worldRenderer.js";
import {Input} from "../input/input.js";
import {KeyHandler} from "../input/keyHandler.js";
import {WorldRuntime} from "../world/worldRuntime.js";
import {GameAudio} from "../audio/gameAudio.js";
import {PhysicsHandler} from "../world/physics/physicsHandler.js";
import {GameEventHandler} from "./events/gameEventHandler.js";
import {SceneFlowController} from "../world/sceneFlowController.js";

export class Game {
    #worldRuntime;
    #worldRenderer;
    #input;
    #keyHandler;
    #audio;
    #sceneFlow;
    #eventHandler;

    #lastFrameTime = 0;
    #frameId = null;

    initialize() {
        this.#lastFrameTime = 0;
        SceneFlowController.initializeLevels();

        const startingScene = SceneFlowController.createScene();
        this.#worldRuntime = new WorldRuntime(startingScene);
        this.#worldRenderer = new WorldRenderer();
        this.#input = new Input();
        this.#keyHandler = new KeyHandler(this.#input);
        this.#audio = new GameAudio();
        this.#sceneFlow = new SceneFlowController(this.#worldRuntime, this.#audio);
        this.#eventHandler = new GameEventHandler(this.#audio, this.#sceneFlow);
        this.#worldRuntime.setFrameContextProvider(() => ({
            getAmbienceLayerState: (layerKey) => this.#audio.getAmbienceLayerState(layerKey),
        }));

        this.#audio.initialize();
        this.#audio.setAmbience(this.#worldRuntime.ambience);
        this.#bindControls();

        this.#input.attach();
        this.#keyHandler.attach();
    }

    start() {
        this.initialize();
        this.#frameId = requestAnimationFrame((time) => this.#onRenderFrame(time));
    }

    stop() {
        if (this.#frameId !== null) {
            cancelAnimationFrame(this.#frameId);
            this.#frameId = null;
        }
        this.#lastFrameTime = 0;

        this.#keyHandler?.detach();
        this.#keyHandler?.clear();
        this.#input?.detach();
        this.#audio?.destroy();
        this.#worldRenderer?.destroy();
    }

    #bindControls() {
        this.#keyHandler.bind(["KeyP"], () => {
            this.#sceneFlow.advance();
        });

        this.#keyHandler.bind(["KeyL"], () => {
            PhysicsHandler.NO_CLIP = !PhysicsHandler.NO_CLIP;
            PhysicsHandler.GRAVITY = PhysicsHandler.NO_CLIP ? 0 : PhysicsHandler.DEFAULT_GRAVITY;
        });
    }

    #onRenderFrame(time) {
        const deltaSeconds = this.#lastFrameTime === 0 ? 0 : Math.min((time - this.#lastFrameTime) / 1000, 0.05);
        this.#lastFrameTime = time;

        this.#worldRuntime.updatePlayer(deltaSeconds, this.#input);
        this.#eventHandler.handle(this.#worldRuntime.drainFrameEvents());
        this.#worldRenderer.draw(this.#worldRuntime.scene);
        this.#frameId = requestAnimationFrame((nextTime) => this.#onRenderFrame(nextTime));
    }
}


