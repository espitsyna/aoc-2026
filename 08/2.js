const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean)
    .map(line => line.split(': ', 2).at(-1));

const seed = data[0];
const start = 100000000000000 + +data[1];
const length = +data[2];

const findStep = index =>
    Math.floor((-1 + Math.sqrt(1 + 8 * (index - seed.length))) / 2) + 1;

const findElement = index => {
    if (index < seed.length) {
        return seed.at(index);
    }

    const step = findStep(index);
    const blockEnd = seed.length - 1 + (step * (step+1)) / 2;
    const blockStart = blockEnd - step + 1;

    const prev = 2 * step + blockStart - index - 2;
    return findElement(prev);
};

const pass = [...Array(length).keys()].reduce((acc, index) => {
    return acc + findElement(start + index - 1);
}, '');

console.log(pass);
