/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
export class Canvas {
    #element;
    #context;
    #logicalWidth;
    #logicalHeight;
    #devicePixelRatio;
    #onResize;

    constructor(color = "#000000", onResize = () => this.resize()) {
        this.#element = document.createElement("canvas");
        this.#context = this.#element.getContext("2d");
        this.#logicalWidth = 0;
        this.#logicalHeight = 0;
        this.#devicePixelRatio = window.devicePixelRatio || 1;
        this.#element.style.cssText =
            "position:fixed; inset:0; width:100%; height:100%; background:" + color + "; display:block;";

        this.#onResize = onResize;
    }

    mount(parent = document.body) {
        if (!this.#element.isConnected) {
            parent.insertBefore(this.#element, parent.firstChild);
        }
        this.resize();
        window.addEventListener("resize", this.#onResize);
    }

    unmount() {
        window.removeEventListener("resize", this.#onResize);
        if (this.#element.isConnected) {
            this.#element.remove();
        }
    }

    resize() {
        const rect = this.#element.getBoundingClientRect();
        this.#devicePixelRatio = window.devicePixelRatio || 1;
        this.#logicalWidth = rect.width || window.innerWidth;
        this.#logicalHeight = rect.height || window.innerHeight;
        this.#element.width = Math.round(this.#logicalWidth * this.#devicePixelRatio);
        this.#element.height = Math.round(this.#logicalHeight * this.#devicePixelRatio);
        this.#context.setTransform(this.#devicePixelRatio, 0, 0, this.#devicePixelRatio, 0, 0);
    }

    clear() {
        this.#context.save();
        this.#context.setTransform(1, 0, 0, 1, 0, 0);
        this.#context.clearRect(0, 0, this.#element.width, this.#element.height);
        this.#context.restore();
    }

    drawBackground(color = "#000000") {
        this.#context.save();
        this.#context.setTransform(this.#devicePixelRatio, 0, 0, this.#devicePixelRatio, 0, 0);
        this.#context.fillStyle = color;
        this.#context.fillRect(0, 0, this.#logicalWidth, this.#logicalHeight);
        this.#context.restore();
    }

    draw(callback) {
        this.#context.save();
        try {
            callback(this.#context);
        } finally {
            this.#context.restore();
        }
    }

    getPointerPosition(event) {
        const rect = this.#element.getBoundingClientRect();

        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        };
    }

    get element() {
        return this.#element;
    }

    get context() {
        return this.#context;
    }

    get width() {
        return this.#logicalWidth;
    }

    get height() {
        return this.#logicalHeight;
    }

    get dpr() {
        return this.#devicePixelRatio;
    }
}


