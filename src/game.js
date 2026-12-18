const r = require("raylib");
const board = require("./board");
const { isGameOver, hasWonGame } = require("./rules");

const updateBoard = (world) => {
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        world.board = board.performMove(world, 0);
    }

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        world.board = board.performMove(world, 2);
    }

    if (r.IsKeyPressed(r.KEY_UP)) {
        world.board = board.performMove(world, 3);
    }

    if (r.IsKeyPressed(r.KEY_DOWN)) {
        world.board = board.performMove(world, 1);
    }
};

const updateGameState = (world) => {
    world.isGameOver = isGameOver(world.board);
    world.hasWon = hasWonGame(world.board);
};


const reset = (world) => {
    world.board = board.createBoard();
    world.isGameOver = false;
    world.hasWon = false;
};

module.exports = {
    updateBoard,
    updateGameState,
    reset,
};
