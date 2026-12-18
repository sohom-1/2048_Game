const getTransposedMatrix = (matrix) => {
    const newMatrix = [];
    for (let col = 0; col < matrix[0].length; col++) {
        newMatrix.push(matrix.map((row) => row[col]).toReversed());
    }

    return newMatrix;
};

const rotateMatrix = (matrix, time) => {
    let rotatedMatrix = [...matrix];

    for (let i = 0; i < time; i++) {
        rotatedMatrix = getTransposedMatrix(rotatedMatrix);
    }

    return rotatedMatrix;
};

module.exports = {
    rotateMatrix,
}