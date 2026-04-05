/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
export class GameEvent {
    #type;
    #payload;

    constructor(type, payload = null) {
        this.#type = type;
        this.#payload = payload;
    }

    static create(type, payload) {
        return new GameEvent(type, payload);
    }

    get type() {
        return this.#type;
    }

    get payload() {
        return this.#payload;
    }
}

export const GAME_EVENT_TYPE = {
    PLAYER_JUMP: "player_jump",
    PLAYER_LAND: "player_land",
    PLAYER_MOVE_START: "player_move_start",
    PLAYER_MOVE_STOP: "player_move_stop",
    KEY_PICKUP: "key_pickup",
    FADING_BLOCK: "fading_block",
    PLAYER_DIED: "player_died",
    KEY_HIDE: "key_hide",
    QUEUE_AMBIENCE_SWAP: "queue_ambience_swap",
    NEXT_SCENE: "next_scene",
    SWITCH_SCENE: "switch_scene"
};


