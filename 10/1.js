const fs = require('node:fs');

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n\r\n').filter(Boolean)
    .map(map => map.split('\r\n').filter(Boolean).map(line => line.split('')));

const ROBOT = '@';
const SHELTER = 'S';
const CRYSTAL = '#';

const findDistance = (robot, shelters, map) => {
    const dist = [];
    for (let i = 0; i < map.length; i++) {
        dist.push(new Array(map[0].length).fill(-1));
    }

    const [a, b] = robot;

    dist[a][b] = 0;
    const queue = [[a, b]];

    while (queue.length) {
        const [i, j] = queue.shift();
        const neighbours = [[i-1, j], [i, j-1], [i, j+1], [i+1, j]];
        neighbours.forEach(([u, v]) => {
            const neighbour = (dist[u] ?? [])[v];
            if (neighbour === -1 && map[u][v] !== CRYSTAL) {
                dist[u][v] = dist[i][j] + 1;
                queue.push([u, v]);
            }
        });
    }

    return shelters.map(([i, j]) => dist[i][j]);
};

const res = data.reduce((acc, map) => {
    const robots = [];
    const shelters = [];

    map.forEach((line, i) => {
        line.forEach((el, j) => {
            if (el === ROBOT) {
                robots.push([i, j]);
            }

            if (el === SHELTER) {
                shelters.push([i, j]);
            }
        });
    });

    const paths = robots.map(robot => findDistance(robot, shelters, map));

    const iterate = (n, taken) => {
        if (n >= robots.length) {
            return 0;
        }

        const results = shelters.map((_, i) => {
            if (taken.has(i)) {
                return Number.MAX_SAFE_INTEGER;
            }

            const path = paths[n][i];
            if (path === -1) {
                return Number.MAX_SAFE_INTEGER;
            }

            return path + iterate(n+1, new Set([...taken, i]));
        });

        return Math.min(...results);
    };

    return acc * iterate(0, new Set());
}, 1);

console.log(res);
