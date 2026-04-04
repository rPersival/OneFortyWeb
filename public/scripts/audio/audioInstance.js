export class AudioInstance {
    #context;
    #source;
    #gainNode;
    #gainValue;
    #stopped = false;

    constructor(context, source, gainNode) {
        this.#context = context;
        this.#source = source;
        this.#gainNode = gainNode;
        this.#gainValue = gainNode.gain.value;
    }

    stop(delay = 0) {
        if (this.#stopped) {
            return;
        }

        this.#stopped = true;

        try {
            this.#source.stop(this.#context.currentTime + delay);
        } catch {}
    }

    stopWithFade(fadeSeconds = 0) {
        if (this.#stopped) {
            return;
        }

        const now = this.#context.currentTime;
        this.#holdGain(now);

        if (fadeSeconds > 0) {
            this.#gainNode.gain.linearRampToValueAtTime(0, now + fadeSeconds);
            this.#gainValue = 0;
            this.stop(fadeSeconds);
        } else {
            this.#gainNode.gain.setValueAtTime(0, now);
            this.#gainValue = 0;
            this.stop(0);
        }
    }

    setGain(value, rampSeconds = 0) {
        const now = this.#context.currentTime;
        this.#holdGain(now);

        if (rampSeconds > 0) {
            this.#gainNode.gain.linearRampToValueAtTime(value, now + rampSeconds);
        } else {
            this.#gainNode.gain.setValueAtTime(value, now);
        }

        this.#gainValue = value;
    }

    get source() {
        return this.#source;
    }

    get gainNode() {
        return this.#gainNode;
    }

    #holdGain(now) {
        const gainParam = this.#gainNode.gain;

        if (typeof gainParam.cancelAndHoldAtTime === "function") {
            gainParam.cancelAndHoldAtTime(now);
            this.#gainValue = gainParam.value;
            return;
        }

        gainParam.cancelScheduledValues(now);
        gainParam.setValueAtTime(this.#gainValue, now);
    }
}
