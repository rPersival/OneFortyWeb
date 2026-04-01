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