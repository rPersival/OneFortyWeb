import {CollisionResolver} from "./physics/collisionResolver.js";
import {PhysicsHandler} from "./physics/physicsHandler.js";

export class WorldRuntime {
    #currentScene;
    #collisionResolver;
    #physicsHandler;

    constructor(scene, collisionResolver = new CollisionResolver(scene),
                physicsHandler = new PhysicsHandler(collisionResolver)) {
        this.switchScene(scene, collisionResolver, physicsHandler);
    }

    switchScene(scene, collisionResolver = new CollisionResolver(scene),
                physicsHandler = new PhysicsHandler(collisionResolver)) {
        this.#currentScene = scene;
        this.#collisionResolver = collisionResolver;
        this.#physicsHandler = physicsHandler;
    }

    // todo: should it belong here? maybe move?...
    updatePlayer(deltaTime, input) {
        let player = this.#currentScene.player;

        this.#physicsHandler.updatePlayer(player, input, deltaTime);
        this.#currentScene.camera.moveTo(
            player.posX + player.width / 2,
            player.posY + player.height / 2
        );
    }

    get scene() {
        return this.#currentScene;
    }
}