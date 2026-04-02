import {Camera} from "./camera.js";
import {BackgroundFactory} from "./background/backgroundFactory.js";
import {Player} from "../game/player.js";

export class Scene {
    #camera;
    #objects = [];
    #background;
    #player;

    constructor(player = null, objects = [], background = BackgroundFactory.getDefaultOne()) {
        this.#background = background;

        this.#objects = [...objects];
        this.#player = player ?? new Player(850, 190, 30, 30, 400);

        if (!this.#objects.includes(this.#player)) {
            this.#objects.push(this.#player);
        }

        this.#camera = new Camera(this.#player);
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
}
