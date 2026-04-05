/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
// inclusive
export function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function offsetRgb(rgb, dr, dg, db) {
    const newRgb = {...rgb};
    newRgb.r = dr > 0 ? Math.min(newRgb.r + dr, 255) : Math.max(newRgb.r + dr, 0);
    newRgb.g = dg > 0 ? Math.min(newRgb.g + dg, 255) : Math.max(newRgb.g + dg, 0);
    newRgb.b = db > 0 ? Math.min(newRgb.b + db, 255) : Math.max(newRgb.b + db, 0);

    return newRgb;
}

export function linearInterpolation(start, end, progress) {
    return start + (end - start) * progress;
}


