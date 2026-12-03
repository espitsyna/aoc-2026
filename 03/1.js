const fs = require('node:fs');

const tree = '#';

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean)
    .map(line => line.split(''));

const size = data.length;

const isTree = ([a, b]) => (data[a] ?? [])[b] === tree;

const count = data.reduce((acc, line, i) => {
    return acc + line.reduce((acc, el, j) => {
        if (el !== tree) {
            return acc;
        }

        let count = 0;
        for (let k = 1; Math.max(i, j) + k < size;  k++) {
            if (isTree([i, j + k]) && isTree([i + k, j]) && isTree([i + k, j + k])) {
                count++;
            }
        }

        return acc + count;
    }, 0);
}, 0);

console.log(count);
