export class GameObject {
    #gameObjectType;
    #color;
    #posX;
    #posY;
    #width;
    #height;

    constructor(gameObjectType, color, posX, posY, width, height) {
        this.#gameObjectType = gameObjectType;
        this.#color = color;
        this.#posX = posX;
        this.#posY = posY;
        this.#width = width;
        this.#height = height;
    }

    set posX(value) {
        this.#posX = value;
    }

    set posY(value) {
        this.#posY = value;
    }

    get gameObjectType() {
        return this.#gameObjectType;
    }

    get color() {
        return this.#color;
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
        return this.left < other.right &&
            this.right > other.left &&
            this.top < other.bottom &&
            this.bottom > other.top;
    }

    moveBy(dx, dy) {
        this.#posX += dx;
        this.#posY += dy;
    }

    moveTo(x, y) {
        this.#posX = x;
        this.#posY = y;
    }
}

// todo: maybe use inheritance instead for all types
//  or make all game object either solid or transparent
export const GAME_OBJECT_TYPE = {
    SOLID: 'solid',
    TRANSPARENT: 'transparent',
    PLAYER: 'player',
    OBSTACLE: 'obstacle'
}
