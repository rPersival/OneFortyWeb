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

// Owns the browser-facing game lifecycle: boot, frame loop, and teardown.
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
        // Reset static level state before constructing a fresh runtime.
        SceneFlowController.initializeLevels();

        // calls factory to create a scene.
        // scene is responsible for object, camera and player placements
        const startingScene = SceneFlowController.createScene();

        // world runtime handles physics, collisions and movement
        this.#worldRuntime = new WorldRuntime(startingScene);

        // high-level renderer. it uses CanvasDrawer to draw simple shapes and CanvasDrawer uses the low-level Canvas
        // class which is basically a wrapper of canvas
        this.#worldRenderer = new WorldRenderer();

        // handles pressed keys
        this.#input = new Input();

        // basically handles listeners to the keys
        this.#keyHandler = new KeyHandler(this.#input);

        // high-level audio class. Uses AudioBus which is a higher-level API of a lower-level AudioDriver
        this.#audio = new GameAudio();

        // sceneFlow's task is to connect a level and a scene
        this.#sceneFlow = new SceneFlowController(this.#worldRuntime, this.#audio);

        // handles game events
        this.#eventHandler = new GameEventHandler(this.#audio, this.#sceneFlow);
        // passing extra context to be able to play layered audio
        this.#worldRuntime.setFrameContextProvider(() => ({
            getAmbienceLayerState: (layerKey) => this.#audio.getAmbienceLayerState(layerKey),
        }));

        this.#audio.initialize();
        this.#audio.setAmbience(this.#worldRuntime.ambience);
        this.#bindControls();

        this.#input.attach();
        this.#keyHandler.attach();
    }

    // Game.start() basically is the entry point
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
        // Debug shortcut to cycle between scenes without reaching the portal.
        this.#keyHandler.bind(["KeyP"], () => {
            this.#sceneFlow.advance();
        });

        // No-clip for testing purposes. Speed-ups the player, disables gravity, allows vertical movement
        // despite the name it does no actually enable noclip. I have not implemented that yet :(
        this.#keyHandler.bind(["KeyL"], () => {
            PhysicsHandler.NO_CLIP = !PhysicsHandler.NO_CLIP;
            PhysicsHandler.GRAVITY = PhysicsHandler.NO_CLIP ? 0 : PhysicsHandler.DEFAULT_GRAVITY;
        });
    }

    // It's called every frame and one of the most important methods here.
    // I use deltaSeconds to correctly  compute logic even at slower frame rates
    #onRenderFrame(time) {
        const deltaSeconds = this.#lastFrameTime === 0 ? 0 : Math.min((time - this.#lastFrameTime) / 1000, 0.05);
        this.#lastFrameTime = time;

        this.#worldRuntime.updatePlayer(deltaSeconds, this.#input);
        this.#eventHandler.handle(this.#worldRuntime.drainFrameEvents());
        this.#worldRenderer.draw(this.#worldRuntime.scene);
        this.#frameId = requestAnimationFrame((nextTime) => this.#onRenderFrame(nextTime));
    }
}
