const r = require("raylib");

const getTransposedMatrix = (matrix) => {
    const newMatrix = [];

    for (let row = 0; row < matrix[0].length; row++) {
        const inner = [];

        for (let col = 0; col < matrix.length; col++) {
            inner.unshift(matrix[col][row]);
        }
        newMatrix.push(inner);
    }

    return newMatrix;
};

const rotateMatrix = (matrix, time = 0) => {
    let rotatedMatrix = [...matrix];

    for (let i = 0; i < time; i++) {
        rotatedMatrix = getTransposedMatrix(rotatedMatrix);
    }

    return rotatedMatrix;
};

const addTiles = (row) => {
    return row.map((ele, idx, arr) => {
        if (ele === arr[idx + 1]) {
            arr[idx + 1] = 0;
            return ele * 2;
        }

        return ele;
    });
};

const shiftLeft = (matrix) => {
    return matrix.map((ele) => {
        return ele.filter((e) => {
            return e !== 0;
        }, []);
    });
};

const updateRows = (matrix) => {
    return shiftLeft(matrix.map(addTiles));
};

const fillWithZero = (matrix) => {
    return matrix.map((ele) => {
        const len = ele.length;
        for (let i = len; i < 4; i++) {
            ele.push(0);
        }

        return ele;
    });
};

const placeTile = (board) => {
    const spaces = getFreeSpaces(board);

    if (spaces.length === 0) return { board, flag: false };

    const index = r.GetRandomValue(0, spaces.length - 1);
    const [row, col] = spaces[index];
    board[row][col] = 2;
    return { board, flag: true };
};

const performMove = (world, n) => {
    const { board, flag } = placeTile(
        rotateMatrix(
            fillWithZero(updateRows(shiftLeft(rotateMatrix(world.board, n)))),
            (4 - n) % 4,
        ),
    );
    if (flag) world.moves++;
    return board;
}

const hasWonGame = (board) => {
    return board.flat().some((ele) => ele === 2048);
};

const hasEmptySpace = (board) => {
    return board.flat().some((ele) => ele === 0);
};

const hasPossibleMerge = (board) => {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const current = board[row][col];

            if (
                col + 1 < board[row].length &&
                current === board[row][col + 1]
            ) {
                return true;
            }

            if (row + 1 < board.length && current === board[row + 1][col]) {
                return true;
            }
        }
    }

    return false;
};

const isGameOver = (board) => {
    return !hasEmptySpace(board) && !hasPossibleMerge(board);
};

const getFreeSpaces = (board) => {
    const freeSpaces = [];

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === 0) {
                freeSpaces.push([row, col]);
            }
        }
    }

    return freeSpaces;
};

const updateBoard = (world) => {
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        world.board = performMove(world, 0);
    }

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        world.board = performMove(world, 2);
    }

    if (r.IsKeyPressed(r.KEY_UP)) {
        world.board = performMove(world, 3);
    }

    if (r.IsKeyPressed(r.KEY_DOWN)) {
        world.board = performMove(world, 1);
    }
};

const createBoard = () => {
    const board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
    ];

    const row1 = Math.floor(Math.random() * 2);
    const row2 = Math.floor((1 + Math.random()) * 2);
    const col1 = Math.floor(Math.random() * 2) + 1;
    const col2 = Math.floor(Math.random() * 2) + 1;

    board[row1][col1] = 2;
    board[row2][col2] = 2;

    return board;
};

const updateGameState = (world) => {
    world.isGameOver = isGameOver(world.board);
    world.hasWon = hasWonGame(world.board);
};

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

const reset = (world) => {
    world.board = createBoard();
    world.isGameOver = false;
    world.hasWon = false;
};

module.exports = {
    createBoard,
    updateBoard,
    updateGameState,
    drawBoard,
    drawTiles,
    reset,
};
