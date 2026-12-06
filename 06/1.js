const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean);

const map = {};

const add = (from, to) => {
    if (!map[from]) {
        map[from] = new Set();
    }
    map[from].add(to);
};

data.forEach(line => {
    const parts = line.split('-');
    const from = parts[0];
    const to = parts[1].split(',');

    to.forEach(to => {
        add(from, to);
        add(to, from);
    });
});

while (Object.keys(map).length !== 1) {
    const borders = Object.keys(map).filter(point => map[point].size < 4);
    borders.forEach(point => {
        delete map[point];
        Object.values(map).forEach(to => to.delete(point));
    });
}

console.log(Object.keys(map)[0]);

