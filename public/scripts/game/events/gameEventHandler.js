/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {GAME_EVENT_TYPE} from "./gameEvent.js";


// Central dispatcher for high-level gameplay events produced during a frame.
export class GameEventHandler {
    #audio;
    #sceneFlow;

    constructor(audio, sceneFlow) {
        this.#audio = audio;
        this.#sceneFlow = sceneFlow;
    }

    handle(events) {
        // Death short-circuits the frame so the scene resets before any trailing effects play.
        if (events.some((event) => event.type === GAME_EVENT_TYPE.PLAYER_DIED)) {
            this.#sceneFlow.reset();
            return;
        }

        for (const event of events) {
            this.#handleSingle(event);
        }
    }

    #handleSingle(event) {
        // Most events map to audio cues; a small subset mutates scene progression.
        switch (event.type) {
            case GAME_EVENT_TYPE.PLAYER_JUMP:
                this.#audio.playJumpSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_LAND:
                this.#audio.playLandSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_MOVE_START:
                this.#audio.playMoveSound();
                break;
            case GAME_EVENT_TYPE.PLAYER_MOVE_STOP:
                this.#audio.stopMoveSound(event.payload.grounded);
                break;
            case GAME_EVENT_TYPE.KEY_PICKUP:
                this.#audio.playKeyPickupSound();
                break;
            case GAME_EVENT_TYPE.FADING_BLOCK:
                this.#audio.playFadingBlockSound();
                break;
            case GAME_EVENT_TYPE.KEY_HIDE:
                this.#audio.playHideSound(event.payload.keyMoved);
                break;
            case GAME_EVENT_TYPE.QUEUE_AMBIENCE_SWAP:
                this.#audio.queueAmbienceLayerTrack(
                    event.payload.layer,
                    event.payload.trackName,
                    event.payload.gain
                );
                break;
            case GAME_EVENT_TYPE.SWITCH_SCENE:
                this.#sceneFlow.reset(event.payload.level);
                break;
        }
    }
}


