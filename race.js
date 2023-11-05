const race = (tab) => {
    return new Promise((resolve, reject) => {
        for (let promesse of tab) {
            promesse.then(resolve)
                .catch(reject)
        }
    })
}

function some(promOrVal, count) {
    return new Promise((resolve, _) => {
        if (promOrVal.length === 0 || count < 1) resolve([])

        let values = [];
        let rest = count;

        for (let pOrV of promOrVal) {
            Promise.resolve(pOrV)
                .then(value => {
                    values.push(value);
                    rest--;

                    if (rest === 0) {
                        resolve(values.reverse());
                    }
                })
                .catch(() => {
                    rest--;

                    if (count === 0) {
                        resolve(values);
                    }
                });
        }
    });
}