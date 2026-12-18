const r = require("raylib");

const getTileColor = (value) => {
    const TILE_COLORS = {
        0: { r: 186, g: 173, b: 154, a: 255 },
        2: { r: 238, g: 228, b: 218, a: 255 },
        4: { r: 237, g: 224, b: 200, a: 255 },
        8: { r: 242, g: 177, b: 121, a: 255 },
        16: { r: 245, g: 149, b: 99, a: 255 },
        32: { r: 246, g: 124, b: 95, a: 255 },
        64: { r: 246, g: 94, b: 59, a: 255 },
        128: { r: 237, g: 207, b: 114, a: 255 },
        256: { r: 237, g: 204, b: 97, a: 255 },
        512: { r: 237, g: 200, b: 80, a: 255 },
        1024: { r: 237, g: 197, b: 63, a: 255 },
        2048: { r: 237, g: 194, b: 46, a: 255 },
    };

    return TILE_COLORS[value];
};

const drawTiles = (board) => {
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const x = 105 + 100 * row;
            const y = 305 + 100 * col;
            const width = 90;
            const height = 90;
            const color = getTileColor(board[col][row]);
            r.DrawRectangleRounded({ x, y, width, height }, 0.26, 16, color);
            if (board[col][row] !== 0) {
                r.DrawText(
                    `${board[col][row]}`,
                    x + width * 0.3,
                    y + height * 0.3,
                    30,
                    r.BLACK,
                );
            }
        }
    }
};

const drawBoard = () => {
    r.DrawRectangleRounded(
        { x: 100, y: 300, width: 400, height: 400 },
        0.1,
        16,
        { r: 153, g: 139, b: 126, a: 255 },
    );
};

module.exports = {
    drawBoard,
    drawTiles,
}