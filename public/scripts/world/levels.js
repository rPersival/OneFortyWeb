/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
export const LEVELS = {
    TEST_LEVEL: "test_level",
    HOME_LEVEL: "home_level",
    LEVEL_ONE: "level_one",
    LEVEL_TWO: "level_two",
    LEVEL_THREE: "level_three",
    LEVEL_FOUR: "level_four",
}

// Static registry for progression state so scenes and triggers can share the same unlock model.
export class Levels {
    static #currentLevel;
    static #level_order = Object.values(LEVELS);
    static #unlocked = new Set();

    static getCurrent() {
        return this.#currentLevel;
    }

    static switch(level) {
        this.#currentLevel = level;
    }

    static switchToNextLevel() {
        const index = this.#level_order.indexOf(this.#currentLevel);
        if (index === -1) {
            throw new Error("Invalid Level")
        }

        // Wrap around so debug cycling can continue past the final defined level.
        this.#currentLevel = this.#level_order[(index + 1) % this.#level_order.length];
        return this.#currentLevel;
    }

    static unlock(level) {
        this.#unlocked.add(level);
    }

    static isUnlocked(level) {
        return this.#unlocked.has(level);
    }
}

