const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean);


const id = data.reduce((acc, line) => {
    const [operation, condition] = line.split(' = ', 2).at(-1).split(' if ');
    if (condition) {
        const [_, comp, threshold] = condition.split(' ');
        if (comp === '>' && acc <= +threshold) {
            return acc;
        }
        if (comp === '<' && acc >= +threshold) {
            return acc;
        }
    }
    const [a, op, b] = operation.split(' ');
    return (op === '+' ? acc + +b : +a - acc);
}, 2026);

console.log(id);
