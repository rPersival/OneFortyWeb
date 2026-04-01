import {Camera} from "./camera.js";
import {Background} from "./background.js";
import {GAME_OBJECT_TYPE, GameObject} from "../game/gameObject.js";
import {Player} from "../game/player.js";
import {Obstacle} from "../game/obstacle.js";

export class Scene {
    #camera;
    #objects = [];
    #background;
    #player;

    constructor() {
        this.#background = new Background();

        // todo: temp, refactor later
        this.#player = new Player('black', 850, 390, 30, 30, 300);

        this.#objects.push(this.#player);
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'red', 100, 200, 30, 30));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'blue', 10, 20, 40, 35));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'green', 400, 500, 100, 10));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'purple', 100, 40, 30, 30));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.TRANSPARENT, 'orange', 1000, 500, 30, 30));
        this.#objects.push(new Obstacle(1180, 320, 80, 80));

        this.#camera = new Camera(this.#player);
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
            const velocityX = (moveX / len) * this.#player.speed * deltaTime;
            const velocityY = (moveY / len) * this.#player.speed * deltaTime;

            this.#movePlayerWithCollisions(velocityX, velocityY);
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

    #movePlayerWithCollisions(moveX, moveY) {
        // todo: this is VERY inefficient, refactor later

        if (moveX !== 0) {
            this.#player.moveBy(moveX, 0);

            this.#testIntersection(moveX, 'x');
        }

        if (moveY !== 0) {
            this.#player.moveBy(0, moveY);

            this.#testIntersection(moveY, 'y');
        }
    }

    #testIntersection(move, axis) {
        for (const obj of this.#objects) {
            if (obj === this.#player || obj.gameObjectType !== GAME_OBJECT_TYPE.SOLID) {
                continue;
            }

            if (!this.#player.intersects(obj)) {
                continue;
            }

            if (move > 0) {
                if (axis === 'x') {
                    this.#player.posX = obj.left - this.#player.width;
                } else if (axis === 'y') {
                    this.#player.posY = obj.top - this.#player.height;
                }
            } else {
                if (axis === 'x') {
                    this.#player.posX = obj.right;
                } else if (axis === 'y') {
                    this.#player.posY = obj.bottom;
                }
            }
        }
    }
}
