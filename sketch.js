const r = require("raylib");
const game = require("./game");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const board = game.createBoard();

    console.table(board)

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 800, "2048");
    r.SetTargetFPS(60);

    return { board };
}

function update(world) {
    game.performMove(world);
}


function draw(world) {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground({ r: 250, g: 248, b: 241, a: 255 });
    r.DrawRectangleRounded(
        { x: 100, y: 300, width: 400, height: 400 },
        0.1,
        16,
        { r: 153, g: 139, b: 126, a: 255 },
    );

    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const x = 105 + 100 * row;
            const y = 305 + 100 * col;
            const width = 90;
            const height = 90;
            r.DrawRectangleRounded({ x, y, width, height }, 0.26, 16, { r: 186, g: 173, b: 154, a: 255 });
            r.DrawText(`${board[col][row]}`, x, y, 30, r.BROWN)
        }
    }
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
