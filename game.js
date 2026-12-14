function getTransposedMatrix(matrix) {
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

    console.log(row1, row2, col1, col2);

    console.table(board);

    board[row1][col1] = 2;
    board[row2][col2] = 2;

    console.table(board);
    return board;
};

