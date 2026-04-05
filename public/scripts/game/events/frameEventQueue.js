/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */

export class FrameEventQueue {
    #events = [];

    push(event) {
        this.#events.push(event);
    }

    drain() {
        const events = this.#events;
        this.#events = [];
        return events;
    }
}

