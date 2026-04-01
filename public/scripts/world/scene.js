import {Camera} from "./camera.js";
import {Background} from "./background.js";
import {GAME_OBJECT_TYPE, GameObject} from "../game/gameObject.js";
import {Player} from "../game/player.js";

export class Scene {
    #camera;
    #objects = [];
    #background;
    #player;

    constructor() {
        this.#background = new Background();

        // todo: temp
        // this.#objects.push({ color: 'red', posX: 100, posY: 200, width: 30, height: 30 })
        // this.#objects.push({ color: 'blue', posX: 10, posY: 20, width: 40, height: 35 })
        // this.#objects.push({ color: 'green', posX: 400, posY: 500, width: 100, height: 10 })
        // this.#objects.push({ color: 'purple', posX: 100, posY: 40, width: 30, height: 30 })
        this.#player = new Player(GAME_OBJECT_TYPE.PLAYER, 'black', 500, 500, 30, 30);

        this.#objects.push(this.#player);
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'red', 100, 200, 30, 30));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'blue', 10, 20, 40, 35));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'green', 400, 500, 100, 10));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'purple', 100, 40, 30, 30));

        this.#camera = new Camera(this.#player, 0);
    }

    updatePlayer(deltaTime, input) {
        let moveX = 0;
        let moveY = 0;

        if (input.isDown("ArrowUp") || input.isDown("KeyW")) {
            moveY -= 1;
        }
        if (input.isDown("ArrowDown") || input.isDown("KeyS")) {
            moveY += 1;
        }
        if (input.isDown("ArrowLeft") || input.isDown("KeyA")) {
            moveX -= 1;
        }
        if (input.isDown("ArrowRight") || input.isDown("KeyD")) {
            moveX += 1;
        }

        if (moveX || moveY) {
            const len = Math.hypot(moveX, moveY);
            const speed = 180;
            this.#player.moveBy((moveX / len) * speed * deltaTime, (moveY / len) * speed * deltaTime);
        }

        this.#camera.moveTo(
            this.#player.posX + this.#player.width / 2,
            this.#player.posY + this.#player.height / 2
        );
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
