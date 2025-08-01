function add(value1, value2) {
    return value1 + value2;
}

function sub(value1, value2) {
    return value1 - value2;
}

function multiply(value1, value2) {
    return value1 * value2;
}

function divide(value1, value2) {
    if (value2 === 0) {
        console.log('Inavlid input: Please provide a non-zero value for the second number.');
    }
    return value1 / value2;
}

// Exporting all arithmethic functions. We cannot export arithmeticFunctions individually as it contains multiple functions.
module.exports = {add, sub, multiply, divide};