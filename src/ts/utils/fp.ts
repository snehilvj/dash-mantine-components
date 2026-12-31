/**
 * Small native replacements for the few ramda helpers DMC used.
 */

const toStringTag = (x: unknown): string =>
    Object.prototype.toString.call(x).slice(8, -1);

/** Returns the type name of a value, e.g. 'String', 'Null', 'Object' */
export const type = (x: unknown): string =>
    x === null ? 'Null' : x === undefined ? 'Undefined' : toStringTag(x);

/**
 * True for '', [], {} and empty arguments objects.
 * Like ramda, null and undefined are not considered empty.
 */
export const isEmpty = (x: unknown): boolean => {
    if (x == null) return false;
    if (typeof x === 'string' || Array.isArray(x)) return x.length === 0;
    const tag = toStringTag(x);
    if (tag === 'Object' || tag === 'Arguments') {
        return Object.keys(x as object).length === 0;
    }
    return false;
};

/** Returns the value at the given path, or undefined if any step is null/undefined */
export const path = (keys: (string | number)[], obj: any): any =>
    keys.reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);

/** Returns a shallow copy of obj without the given keys */
export const omit = <T extends Record<string, any>>(
    names: string[],
    obj: T
): Record<string, any> => {
    const result: Record<string, any> = {};
    for (const key in obj) {
        if (!names.includes(key)) result[key] = obj[key];
    }
    return result;
};
