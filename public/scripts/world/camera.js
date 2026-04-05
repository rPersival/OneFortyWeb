/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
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

