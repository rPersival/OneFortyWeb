export class Camera {
    // constructor(x = 0, y = 0) {
    //     this.x = x;
    //     this.y = y;
    // }

    constructor(player) {
        this.x = player.posX + player.width / 2;
        this.y = player.posY + player.height / 2;
    }

    moveBy(dx, dy) {
        this.x += dx;
        this.y += dy;
    }

    moveTo(x, y) {
        this.x = x;
        this.y = y;
    }
}