const fs = require('node:fs');

const TYPE_EXACT = 0;
const TYPE_BETWEEN = 1;
const TYPE_FROM = 2;

const target = 'SHOVEL';

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean);

const map = {};

data.forEach(instruction => {
    const [point, location] = instruction.split(' is ', 2);
    if (location.startsWith('at')) {
        const coordinates = location.slice('at '.length).split(',').map(i => +i);
        map[point] = { type: TYPE_EXACT, coordinates};
    } else if (location.startsWith('between')) {
        const coordinates = location.slice('between '.length).split(' and ');
        map[point] = { type: TYPE_BETWEEN, coordinates };
    } else {
        const [coordinates, from] = location.split(' from ');
        map[point] = {
            type: TYPE_FROM,
            coordinates: coordinates.split(',').map(i => +i),
            from,
        };
    }
});

const findLocation = point => {
    const location = map[point];

    switch (location.type) {
        case TYPE_FROM:
            const from = findLocation(location.from);
            map[point] = {
                type: TYPE_EXACT,
                coordinates: [from[0] + location.coordinates[0], from[1] + location.coordinates[1]],
            };
            break;
        case TYPE_BETWEEN:
            const a = findLocation(location.coordinates[0]);
            const b = findLocation(location.coordinates[1]);
            map[point] = {
                type: TYPE_EXACT,
                coordinates: [Math.min(a[0], b[0]) + Math.abs(a[0] - b[0]) / 2, Math.min(a[1], b[1]) + Math.abs(a[1] - b[1]) / 2],
            };
            break;
    }

    return map[point].coordinates;
};

console.log(findLocation(target).join(','));
