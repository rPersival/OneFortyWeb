import {AudioBus} from "./audioBus.js";
import {AUDIO_FILES} from "./audioFile.js";

export class GameAudio {
    static MUSIC_BUS = "music";
    static SFX_BUS = "sfx";
    static MUSIC_LOOP_KEY = "music-loop";
    static RUN_LOOP_KEY = "player-run";
    static MUSIC_FADE_SECONDS = 0.3;
    static MOVE_FADE_SECONDS = 0.02;
    static DEFAULT_SFX_GAIN = 0.7;
    static DEFAULT_MUSIC_GAIN = 0.45;

    #audioBus;
    #ambienceLayers = new Map();

    constructor(audioBus = new AudioBus()) {
        this.#audioBus = audioBus;
    }

    initialize() {
        void this.#audioBus.ensureBus(GameAudio.SFX_BUS, {gain: GameAudio.DEFAULT_SFX_GAIN});
        void this.#audioBus.ensureBus(GameAudio.MUSIC_BUS, {gain: GameAudio.DEFAULT_MUSIC_GAIN});
    }

    playMoveSound() {
        void this.#audioBus.playLoop(AUDIO_FILES.PLAYER_MOVE.name, {
            key: GameAudio.RUN_LOOP_KEY,
            bus: GameAudio.SFX_BUS,
            gain: 0.1,
            fadeIn: GameAudio.MOVE_FADE_SECONDS,
            fadeOut: GameAudio.MOVE_FADE_SECONDS,
        });
    }

    playLandSound() {
        void this.#audioBus.playOneShot(AUDIO_FILES.PLAYER_LAND.name, {
            bus: GameAudio.SFX_BUS,
            gain: 0.15,
            fadeOut: 0.02,
        });
    }

    playJumpSound() {
        this.stopMoveSound(false);
        void this.#audioBus.playOneShot(AUDIO_FILES.PLAYER_JUMP.name, {
            bus: GameAudio.SFX_BUS,
            gain: 0.2,
            fadeOut: 0.02,
        });
    }

    playStopMoveSound() {
        void this.#audioBus.playOneShot(AUDIO_FILES.PLAYER_STOP_MOVE.name, {
            bus: GameAudio.SFX_BUS,
            gain: 0.12,
            fadeOut: 0.02,
        });
    }

    playKeyPickupSound() {
        void this.#audioBus.playOneShot(AUDIO_FILES.KEY_PICKUP.name, {
            bus: GameAudio.SFX_BUS,
            gain: 0.2,
            fadeOut: 0.05,
        });
    }

    playFadingBlockSound() {
        void this.#audioBus.playOneShot(AUDIO_FILES.FADING_BLOCK.name, {
            bus: GameAudio.SFX_BUS,
            gain: 0.2,
            fadeOut: 0.05,
        });
    }

    playHideSound(keyMoved) {
        if (!keyMoved) {
            void this.#audioBus.playOneShot(AUDIO_FILES.KEY_HIDE1.name, {
                bus: GameAudio.SFX_BUS,
                gain: 0.2,
                fadeOut: 0.05,
            });
        } else {
            void this.#audioBus.playOneShot(AUDIO_FILES.KEY_HIDE2.name, {
                bus: GameAudio.SFX_BUS,
                gain: 0.2,
                fadeOut: 0.05,
            });
        }
    }

    stopMoveSound(grounded = false) {
        this.#audioBus.stopLoop(GameAudio.RUN_LOOP_KEY, {fadeOut: GameAudio.MOVE_FADE_SECONDS});

        if (grounded) {
            this.playStopMoveSound();
        }
    }

    stopPlayerSounds() {
        this.stopMoveSound(false);
        void this.#audioBus.setBusGain(GameAudio.SFX_BUS, 0, 0.03);
    }

    restorePlayerSounds() {
        void this.#audioBus.setBusGain(GameAudio.SFX_BUS, GameAudio.DEFAULT_SFX_GAIN, 0.05);
    }

    setMusicTrack(trackName, replace = true) {
        this.setAmbience([{ key: GameAudio.MUSIC_LOOP_KEY, trackName }], replace);
    }

    setAmbience(ambience, replace = true) {
        void this.#syncAmbienceLayers(this.#normalizeAmbience(ambience), replace);
    }

    queueAmbienceLayerTrack(layerKey, trackName, gain = null) {
        const existing = this.#ambienceLayers.get(layerKey);
        if (!existing) {
            void this.#startAmbienceLayer({
                key: layerKey,
                trackName,
                gain: gain ?? 1,
            });
            return;
        }

        existing.queuedTrackName = trackName;
        existing.queuedGain = gain;
    }

    destroy() {
        this.#audioBus.stopLoop(GameAudio.RUN_LOOP_KEY, {fadeOut: 0});
        this.#stopAllAmbienceLayers(true);
        this.#audioBus.destroy();
    }

    async #syncAmbienceLayers(layers, replace = true) {
        await this.#audioBus.ensureBus(GameAudio.MUSIC_BUS, {gain: GameAudio.DEFAULT_MUSIC_GAIN});

        if (replace) {
            this.#stopAllAmbienceLayers();
        }

        for (const layer of layers) {
            await this.#startAmbienceLayer(layer);
        }
    }

    async #startAmbienceLayer(layer) {
        const record = {
            key: layer.key,
            trackName: layer.trackName,
            gain: layer.gain ?? 1,
            queuedTrackName: null,
            queuedGain: null,
            instance: null,
            stopped: false,
        };

        this.#ambienceLayers.set(record.key, record);
        await this.#playAmbienceCycle(record);
    }

    async #playAmbienceCycle(record) {
        if (record.stopped) {
            return;
        }

        const instance = await this.#audioBus.playOneShot(record.trackName, {
            bus: GameAudio.MUSIC_BUS,
            gain: record.gain,
            fadeOut: 0,
        });

        if (!instance) {
            return;
        }

        if (record.stopped || this.#ambienceLayers.get(record.key) !== record) {
            instance.stop(0);
            return;
        }

        record.instance = instance;

        instance.source.addEventListener?.("ended", () => {
            if (record.stopped || this.#ambienceLayers.get(record.key) !== record) {
                return;
            }

            record.instance = null;

            if (record.queuedTrackName) {
                record.trackName = record.queuedTrackName;
                record.queuedTrackName = null;

                if (record.queuedGain != null) {
                    record.gain = record.queuedGain;
                }

                record.queuedGain = null;
            }

            void this.#playAmbienceCycle(record);
        }, {once: true});
    }

    #stopAllAmbienceLayers(immediate = false) {
        for (const record of this.#ambienceLayers.values()) {
            this.#stopAmbienceLayer(record, immediate);
        }

        this.#ambienceLayers.clear();
    }

    #stopAmbienceLayer(record, immediate = false) {
        record.stopped = true;
        record.queuedTrackName = null;
        record.queuedGain = null;

        if (record.instance) {
            if (immediate) {
                record.instance.stop(0);
            } else {
                record.instance.stopWithFade(GameAudio.MUSIC_FADE_SECONDS);
            }

            record.instance = null;
        }
    }

    #normalizeAmbience(ambience) {
        if (Array.isArray(ambience)) {
            return ambience.map((layer, index) => this.#normalizeAmbienceLayer(layer, index));
        }

        return [this.#normalizeAmbienceLayer(ambience, 0)];
    }

    #normalizeAmbienceLayer(layer, index) {
        if (layer?.trackName) {
            return {
                key: layer.key ?? `${GameAudio.MUSIC_LOOP_KEY}-${index}`,
                trackName: layer.trackName,
                gain: layer.gain ?? 1,
            };
        }

        return {
            key: index === 0 ? GameAudio.MUSIC_LOOP_KEY : `${GameAudio.MUSIC_LOOP_KEY}-${index}`,
            trackName: layer.name,
            gain: 1,
        };
    }
}
