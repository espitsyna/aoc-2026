const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8');
const map = {};
data.split('\r\n').filter(Boolean).forEach(id => {
    map[id] = (map[id] ?? 0) + 1;
});

const details = Object.entries(map).map(([count, id]) => [count, id]);
details.sort((a, b) => a[1] - b[1]);

console.log(details[0][0] * details[1][0] * details[2][0]);
