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
buttons.forEach(a => {
    buttons.forEach(b => {
        buttons.forEach(c => {
            const res = apply(apply(apply(0, a), b), c);
            results.add(res);
        });
    });
});

const sum = Array.from(results).reduce((acc, res) => acc + res, 0);
console.log(sum);
