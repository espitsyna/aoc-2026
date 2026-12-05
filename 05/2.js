const fs = require('node:fs');

const buttons = fs.readFileSync('data.txt', 'utf8')
    .split(' ').filter(Boolean)
    .map(button => button.slice(button.indexOf('[') + 1, button.indexOf(']')));

const apply = (current, instruction) => {
    if (instruction.startsWith('*')) {
        return current * +instruction.slice(1);
    }

    if (instruction.startsWith('/')) {
        return Math.floor(current / +instruction.slice(1));
    }

    const regex = /(\d)*->(\d)*/g;
    const matches = regex.exec(instruction);
    if (matches) {
        const a = matches[1];
        const b = matches[2];

        return +`${current}`.replaceAll(a, b);
    }

    if (instruction === 'oct') {
        return +current.toString(8);
    }

    if (instruction === 'bksp') {
        return +`${current}`.slice(0, `${current}`.length - 1);
    }

    return +`${current}${instruction}`;
};

const results = new Set();

const run = () => {
    buttons.forEach(button => {
        results.add(apply(0, button));
    });

    while (true) {
        const before = results.size;
        [...results].forEach(current => {
            buttons.forEach(button => {
                const next = apply(current, button);
                if (next < 10000) {
                    results.add(next);
                }
            });
        });

        const after = results.size;
        if (after === before) {
            return;
        }
    }
};

run();
const sum = Array.from(results).reduce((acc, res) => acc + res, 0);
console.log(sum);

