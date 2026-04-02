export class PhysicsHandler {
    static GRAVITY = 1400;
    static JUMP_SPEED = 620;

    #collisionDriver;
    #jumpHeld = false;

    constructor(collisionDriver) {
        this.#collisionDriver = collisionDriver;
    }

    updatePlayer(player, input, deltaTime) {
        let moveX = 0;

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
            player.grounded = false;
        }
        this.#jumpHeld = jumpDown;

        const velocityX = moveX * player.speed * deltaTime;
        player.velocityY += PhysicsHandler.GRAVITY * deltaTime;
        const velocityY = player.velocityY * deltaTime;

        const collisionState = this.#collisionDriver.move(velocityX, velocityY, player);
        if (collisionState.hitBottom || collisionState.hitTop) {
            player.velocityY = 0;
        }
        player.collisionState = collisionState;
    }
}
