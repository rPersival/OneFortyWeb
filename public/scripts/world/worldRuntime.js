/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {CollisionResolver} from "./physics/collisionResolver.js";
import {PhysicsHandler} from "./physics/physicsHandler.js";
import {FrameEventQueue} from "../game/events/frameEventQueue.js";
import {GAME_EVENT_TYPE, GameEvent} from "../game/events/gameEvent.js";
import {FadingBlock} from "../game/entities/fadingBlock.js";

// Runs one scene: physics, object updates, camera tracking, and frame event emission.
export class WorldRuntime {
    #currentScene;
    #collisionResolver;
    #physicsHandler;
    #frameEvents = new FrameEventQueue();
    #frameContextProvider = () => ({});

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

    updatePlayer(deltaTime, input) {
        const player = this.#currentScene.player;

        const wasGrounded = player.grounded;
        const wasMoving = player.moving;

        // Capture previous movement state first so we can derive audio events after simulation.
        this.#calculatePlayerPhysics(player, input, deltaTime);
        this.#pushPlayerSoundEvents(player, wasGrounded, wasMoving);
        this.#updateSceneObjects(deltaTime);
        this.#pushPlayerDeathEvents(player);
        this.#moveCamera(player);
    }

    #calculatePlayerPhysics(player, input, deltaTime) {
        this.#physicsHandler.updatePlayer(player, input, deltaTime);
        // Collision-triggered interactions are collected during movement and replayed after physics.
        for (const event of player.collisionState.events ?? []) {
            this.#frameEvents.push(event);
        }
    }

    #moveCamera(player) {
        this.#currentScene.camera.moveTo(player.posX + player.width / 2, player.posY + player.height / 2);
    }

    #updateSceneObjects(deltaTime) {
        const frameContext = this.#frameContextProvider();

        for (const obj of this.#currentScene.objects) {
            // Non-player objects can animate, move, or enqueue scene/audio events every frame.
            const event = obj.update(deltaTime, frameContext);

            if (event) {
                this.#frameEvents.push(event);
            }
        }
    }

    #pushPlayerSoundEvents(player, wasGrounded, wasMoving) {
        const grounded = player.grounded;
        const moving = player.moving;
        const wasRunningOnGround = wasGrounded && wasMoving;
        const runningOnGround = grounded && moving;

        // These transitions are expressed as events so audio stays decoupled from physics code.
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

    #pushPlayerDeathEvents(player) {
        for (const obj of this.#currentScene.objects) {
            if (!(obj instanceof FadingBlock)) {
                continue;
            }

            // A fading block becomes lethal while it is actively transitioning.
            if (player.intersects(obj)) {
                this.#frameEvents.push(new GameEvent(GAME_EVENT_TYPE.PLAYER_DIED, {block: obj}));
                return;
            }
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

    setFrameContextProvider(provider) {
        this.#frameContextProvider = provider ?? (() => ({}));
    }
}


