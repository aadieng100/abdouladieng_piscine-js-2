is.num = function(value) {
        return typeof value === 'number' && isFinite(value);
}
is.nan = function(value) {
    return isNaN(value);
}
is.str = function(value) {
    return typeof value === 'string';
}
is.bool = function(value) {
    return typeof value === 'boolean';
}
is.undef = function(value) {
    return typeof value === 'undefined';
}
is.def = function(value) {
    return typeof value !== 'undefined';
}
is.arr = function(value) {
    return Arrayis.isArray(value);
}
is.obj = function(value) {
    return value !== null && typeof value === 'object' && !Arrayis.isArray(value);
}
is.fun = function(value) {
    return typeof value === 'function';
}
is.truthy = function(value) {
    return Boolean(value);
}
is.falsy = function(value) {
    return !Boolean(value);
}
