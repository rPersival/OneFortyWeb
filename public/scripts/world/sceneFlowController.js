/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {LEVELS, Levels} from "./levels.js";
import {SceneFactory} from "./sceneFactory.js";

export class SceneFlowController {
    #worldRuntime;
    #audio;

    constructor(worldRuntime, audio) {
        this.#worldRuntime = worldRuntime;
        this.#audio = audio;
    }

    static initializeLevels() {
        Levels.switch(LEVELS.HOME_LEVEL);
        Levels.unlock(LEVELS.HOME_LEVEL);
        Levels.unlock(LEVELS.LEVEL_ONE);
    }

    static createScene(level = Levels.getCurrent()) {
        return SceneFactory.create(level);
    }

    reset(level = Levels.getCurrent()) {
        Levels.switch(level);
        this.#apply(level);
    }

    advance() {
        Levels.switchToNextLevel();
        this.#apply(Levels.getCurrent());
    }

    #apply(level) {
        this.#audio.stopPlayerSounds();
        this.#worldRuntime.switchScene(SceneFlowController.createScene(level));
        this.#audio.setAmbience(this.#worldRuntime.ambience);
        this.#audio.restorePlayerSounds();
    }
}



