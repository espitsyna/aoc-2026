const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean)
    .map(line => line.split(': ', 2).at(-1));

const seed = data[0];
const start = +data[1];
const length = +data[2];

const iterate = (string, i) => {
    const substring = string.slice(i - 1, 2 * i - 1);
    return `${string}${substring.split('').reverse().join('')}`;
};

let string = seed;
let i = 1;
while (string.length < start + length) {
    string = iterate(string, i);
    i++;
}
console.log(i);

console.log(string.slice(start - 1, start + length - 1))
