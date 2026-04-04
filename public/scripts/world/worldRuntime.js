import {CollisionResolver} from "./physics/collisionResolver.js";
import {PhysicsHandler} from "./physics/physicsHandler.js";
import {FrameEventQueue} from "../game/events/frameEventQueue.js";
import {GAME_EVENT_TYPE, GAME_EVENT_TYPE as GAME_EVENT, GameEvent} from "../game/events/gameEvent.js";

export class WorldRuntime {
    #currentScene;
    #collisionResolver;
    #physicsHandler;
    #frameEvents = new FrameEventQueue();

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
        const player = this.#currentScene.player;

        const wasGrounded = player.grounded;
        const wasMoving = player.moving;

        this.#calculatePlayerPhysics(player, input, deltaTime);
        this.#pushSoundEvents(player, wasGrounded, wasMoving);
        this.#moveCamera(player);
    }

    #calculatePlayerPhysics(player, input, deltaTime) {
        this.#physicsHandler.updatePlayer(player, input, deltaTime);
    }

    #moveCamera(player) {
        this.#currentScene.camera.moveTo(player.posX + player.width / 2, player.posY + player.height / 2);
    }

    #pushSoundEvents(player, wasGrounded, wasMoving) {
        const grounded = player.grounded;
        const moving = player.moving;
        const wasRunningOnGround = wasGrounded && wasMoving;
        const runningOnGround = grounded && moving;

        if (player.jumped) {
            this.#frameEvents.push(new GameEvent(GAME_EVENT_TYPE.PLAYER_JUMP));
        }

        if (!wasGrounded && grounded) {
            this.#frameEvents.push(new GameEvent(GAME_EVENT_TYPE.PLAYER_LAND));
        }

        if (!wasRunningOnGround && runningOnGround) {
            this.#frameEvents.push(new GameEvent(GAME_EVENT_TYPE.PLAYER_MOVE_START));
        }

        if (wasRunningOnGround && !runningOnGround) {
            this.#frameEvents.push(new GameEvent(GAME_EVENT_TYPE.PLAYER_MOVE_STOP, { grounded }));
        }
    }

    get scene() {
        return this.#currentScene;
    }

    get ambience() {
        return this.#currentScene.ambience;
    }

    drainFrameEvents() {
        return this.#frameEvents.drain();
    }
}