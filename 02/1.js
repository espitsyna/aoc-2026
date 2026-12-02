const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8');
const instructions = data.split('').filter(w => !!w.trim('\r\n'));

const pattern = 'roygbv'.split('');
const getIndex = waypoint => pattern.findIndex(a => a === waypoint);

let current = 0
const count = instructions.reduce((acc, waypoint) => {
    const target = getIndex(waypoint);
    const distance = target - current;

    current = target;
    return acc + (distance <= 0 ? distance + pattern.length : distance);
}, 0);

console.log(count);

