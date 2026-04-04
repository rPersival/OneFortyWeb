import {COLLISION_TYPE} from "../../game/entities/gameObject.js";
import {Player} from "../../game/entities/player.js";

// todo: it depends on the scene which might hurt the architecture in the future
//  consider doing something with this. it uses only objects from the scene for now
export class CollisionResolver {
    #scene;

    constructor(scene) {
        this.#scene = scene;
    }

    move(moveX, moveY, gameObject) {
        if (!this.#scene) {
            throw new Error("CollisionDriver requires a scene");
        }

        // todo: this is VERY inefficient, refactor later
        const collisionState = {
            hitSide: false,
            hitBottom: false,
            hitTop: false,
            events: [],
        };
        const touchedObjects = new Set();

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

        touchedObjects.add(intersectedObject);

        const event = intersectedObject.onPlayerTouch(player);
        if (event) {
            collisionState.events.push(event);
        }
    }
}
