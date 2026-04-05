/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {COLLISION_TYPE} from "../../game/entities/gameObject.js";
import {Player} from "../../game/entities/player.js";

// Resolves axis-aligned collisions one axis at a time and gathers touch-trigger events.
export class CollisionResolver {
    #scene;

    constructor(scene) {
        this.#scene = scene;
    }

    move(moveX, moveY, gameObject) {
        if (!this.#scene) {
            throw new Error("CollisionDriver requires a scene");
        }

        const collisionState = {
            hitSide: false,
            hitBottom: false,
            hitTop: false,
            events: [],
        };
        const touchedObjects = new Set();

        // Resolve horizontal and vertical movement separately to keep wall and floor responses simple.
        if (moveX !== 0) {
            gameObject.moveBy(moveX, 0);

            this.#testIntersection(moveX, 'x', collisionState, gameObject, touchedObjects);
        }

        if (moveY !== 0) {
            gameObject.moveBy(0, moveY);

            this.#testIntersection(moveY, 'y', collisionState, gameObject, touchedObjects);
        }

        return collisionState;
    }

    #testIntersection(move, axis, collisionState, gameObject, touchedObjects) {
        for (const intersectedObject of this.#scene.objects) {
            if (intersectedObject === gameObject) {
                continue;
            }

            if (!gameObject.intersects(intersectedObject)) {
                continue;
            }

            if (gameObject instanceof Player) {
                this.#collectTouchEvent(collisionState, intersectedObject, touchedObjects, gameObject);
            }

            // Transparent objects can still fire events, but they do not block movement.
            if (!this.#isSolid(intersectedObject)) {
                continue;
            }

            if (move > 0) {
                if (axis === 'x') {
                    gameObject.posX = intersectedObject.left - gameObject.width;
                    collisionState.hitSide = true;
                } else if (axis === 'y') {
                    gameObject.posY = intersectedObject.top - gameObject.height;
                    collisionState.hitBottom = true;
                }
            } else {
                if (axis === 'x') {
                    gameObject.posX = intersectedObject.right;
                    collisionState.hitSide = true;
                } else if (axis === 'y') {
                    gameObject.posY = intersectedObject.bottom;
                    collisionState.hitTop = true;
                }
            }
        }
    }

    #isSolid(obj) {
        return obj.collisionType === COLLISION_TYPE.SOLID;
    }

    #collectTouchEvent(collisionState, intersectedObject, touchedObjects, player) {
        if (touchedObjects.has(intersectedObject)) {
            return;
        }

        // Deduplicate touch events when the same object is hit on both axes in a single frame.
        touchedObjects.add(intersectedObject);

        const event = intersectedObject.onPlayerTouch(player);
        if (event) {
            collisionState.events.push(event);
        }
    }
}


