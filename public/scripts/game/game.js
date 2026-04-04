import {WorldRenderer} from "../render/worldRenderer.js";
import {Input} from "../input/input.js";
import {SceneFactory} from "../world/sceneFactory.js";
import {BackgroundFactory} from "../world/background/backgroundFactory.js";
import {WorldRuntime} from "../world/worldRuntime.js";
import {GameAudio} from "../audio/gameAudio.js";
import {GAME_EVENT_TYPE} from "./events/gameEvent.js";

export class Game {
    #worldRuntime;
    #worldRenderer;
    #input;
    #audio;
    #lastFrameTime = 0;
    #frameId = null;
    #pHandled = false;

    #scenes = [];
    #currentScene = 0;

    initialize() {
        this.#lastFrameTime = 0;
        this.initScenes();

        this.#worldRuntime = new WorldRuntime(this.getCurrentScene());
        this.#worldRenderer = new WorldRenderer();
        this.#input = new Input();
        this.#audio = new GameAudio();
        this.#audio.setMusicTrack(this.#worldRuntime.ambience.name);
        this.#audio.initialize();

        this.#input.attach();
    }

    initScenes() {
        this.#scenes.push(SceneFactory.createHomeScene(BackgroundFactory.getDefaultOne()));
        this.#scenes.push(SceneFactory.createTestScene(BackgroundFactory.getDefaultTwo()));
        this.#scenes.push(SceneFactory.createTestScene(BackgroundFactory.getLevelOne()));
        this.#scenes.push(SceneFactory.createTestScene(BackgroundFactory.getLevelTwo()));
    }

    getCurrentScene() {
        return this.#scenes[this.#currentScene];
    }

    getNextScene() {
        this.#currentScene++;
        if (this.#currentScene === this.#scenes.length) {
            this.#currentScene = 0;
        }

        return this.getCurrentScene();
    }

    start() {
        this.initialize();
        this.#frameId = requestAnimationFrame((time) => this.#onRenderFrame(time));
    }

    setMusicEnabled(enabled) {
        this.#audio?.setMusicEnabled(enabled);
    }

    toggleMusic() {
        return this.#audio?.toggleMusic();
    }

    setMusicTrack(trackName) {
        this.#audio?.setMusicTrack(trackName);
    }

    getMusicTracks() {
        return this.#audio?.getMusicTracks() ?? [];
    }

    stop() {
        if (this.#frameId !== null) {
            cancelAnimationFrame(this.#frameId);
            this.#frameId = null;
        }
        this.#lastFrameTime = 0;

        this.#input?.detach();
        this.#audio?.destroy();
        this.#worldRenderer?.destroy();
    }

    #handleSceneSwitching() {
        if (this.#input.isDown("KeyP")) {
            if (!this.#pHandled) {
                this.#worldRuntime.switchScene(this.getNextScene());
                this.#audio.setMusicTrack(this.#worldRuntime.ambience.name);
                this.#pHandled = true;
            }
        } else {
            this.#pHandled = false;
        }
    }

    #handleFrameEvents() {
        for (const event of this.#worldRuntime.drainFrameEvents()) {
            this.#handleGameEvent(event);
        }
    }

    #handleGameEvent(event) {
        switch (event.type) {
            case GAME_EVENT_TYPE.PLAYER_JUMP:
                this.#audio.playJumpSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_LAND:
                this.#audio.playLandSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_MOVE_START:
                this.#audio.playMoveSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_MOVE_STOP:
                this.#audio.stopMoveSound(event.payload.grounded);
                break;
            case GAME_EVENT_TYPE.KEY_PICKUP:
                this.#audio.playKeyPickupSound();
                break;
            case GAME_EVENT_TYPE.FADING_BLOCK:
                this.#audio.playFadingBlockSound();
                break;
        }
    }

    #onRenderFrame(time) {
        const deltaSeconds = this.#lastFrameTime === 0 ? 0 : Math.min((time - this.#lastFrameTime) / 1000, 0.05);
        this.#lastFrameTime = time;

        this.#handleSceneSwitching();
        this.#worldRuntime.updatePlayer(deltaSeconds, this.#input);
        this.#handleFrameEvents();
        // this.#audio.syncToPlayer(this.#worldRuntime.scene.player);
        this.#worldRenderer.draw(this.#worldRuntime.scene);
        this.#frameId = requestAnimationFrame((nextTime) => this.#onRenderFrame(nextTime));
    }
}
