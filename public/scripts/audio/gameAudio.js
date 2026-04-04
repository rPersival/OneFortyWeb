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

    #audioBus;
    #musicEnabled = true;
    #currentMusicTrack = "menuAmbience";

    constructor(audioBus = new AudioBus()) {
        this.#audioBus = audioBus;
    }

    initialize() {
        void this.#audioBus.ensureBus(GameAudio.SFX_BUS, {gain: GameAudio.DEFAULT_SFX_GAIN});
        void this.#audioBus.ensureBus(GameAudio.MUSIC_BUS, {gain: 0.45});
        // void this.#syncMusicLoop();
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
        void void this.#audioBus.playOneShot(AUDIO_FILES.PLAYER_STOP_MOVE.name, {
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

    get musicEnabled() {
        return this.#musicEnabled;
    }

    get currentMusicTrack() {
        return this.#currentMusicTrack;
    }

    setMusicEnabled(enabled) {
        this.#musicEnabled = Boolean(enabled);
        void this.#syncMusicLoop();
    }

    toggleMusic() {
        this.setMusicEnabled(!this.#musicEnabled);
        return this.#musicEnabled;
    }

    setMusicTrack(trackName, replace = true) {
        this.#currentMusicTrack = trackName;
        void this.#syncMusicLoop(replace);
    }

    destroy() {
        this.#audioBus.stopLoop(GameAudio.RUN_LOOP_KEY, {fadeOut: 0});
        this.#audioBus.stopLoop(GameAudio.MUSIC_LOOP_KEY, {fadeOut: 0});
        this.#audioBus.destroy();
    }

    async #syncMusicLoop(replace = true) {
        if (!this.#musicEnabled) {
            this.#stopMusicLoop();
            return;
        }

        await this.#audioBus.ensureBus(GameAudio.MUSIC_BUS, {gain: 0.45});
        await this.#audioBus.playLoop(this.#currentMusicTrack, {
            key: GameAudio.MUSIC_LOOP_KEY,
            bus: GameAudio.MUSIC_BUS,
            gain: 1,
            fadeIn: GameAudio.MUSIC_FADE_SECONDS,
            fadeOut: GameAudio.MUSIC_FADE_SECONDS,
            ifExists: replace ? "replace" : "ignore",
        });
    }

    #stopMusicLoop(immediate = false) {
        this.#audioBus.stopLoop(GameAudio.MUSIC_LOOP_KEY, {
            fadeOut: immediate ? 0 : GameAudio.MUSIC_FADE_SECONDS,
        });
    }
}
