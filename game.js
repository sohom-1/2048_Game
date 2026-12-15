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
}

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
}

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

const performLeftMove = (matrix) => {
    const leftShifted = shiftLeft(matrix);
    const updatedMatrix = updateRows(leftShifted);
    const finalMatrix = fillWithZero(updatedMatrix);

    return finalMatrix;
};

const performRightMove = (matrix) => {
    const rotatedMatrix = rotateMatrix(matrix, 2);
    const leftShifted = shiftLeft(rotatedMatrix);
    const updatedMatrix = updateRows(leftShifted);
    const finalMatrix = fillWithZero(updatedMatrix);
    const unRotatedMatrix = rotateMatrix(finalMatrix, 2);

    return unRotatedMatrix;
};

const performUpMove = (matrix) => {
    const rotatedMatrix = rotateMatrix(matrix, 3);
    const leftShifted = shiftLeft(rotatedMatrix);
    const updatedMatrix = updateRows(leftShifted);
    const finalMatrix = fillWithZero(updatedMatrix);
    const unRotatedMatrix = rotateMatrix(finalMatrix, 1);

    return unRotatedMatrix;
};

const performDownMove = (matrix) => {
    const rotatedMatrix = rotateMatrix(matrix, 1);
    const leftShifted = shiftLeft(rotatedMatrix);
    const updatedMatrix = updateRows(leftShifted);
    const finalMatrix = fillWithZero(updatedMatrix);
    const unRotatedMatrix = rotateMatrix(finalMatrix, 3);

    return unRotatedMatrix;
};

const hasWonGame = (board) => {
    return board.flat().some((ele) => ele === 2048);
}

const hasEmptySpace = (board) => {
    return board.flat().some((ele) => ele === 0);
};

const hasPossibleMerge = (board) => {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const current = board[row][col];

            if (col + 1 < board[row].length && current === board[row][col + 1]) {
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
    console.log(freeSpaces);

    return freeSpaces;
}

const placeTile = (board) => {
    const spaces = getFreeSpaces(board);

    if (spaces.length === 0) return board;

    const index = r.GetRandomValue(0, spaces.length - 1);
    const [row, col] = spaces[index];
    board[row][col] = 2;

    return board;
};

const performMove = (world) => {
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        world.board = performLeftMove(world.board);
        placeTile(world.board);
    }

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        world.board = performRightMove(world.board);
        placeTile(world.board);
    }

    if (r.IsKeyPressed(r.KEY_UP)) {
        world.board = performUpMove(world.board);
        placeTile(world.board);
    }

    if (r.IsKeyPressed(r.KEY_DOWN)) {
        world.board = performDownMove(world.board);
        placeTile(world.board);
    }

}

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
}

const drawTiles = (board) => {
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const x = 105 + 100 * row;
            const y = 305 + 100 * col;
            const width = 90;
            const height = 90;
            r.DrawRectangleRounded({ x, y, width, height }, 0.26, 16, { r: 186, g: 173, b: 154, a: 255 });
            r.DrawText(`${board[col][row]}`, x + width * 0.3, y + height * 0.3, 30, r.BLACK);
        }
    }
}

const drawBoard = () => {
    r.DrawRectangleRounded(
        { x: 100, y: 300, width: 400, height: 400 },
        0.1,
        16,
        { r: 153, g: 139, b: 126, a: 255 }
    );
}

module.exports = {
    createBoard,
    performMove,
    updateGameState,
    drawBoard,
    drawTiles,
}
