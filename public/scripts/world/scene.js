import {Camera} from "./camera.js";
import {Background} from "./background.js";
import {GAME_OBJECT_TYPE, GameObject} from "../game/gameObject.js";
import {Player} from "../game/player.js";
import {Obstacle} from "../game/obstacle.js";

export class Scene {
    static GRAVITY = 1400;
    static JUMP_SPEED = 620;

    #camera;
    #objects = [];
    #background;
    #player;
    #jumpHeld = false;

    constructor() {
        this.#background = new Background();

        // todo: temp, refactor later
        this.#player = new Player('white', 850, 390, 30, 30, 300);

        this.#objects.push(this.#player);

        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, '#0c6b3e', 0, 300, 10000, 3000));

        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, '#0c6b3e', 580, 200, 101, 101));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, '#0c6b3e', 480, 100, 101, 201));
        this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, '#0c6b3e', 380, 200, 101, 101));

        this.#objects.push(new Obstacle(1180, 300, 240, 80));
        // this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'red', 100, 200, 30, 30));
        // this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'blue', 10, 20, 40, 35));
        // this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'green', 400, 500, 100, 10));
        // this.#objects.push(new GameObject(GAME_OBJECT_TYPE.SOLID, 'purple', 100, 40, 30, 30));
        // this.#objects.push(new GameObject(GAME_OBJECT_TYPE.TRANSPARENT, 'orange', 1000, 500, 30, 30));

        this.#camera = new Camera(this.#player);
    }

    updatePlayer(deltaTime, input) {
        let moveX = 0;
        if (input.isDown("ArrowLeft") || input.isDown("KeyA")) {
            moveX -= 1;
        }
        if (input.isDown("ArrowRight") || input.isDown("KeyD")) {
            moveX += 1;
        }
        this.#player.moving = moveX !== 0;

        const jumpDown = input.isDown("ArrowUp") || input.isDown("KeyW") || input.isDown("Space");
        if (jumpDown && !this.#jumpHeld && this.#player.grounded) {
            this.#player.velocityY = -Scene.JUMP_SPEED;
            this.#player.grounded = false;
        }
        this.#jumpHeld = jumpDown;

        const velocityX = moveX * this.#player.speed * deltaTime;
        this.#player.velocityY += Scene.GRAVITY * deltaTime;
        const velocityY = this.#player.velocityY * deltaTime;

        const collisionState = this.#movePlayerWithCollisions(velocityX, velocityY);
        if (collisionState.hitBottom || collisionState.hitTop) {
            this.#player.velocityY = 0;
        }
        this.#player.collisionState = collisionState;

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
        const collisionState = {
            hitSide: false,
            hitBottom: false,
            hitTop: false,
        };

        if (moveX !== 0) {
            this.#player.moveBy(moveX, 0);

            this.#testIntersection(moveX, 'x', collisionState);
        }

        if (moveY !== 0) {
            this.#player.moveBy(0, moveY);

            this.#testIntersection(moveY, 'y', collisionState);
        }

        return collisionState;
    }

    #testIntersection(move, axis, collisionState) {
        for (const obj of this.#objects) {
            if (obj === this.#player || !this.#isSolid(obj)) {
                continue;
            }

            if (!this.#player.intersects(obj)) {
                continue;
            }

            if (move > 0) {
                if (axis === 'x') {
                    this.#player.posX = obj.left - this.#player.width;
                    collisionState.hitSide = true;
                } else if (axis === 'y') {
                    this.#player.posY = obj.top - this.#player.height;
                    collisionState.hitBottom = true;
                }
            } else {
                if (axis === 'x') {
                    this.#player.posX = obj.right;
                    collisionState.hitSide = true;
                } else if (axis === 'y') {
                    this.#player.posY = obj.bottom;
                    collisionState.hitTop = true;
                }
            }
        }
    }

    #isSolid(obj) {
        return obj.gameObjectType === GAME_OBJECT_TYPE.SOLID || obj.gameObjectType === GAME_OBJECT_TYPE.OBSTACLE;
    }
}
