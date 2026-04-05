/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {Camera} from "./camera.js";
import {BackgroundFactory} from "./background/backgroundFactory.js";
import {Player} from "../game/entities/player.js";
import {AUDIO_FILES} from "../audio/audioFile.js";

export class Scene {
    #camera;
    #objects = [];
    #background;
    #player;
    #ambience;

    constructor(player = null, objects = [], ambience = [{ key: "ambience-main", trackName: AUDIO_FILES.MENU_AMBIENCE.name, gain: 1 }], background = BackgroundFactory.getDefaultOne()) {
        this.#background = background;

        this.#objects = [...objects];
        this.#player = player ?? new Player(850, 190, 30, 30, 400);

        if (!this.#objects.includes(this.#player)) {
            this.#objects.push(this.#player);
        }

        this.#camera = new Camera(this.#player);
        this.#ambience = ambience;
    }

    get camera() {
        return this.#camera;
    }

    get background() {
        return this.#background;
    }

    get objects() {
        return this.#objects;
    }

    get player() {
        return this.#player;
    }

    get ambience() {
        return this.#ambience;
    }
}


