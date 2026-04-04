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