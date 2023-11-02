const deepCopy = (obj) => {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    if (obj instanceof Date) {
        return new Date(obj);
    }

    if (Array.isArray(obj)) {
        return obj.map(element => deepCopy(element));
    }

    const newObj = {};
    Object.entries(obj).forEach(([key, value]) => {
        newObj[key] = deepCopy(value);
    });
    return newObj;
};

const r = Math.random()
const obj = [r, Object.freeze([r, Object.freeze([r])])]
const copy = deepCopy(obj)
console.log((obj[1][1]));
console.log((copy[1][1]));
console.log('a');