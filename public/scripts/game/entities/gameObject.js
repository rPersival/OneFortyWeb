/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */

// basically an entity
export class GameObject {
    #collisionType;
    #posX;
    #posY;
    #width;
    #height;
    #smoothMove = null;

    constructor(collisionType, posX, posY, width, height) {
        this.#collisionType = collisionType;
        this.#posX = posX;
        this.#posY = posY;
        this.#width = width;
        this.#height = height;
    }

    set posX(value) {
        this.stopSmoothMove();
        this.#posX = value;
    }

    set posY(value) {
        this.stopSmoothMove();
        this.#posY = value;
    }

    get collisionType() {
        return this.#collisionType;
    }

    get posX() {
        return this.#posX;
    }

    get posY() {
        return this.#posY;
    }

    get width() {
        return this.#width;
    }

    get height() {
        return this.#height;
    }

    get left() {
        return this.#posX;
    }

    get right() {
        return this.#posX + this.#width;
    }

    get top() {
        return this.#posY;
    }

    get bottom() {
        return this.#posY + this.#height;
    }

    intersects(other) {
        // Every entity uses the same AABB overlap test for collision and trigger checks.
        return this.left < other.right &&
            this.right > other.left &&
            this.top < other.bottom &&
            this.bottom > other.top;
    }

    moveBy(dx, dy) {
        this.moveTo(this.#posX + dx, this.#posY + dy);
    }

    moveTo(x, y) {
        this.stopSmoothMove();
        this.#posX = x;
        this.#posY = y;
    }

    moveSmoothlyBy(dx, dy, duration = 0.3) {
        this.moveSmoothlyTo(this.#posX + dx, this.#posY + dy, duration);
    }

    moveSmoothlyTo(x, y, duration = 0.3) {
        if (duration <= 0) {
            this.moveTo(x, y);
            return;
        }

        // Store an interpolation job so derived classes can opt into animation without custom timers.
        this.#smoothMove = {
            startX: this.#posX,
            startY: this.#posY,
            targetX: x,
            targetY: y,
            duration,
            elapsed: 0
        };
    }

    stopSmoothMove() {
        this.#smoothMove = null;
    }

    #updateSmoothMove(deltaTime) {
        if (this.#smoothMove === null) {
            return;
        }

        this.#smoothMove.elapsed += deltaTime;
        const linearProgress = Math.min(this.#smoothMove.elapsed / this.#smoothMove.duration, 1);
        // Smoothstep easing makes environmental motion feel less mechanical than plain linear movement.
        const easedProgress = linearProgress * linearProgress * (3 - 2 * linearProgress);

        this.#posX = this.#smoothMove.startX + (this.#smoothMove.targetX - this.#smoothMove.startX) * easedProgress;
        this.#posY = this.#smoothMove.startY + (this.#smoothMove.targetY - this.#smoothMove.startY) * easedProgress;

        if (linearProgress === 1) {
            this.#posX = this.#smoothMove.targetX;
            this.#posY = this.#smoothMove.targetY;
            this.#smoothMove = null;
        }
    }

    onPlayerTouch() {
        return null;
    }

    update(deltaTime) {
        // Base update only advances queued movement; subclasses layer gameplay behavior on top.
        this.#updateSmoothMove(deltaTime);
    }
}

export const COLLISION_TYPE = {
    SOLID: 'solid',
    TRANSPARENT: 'transparent',
}


