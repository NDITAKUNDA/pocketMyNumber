import { PoolGame } from "./core/PoolGame.js";

let game;

document.addEventListener("DOMContentLoaded", () => {
  game = new PoolGame();
});

window.game = game;
