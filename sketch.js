const r = require("raylib");
const game = require("./game");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const board = game.createBoard();
    const isGameOver = false;
    const hasWon = false;

    console.table(board)

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 800, "2048");
    r.SetTargetFPS(60);

    return { board, isGameOver, hasWon };
}

function update(world) {
    if (world.isGameOver || world.hasWon) return;

    game.performMove(world);
    game.updateGameState(world);
}


function draw(world) {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground({ r: 250, g: 248, b: 241, a: 255 });

    game.drawBoard();
    game.drawTiles(board);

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
