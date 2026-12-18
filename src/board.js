const { rotateMatrix } = require("./math");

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

const addInRows = (matrix) => {
    return shiftLeft(matrix.map(addTiles));
};

const fillZero = (matrix) => {
    return matrix.map((ele) => {
        const len = ele.length;
        for (let i = len; i < 4; i++) {
            ele.push(0);
        }

        return ele;
    });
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

const placeTile = (board) => {
    const spaces = getFreeSpaces(board);

    if (spaces.length === 0) return { board, flag: false };

    const index = Math.floor(Math.random() * spaces.length);
    const [row, col] = spaces[index];
    board[row][col] = 2;
    return { board, flag: true };
};

const performMove = (world, n) => {
    const reverseRotation = (4 - n) % 4;
    const { board, flag } = placeTile(
        rotateMatrix(
            fillZero(addInRows(shiftLeft(rotateMatrix(world.board, n)))),
            reverseRotation,
        ),
    );
    if (flag) world.moves++;
    return board;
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

module.exports = {
    createBoard,
    performMove,
    placeTile,
};
