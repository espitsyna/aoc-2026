const fs = require('node:fs');

const TYPE_UNKNOWN = '.';
const TYPE_OBSTACLE = '#';

const TYPE_VERTICAL = '|';
const TYPE_HORIZONTAL = '-';

const TYPE_CORNER_F = 'F';
const TYPE_CORNER_7 = '7';
const TYPE_CORNER_L = 'L';
const TYPE_CORNER_J = 'J';

const TOP = 0;
const BOTTOM = 1;
const LEFT = 2;
const RIGHT = 3;

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean)
    .map(line => line.split(''));

const height = data.length;
const width = data[0].length;

const countUnknown = () => data.reduce((acc, line) => acc + line.filter(el => el === TYPE_UNKNOWN).length, 0);
const print = () => {
    data.forEach(line => console.log(line.join('')));
};

const getTop = (i, j) => (data[i-1] ?? [])[j] ?? TYPE_OBSTACLE;
const getBottom = (i, j) => (data[i+1] ?? [])[j] ?? TYPE_OBSTACLE;
const getLeft = (i, j) => data[i][j-1] ?? TYPE_OBSTACLE;
const getRight = (i, j) => data[i][j+1] ?? TYPE_OBSTACLE;

const getNeighbours = (i, j) => ({
    [TOP]: getTop(i, j),
    [BOTTOM]: getBottom(i, j),
    [LEFT]: getLeft(i, j),
    [RIGHT]: getRight(i, j)
});

const connectors = {
    [TYPE_VERTICAL]: [TOP, BOTTOM],
    [TYPE_HORIZONTAL]: [LEFT, RIGHT],
    [TYPE_CORNER_F]: [BOTTOM, RIGHT],
    [TYPE_CORNER_7]: [BOTTOM, LEFT],
    [TYPE_CORNER_L]: [TOP, RIGHT],
    [TYPE_CORNER_J]: [TOP, LEFT],
};

const candidates = {
    [TOP]: [TYPE_VERTICAL, TYPE_CORNER_F, TYPE_CORNER_7],
    [BOTTOM]: [TYPE_VERTICAL, TYPE_CORNER_L, TYPE_CORNER_J],
    [LEFT]: [TYPE_HORIZONTAL, TYPE_CORNER_F, TYPE_CORNER_L],
    [RIGHT]: [TYPE_HORIZONTAL, TYPE_CORNER_7, TYPE_CORNER_J],
};

const findElement = neighbours => {
    const fixed = Object.keys(connectors).find(element => {
        return connectors[element].every(n => candidates[n].includes(neighbours[n]));
    });

    if (fixed) {
        return fixed;
    }

    const assumptions = Object.keys(connectors).filter(element => {
        return connectors[element].every(n => [...candidates[n], TYPE_UNKNOWN].includes(neighbours[n]));
    });

    if (assumptions.length === 1) {
        return assumptions[0];
    }
};

while (true) {
    const before = countUnknown();

    for (let i = 0; i < height; i ++) {
        for ( let j = 0; j < width; j++ ) {
            if (data[i][j] !== TYPE_UNKNOWN) {
                continue;
            }

            const neighbours = getNeighbours(i, j);
            const el = findElement(neighbours);

            if (el) {
                data[i][j] = el;
            }
        }
    }

    const after = countUnknown();
    if (before === after) {
        break;
    }
}

const base = {
    [TYPE_VERTICAL]: 2,
    [TYPE_HORIZONTAL]: 3,
    [TYPE_CORNER_F]: 5,
    [TYPE_CORNER_7]: 7,
    [TYPE_CORNER_L]: 11,
    [TYPE_CORNER_J]: 13,
};

const count = data.reduce((acc, line, i) => {
    return acc + line.reduce((acc, el, j) => {
        const factor = 1 + i + 1000 * j;
        return acc + factor * (base[el] ?? 0);
    }, 0);
}, 0);

console.log(count);
