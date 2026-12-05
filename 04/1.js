const fs = require('node:fs');

const barcodes = fs.readFileSync('data.txt', 'utf8')
    .split('\r\n').filter(Boolean).map(line => line.split(''));

const test = (barcode, length) => {
    for (let i = 0; i < length; i++) {
        const candidates = barcode.filter((value, index) => index % length === i);
        const set = new Set(candidates);
        set.delete('?');
        if (set.size > 1) {
            return false;
        }
    }
    return true;
}

const findPattern = barcode => {
    for (let length = 1; length <= barcode.length; length++) {
        if (test(barcode, length)) {
            return length;
        }
    }
};

const count = barcodes.reduce((acc, barcode) => acc + findPattern(barcode), 0);

console.log(count);
