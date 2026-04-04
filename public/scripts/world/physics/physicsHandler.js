export class PhysicsHandler {
    static GRAVITY = 900;
    // static GRAVITY = 0;
    static JUMP_SPEED = 470;
    static NO_CLIP = false;

    #collisionResolver;
    #jumpHeld = false;

    constructor(collisionResolver) {
        this.#collisionResolver = collisionResolver;
    }

    updatePlayer(player, input, deltaTime) {
        let moveX = 0;
        let moveY = 0;
        player.jumped = false;

        if (input.isDown("ArrowLeft") || input.isDown("KeyA")) {
            moveX -= 1;
        }
        if (input.isDown("ArrowRight") || input.isDown("KeyD")) {
            moveX += 1;
        }

        if (PhysicsHandler.NO_CLIP) {
            if (input.isDown("ArrowUp") || input.isDown("KeyW")) {
                moveY -= 1;
            }
            if (input.isDown("ArrowDown") || input.isDown("KeyS")) {
                moveY += 1;
            }
        }

        player.moving = moveX !== 0;

        let dy;
        if (!PhysicsHandler.NO_CLIP) {
            const jumpDown = input.isDown("ArrowUp") || input.isDown("KeyW") || input.isDown("Space");
            if (jumpDown && !this.#jumpHeld && player.grounded) {
                player.velocityY = -PhysicsHandler.JUMP_SPEED;
                // player.grounded = false;
                player.jumped = true;
            }
            this.#jumpHeld = jumpDown;

            player.velocityY += PhysicsHandler.GRAVITY * deltaTime;
            dy = player.velocityY * deltaTime;
        } else {
            moveX *= 10;
            moveY *= 10;
            dy = moveY * player.speed * deltaTime;
        }

        const dx = moveX * player.speed * deltaTime;

        const collisionState = this.#collisionResolver.move(dx, dy, player);
        if (collisionState.hitBottom || collisionState.hitTop) {
            player.velocityY = 0;
        }
        player.collisionState = collisionState;
    }
}
