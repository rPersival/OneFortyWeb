import {AudioDriver} from "./audioDriver.js";

export class AudioBus {
    static DEFAULT_FADE = 0.02;

    #driver;
    #nextId = 1;

    #busNodes = new Map();
    #loopsById = new Map();
    #loopIdsByKey = new Map();

    constructor(driver = new AudioDriver()) {
        this.#driver = driver;
    }

    async playOneShot(name, options = {}) {
        const destination = await this.#getDestination(options.bus);

        return this.#driver.play(name, {
            gain: options.gain ?? 1,
            playbackRate: options.playbackRate ?? 1,
            fadeSeconds: options.fadeOut ?? AudioBus.DEFAULT_FADE,
            destination: options.destination ?? destination,
            loop: false,
        });
    }

    async playLoop(name, options = {}) {
        const key = options.key ?? name;
        const gain = options.gain ?? 1;
        const playbackRate = options.playbackRate ?? 1;
        const fadeIn = options.fadeIn ?? 0;
        const stopFadeOut = options.fadeOut ?? AudioBus.DEFAULT_FADE;
        const ifExists = options.ifExists ?? "ignore"; // todo: implement later
        const destination = await this.#getDestination(options.bus);

        const existingId = this.#loopIdsByKey.get(key);
        if (existingId != null) {
            if (ifExists === "ignore") {
                return existingId;
            }

            this.stopLoop(key, {fadeOut: stopFadeOut});
        }

        const instance = await this.#driver.play(name, {
            gain: fadeIn > 0 ? 0 : gain,
            playbackRate,
            destination: options.destination ?? destination,
            loop: true,
        });

        if (!instance) {
            return null;
        }

        if (fadeIn > 0) {
            instance.setGain(gain, fadeIn);
        }

        const id = this.#nextId++;
        const record = {
            id,
            key,
            name,
            instance,
            gain,
            playbackRate,
            fadeOut: stopFadeOut,
            startedAt: performance.now(),
        };

        this.#loopsById.set(id, record);
        this.#loopIdsByKey.set(key, id);

        const onEnded = () => {
            const current = this.#loopsById.get(id);
            if (!current) {
                return;
            }

            this.#loopsById.delete(id);
            if (this.#loopIdsByKey.get(key) === id) {
                this.#loopIdsByKey.delete(key);
            }
        };

        instance.source.addEventListener?.("ended", onEnded, {once: true});

        return id;
    }

    stopLoop(loopRef, options = {}) {
        const record = this.#resolveLoop(loopRef);
        if (!record) {
            return false;
        }

        const fadeOut = options.fadeOut ?? record.fadeOut ?? AudioBus.DEFAULT_FADE;

        record.instance.stopWithFade(fadeOut);

        this.#loopsById.delete(record.id);
        if (this.#loopIdsByKey.get(record.key) === record.id) {
            this.#loopIdsByKey.delete(record.key);
        }

        return true;
    }

    stopAllLoops(options = {}) {
        for (const record of this.#loopsById.values()) {
            record.instance.stopWithFade(options.fadeOut ?? record.fadeOut ?? AudioBus.DEFAULT_FADE);
        }

        this.#loopsById.clear();
        this.#loopIdsByKey.clear();
    }

    hasLoop(loopRef) {
        return this.#resolveLoop(loopRef) != null;
    }

    setLoopGain(loopRef, gain, rampSeconds = 0) {
        const record = this.#resolveLoop(loopRef);
        if (!record) {
            return false;
        }

        record.gain = gain;
        record.instance.setGain(gain, rampSeconds);
        return true;
    }

    getLoop(loopRef) {
        return this.#resolveLoop(loopRef) ?? null;
    }

    async ensureBus(name, options = {}) {
        return this.#getDestination(name, options);
    }

    async setBusGain(name, gain, rampSeconds = 0) {
        const busNode = await this.#getDestination(name);
        if (!busNode) {
            return false;
        }

        const audioContext = busNode.context;
        const now = audioContext.currentTime;
        busNode.gain.cancelScheduledValues(now);

        if (rampSeconds > 0) {
            busNode.gain.setValueAtTime(busNode.gain.value, now);
            busNode.gain.linearRampToValueAtTime(gain, now + rampSeconds);
        } else {
            busNode.gain.setValueAtTime(gain, now);
        }

        return true;
    }

    destroy() {
        this.stopAllLoops({fadeOut: 0});

        for (const busNode of this.#busNodes.values()) {
            busNode.disconnect();
        }

        this.#busNodes.clear();
    }

    #resolveLoop(loopRef) {
        if (typeof loopRef === "number") {
            return this.#loopsById.get(loopRef) ?? null;
        }

        if (typeof loopRef === "string") {
            const id = this.#loopIdsByKey.get(loopRef);
            return id != null ? this.#loopsById.get(id) ?? null : null;
        }

        return null;
    }

    async #getDestination(name = "master", options = {}) {
        const key = name ?? "master";
        if (key === "master") {
            return null;
        }

        const existing = this.#busNodes.get(key);
        if (existing) {
            return existing;
        }

        const parentDestination = options.destination ?? await this.#getDestination(options.parentBus ?? "master");
        const busNode = await this.#driver.createGainBus({
            gain: options.gain ?? 1,
            destination: parentDestination ?? undefined,
        });

        if (!busNode) {
            return null;
        }

        this.#busNodes.set(key, busNode);
        return busNode;
    }
}
