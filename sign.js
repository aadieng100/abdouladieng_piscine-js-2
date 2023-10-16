const sign = arg => (arg > 0) ? 1 : (arg < 0) ? -1 : 0;
const sameSign = (arg1, arg2) => (arg1 < 0 && arg2 < 0) || (arg1 > 0 && arg2 > 0) //|| (arg1 == 0 && arg2 == 0)