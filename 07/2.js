const fs = require('node:fs');

const target = 'X';

const data = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean);

const equations = [];
const variables = new Set();

data.forEach(instruction => {
    const [point, location] = instruction.split(' is ', 2);
    variables.add(point);

    if (location.startsWith('at')) {
        const coordinates = location.slice('at '.length).split(',').map(i => +i);
        const equation = { data: { [point]: 1 }, res: coordinates };
        equations.push(equation);
    } else if (location.startsWith('between')) {
        const coordinates = location.slice('between '.length).split(' and ');
        const equation = { data: { [point]: 2 }, res: [0, 0] };
        coordinates.forEach(coordinate => {
            equation.data[coordinate] = -1;
            variables.add(coordinate);
        });
        equations.push(equation);
    } else {
        const [coordinates, from] = location.split(' from ');
        variables.add(from);
        const equation = { data: { [point]: 1, [from]: -1 }, res: coordinates.split(',').map(i => +i) };
        equations.push(equation);
    }
});

const variablesArr = [...variables];
equations.forEach(({ data }, i) => {
    const fixed = '0'.repeat(variablesArr.length).split('').map(n => +n);
    Object.keys(data).forEach(key => {
        fixed[variablesArr.findIndex(el => el === key)] = data[key];
    });
    equations[i].data = fixed;
});

let row = 0;

const findLine = column => {
    for (let line = row; line < equations.length; line++) {
        if (equations[line].data[column] !== 0) {
            return line;
        }
    }

    return -1;
};

const flip = (i, j) => {
    const a = equations[i];
    const b = equations[j];

    equations[j] = a;
    equations[i] = b;
};

for (let column = 0; column < variablesArr.length; column++) {
    const line = findLine(column);
    if (line === -1) {
        continue;
    }

    flip(row, line);

    const step = equations[row].data[column];
    equations[row].res = equations[row].res.map(el => el / step);
    equations[row].data = equations[row].data.map(el => el / step);

    equations.forEach((eq, index) => {
        if (index === row || eq.data[column] === 0) {
            return;
        }

        const step = eq.data[column];
        equations[index].res = equations[index].res.map((el, i) => el - equations[row].res[i] * step);
        equations[index].data = equations[index].data.map((el, i) => el - equations[row].data[i] * step);
    });
    row++;
}


 const index = variablesArr.findIndex(el => el === target);
 const eq = equations.find(({ data }) => data[index] !== 0);
 console.log(eq.res.join(','));
