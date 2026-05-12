function analyzeArray(arr) {
    const total = arr.reduce((accumulator, current) => accumulator + current, 0);

    return {
        average: total / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length,
    };
}

module.exports = analyzeArray;
