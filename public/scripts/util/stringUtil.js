/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
const invisibleCanvasContext = document.createElement("canvas").getContext("2d");

export function getRgb(color) {
    invisibleCanvasContext.fillStyle = color;

    const hex = invisibleCanvasContext.fillStyle;
    const int = parseInt(hex.slice(1), 16);

    return {
        r: (int >> 16) & 255,
        g: (int >> 8) & 255,
        b: int & 255
    };
}

export function rgbToHex(rgb) {
    const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
    return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function invertColor(color, hex = false) {
    let rgbColor = getRgb(color);

    const inverted = {
        r: 255 - rgbColor.r,
        g: 255 - rgbColor.g,
        b: 255 - rgbColor.b
    };

    if (hex) {
        return rgbToHex(inverted);
    }

    return inverted;
}

