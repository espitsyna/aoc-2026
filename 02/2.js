const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8');
const instructions = data.split('').filter(w => !!w.trim('\r\n'));

const pattern = 'roygbv'.split('');
const getIndex = waypoint => pattern.findIndex(a => a === waypoint);

const map = Object.fromEntries(pattern.map(k => [k, 0]));
instructions.forEach(i => {
    map[i] = map[i] + 1;
});

const findNext = current => {
    let i = getIndex(current);
    while (!map[pattern[i]]) {
        i--;
        if (i < 0) {
            i = pattern.length - 1;
        }
    }

    return i;
};

let current = 0;
let count = 0;

while (Object.values(map).some(Boolean)) {
    const target = findNext(pattern[current]);
    const distance = target - current;

    count += ((map[pattern[target]] - 1) * pattern.length) + (distance <= 0 ? distance + pattern.length : distance);
    current = target;
    map[pattern[target]] = 0;
}

console.log(count);
