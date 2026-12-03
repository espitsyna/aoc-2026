const fs = require('node:fs');

const tree = '#';

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean)
    .map(line => line.split(''));

const size = data.length;
const collection = new Set();

const save = (a, b, c, d) => {
    const points = [a, b, c, d];
    points.sort(([a1, a2], [b1, b2]) => a1 === b1 ? a2-b2 : a1-b1);
    collection.add(points.join(''));
};

const isTree = ([a, b]) => (data[a] ?? [])[b] === tree;

data.forEach((line, i) => {
    line.forEach((el, j) => {
        if (el !== tree) {
            return;
        }

        for (let a = 0; a + i < size; a++) {
            for (let b = 0; b + j < size; b++) {
                if (a === 0 && b === 0) {
                    continue;
                }
                const corner1 = [i, j];
                const corner2 = [i + a, j + b];
                const corner3 = [i + b, j - a];
                const corner4 = [i + a + b, j + b - a];

                if (isTree(corner2) && isTree(corner3) && isTree(corner4)) {
                    save(corner1, corner2, corner3, corner4);
                }
            }
        }
    });
});

console.log(collection.size);
