const throttle = (fn, delay) => {
    let lastCall = 0
    return function (...args) {
        let timeNow = Date.now()
        if (timeNow - lastCall >= delay) {
            fn(...args)
            lastCall = timeNow
        }
    }
}

function opThrottle(fn, delay, options = {}) {
    let lastCall = 0;
    let trail = 'trailing' in options ? options.trailing : false;
    let lead = 'leading' in options ? options.leading : false;
    return function(...args) {
        let currentTime = Date.now();
        
        if (!lead && !trail) return

        if (trail && !lead) {
            if (currentTime-lastCall < delay) {
                lastCall = currentTime
            }
        }

        if (lead && lastCall === 0) {
            fn(...args);
            lastCall = currentTime;
        }

        if (currentTime - lastCall >= delay) {
            fn(...args)
            lastCall = currentTime;
        }
    };
}
