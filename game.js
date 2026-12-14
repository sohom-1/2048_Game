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
    let rotatedMatrix = matrix;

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

const getFreeSpaces = (board) => {

}

const performMove = (world) => {
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        world.board = performLeftMove(world.board);
    }

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        world.board = performRightMove(world.board);
    }

    if (r.IsKeyPressed(r.KEY_UP)) {
        world.board = performUpMove(world.board);
    }

    if (r.IsKeyPressed(r.KEY_DOWN)) {
        world.board = performDownMove(world.board);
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

module.exports = {
    createBoard,
    performMove,
}
