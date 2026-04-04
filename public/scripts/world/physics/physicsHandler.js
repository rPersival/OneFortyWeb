export class PhysicsHandler {
    static GRAVITY = 900;
    static JUMP_SPEED = 470;

    #collisionResolver;
    #jumpHeld = false;

    constructor(collisionResolver) {
        this.#collisionResolver = collisionResolver;
    }

    updatePlayer(player, input, deltaTime) {
        let moveX = 0;
        player.jumped = false;

        if (input.isDown("ArrowLeft") || input.isDown("KeyA")) {
            moveX -= 1;
        }
        if (input.isDown("ArrowRight") || input.isDown("KeyD")) {
            moveX += 1;
        }

        player.moving = moveX !== 0;

        const jumpDown = input.isDown("ArrowUp") || input.isDown("KeyW") || input.isDown("Space");
        if (jumpDown && !this.#jumpHeld && player.grounded) {
            player.velocityY = -PhysicsHandler.JUMP_SPEED;
            // player.grounded = false;
            player.jumped = true;
        }
        this.#jumpHeld = jumpDown;

        const dx = moveX * player.speed * deltaTime;
        player.velocityY += PhysicsHandler.GRAVITY * deltaTime;
        const dy = player.velocityY * deltaTime;

        const collisionState = this.#collisionResolver.move(dx, dy, player);
        if (collisionState.hitBottom || collisionState.hitTop) {
            player.velocityY = 0;
        }
        player.collisionState = collisionState;
    }
}
