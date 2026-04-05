/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import { Game } from "./game/game.js";

document.addEventListener("DOMContentLoaded", () => {
    const game = new Game();
    window.game = game;
    game.start();
});


