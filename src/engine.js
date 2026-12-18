const r = require("raylib");
const b = require("./board");
const game = require("./game");
const UI = require("./gameUI");


function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const board = b.createBoard();
    const score = 0;
    const moves = 0;
    const isGameOver = false;
    const hasWon = false;
    const WIDTH = 600;
    const HEIGHT = 800;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "2048");
    r.SetTargetFPS(60);

    return { window: { WIDTH, HEIGHT }, board, score, moves, isGameOver, hasWon };
}

function update(world) {
    if ((world.isGameOver || world.hasWon) && r.IsKeyPressed(r.KEY_R)) {
        game.reset(world);
    }
    if (world.isGameOver || world.hasWon) return;

    game.updateBoard(world);
    game.updateGameState(world);
}


function draw(world) {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground({ r: 250, g: 248, b: 241, a: 255 });

    r.DrawText("2 0 4 8", 190, 50, 60, r.BROWN);

    if (world.isGameOver) { // state - WIN, LOSE, PLAYING
        r.DrawText("Game Over!", 185, 110, 40, r.RED);
    }

    if (world.hasWon) {
        r.DrawText("You Won!", 205, 110, 40, r.GREEN);
    }

    UI.drawBoard();
    UI.drawTiles(board);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
