const fs = require('node:fs');

const fixed = {
    '1': [47,30],
    '2': [29,59],
    '3': [56,35],
};

const target = '2026';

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

const findDistance = from => {
    const dist = {...map};
    Object.keys(dist).forEach(key => {
        dist[key] = key === from ? 0 : -1;
    });

    const queue = [from];
    while (queue.length) {
        const u = queue.shift();
        [...map[u]].forEach(v => {
            if (dist[v] === -1) {
                dist[v] = dist[u] + 1;
                queue.push(v);
            }
        });
    }

    return dist;
};

const dist = findDistance(target);

const size = Math.sqrt(Object.keys(map).length);
const point = Object.values(fixed)[0];
for (let i = point[0] - size; i < point[0] + size; i++) {
    for (let j = point[1] - size; j < point[1] + size; j++) {
        const pass = Object.keys(fixed).every(point => {
            const pos = fixed[point];
            const distance = Math.abs(i - pos[0]) + Math.abs(j - pos[1]);
            return distance === dist[point];
        });

        if (pass) {
            console.log(`${i},${j}`);
        }
    }
}
