// todo: remove
export class RenderScheduler {
    static toRender = [];

    static render() {
        while (this.toRender.length > 0) {
            const callback = this.toRender.shift();
            if (typeof callback === "function") callback();
        }
    }

    static schedule(callback) {
        this.toRender.push(callback);
    }
}