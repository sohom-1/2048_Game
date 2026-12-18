const hasWonGame = (board) => {
    const target = 2048;
    return board.flat().some((ele) => ele === target);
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


module.exports = {
    isGameOver,
    hasWonGame,
}