/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {offsetRgb} from "../../util/mathUtil.js";
import {getRgb, rgbToHex} from "../../util/stringUtil.js";
import {ColumnBackgroundLayer} from "./columnBackgroundLayer.js";

export class BackgroundGenerator {
    generate(background, canvasWidth, canvasHeight) {
        const baseColor = getRgb(background.color);

        return background.layerTemplates.map((layerTemplate) => {
            const resolvedConfig = this.#resolveLayerConfig(layerTemplate, baseColor, canvasHeight);
            const visibleColumns = Math.ceil(canvasWidth / resolvedConfig.columnWidth);
            const amount = visibleColumns + background.overscanColumns;

            return ColumnBackgroundLayer.generateLayer({
                ...resolvedConfig,
                amount,
            });
        });
    }

    #resolveLayerConfig(layerTemplate, baseColor, canvasHeight) {
        return {
            color: layerTemplate.color ?? rgbToHex(offsetRgb(baseColor, layerTemplate.colorOffset.r, layerTemplate.colorOffset.g, layerTemplate.colorOffset.b)),
            minTop: Math.round(canvasHeight * layerTemplate.minTopRatio),
            maxTop: Math.round(canvasHeight * layerTemplate.maxTopRatio),
            startTop: Math.round(canvasHeight * layerTemplate.startTopRatio),
            maxStep: Math.round(canvasHeight * layerTemplate.maxStepRatio),
            parallaxX: layerTemplate.parallaxX,
            parallaxY: layerTemplate.parallaxY,
            columnWidth: layerTemplate.columnWidth,
        };
    }
}


