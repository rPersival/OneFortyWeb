/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {AudioInstance} from "./audioInstance.js";
import {AUDIO_FILES} from "./audioFile.js";

export class AudioDriver {
    #context;
    #buffers = new Map();
    #loadingPromise;

    async #ensureReady() {
        if (!this.#loadingPromise) {
            this.#loadingPromise = this.#loadBuffers();
        }

        await this.#loadingPromise;

        if (this.#context?.state === "suspended") {
            await this.#context.resume().catch(() => {});
        }
    }

    async #loadBuffers() {
        const AudioContextClass = window.AudioContext;
        if (!AudioContextClass) {
            return;
        }

        this.#context = new AudioContextClass();

        await Promise.all(
            Object.values(AUDIO_FILES).map(async ({name, path}) => {
                const response = await fetch(path);
                const data = await response.arrayBuffer();
                const buffer = await this.#context.decodeAudioData(data);
                this.#buffers.set(name, buffer);
            }),
        );
    }

    async play(name, options = {}) {
        await this.#ensureReady();

        const buffer = this.#buffers.get(name);
        if (!this.#context || !buffer) {
            return null;
        }

        const source = this.#context.createBufferSource();
        const gainNode = this.#context.createGain();
        const now = this.#context.currentTime;

        const gain = options.gain ?? 1;
        const playbackRate = options.playbackRate ?? 1;
        const loop = options.loop ?? false;

        source.buffer = buffer;
        source.loop = loop;
        source.playbackRate.value = playbackRate;
        gainNode.gain.setValueAtTime(gain, now);

        source.connect(gainNode);
        gainNode.connect(options.destination ?? this.#context.destination);

        source.start(now);

        if (!loop) {
            const duration = buffer.duration / playbackRate;

            if (options.fadeSeconds != null && options.fadeSeconds > 0) {
                const fadeStart = now + Math.max(0, duration - options.fadeSeconds);
                const fadeEnd = fadeStart + options.fadeSeconds;

                gainNode.gain.setValueAtTime(gain, now);
                gainNode.gain.setValueAtTime(gain, fadeStart);
                gainNode.gain.linearRampToValueAtTime(0, fadeEnd);
                source.stop(fadeEnd);
            } else {
                source.stop(now + duration);
            }
        }

        return new AudioInstance(this.#context, source, gainNode, {
            startedAt: now,
            durationSeconds: buffer.duration / playbackRate,
        });
    }

    async createGainBus(options = {}) {
        await this.#ensureReady();

        if (!this.#context) {
            return null;
        }

        const gainNode = this.#context.createGain();
        const now = this.#context.currentTime;

        gainNode.gain.setValueAtTime(options.gain ?? 1, now);
        gainNode.connect(options.destination ?? this.#context.destination);

        return gainNode;
    }
}


