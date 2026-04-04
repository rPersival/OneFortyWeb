import { Game } from "./game/game.js";

document.addEventListener("DOMContentLoaded", () => {
    const game = new Game();
    window.game = game;
    game.start();
});
