
const fs = require('fs');

const data = fs.readFileSync('numbers.txt', 'utf8');

const numbers = data.split(',').map(num => parseFloat(num.trim()));


const sum = numbers.reduce((acc, val) => acc + val, 0);


fs.writeFileSync('result.txt', `Sum of numbers: ${sum}`);

console.log("Sum has been written to result.txt");
