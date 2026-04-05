/*
 * Name: Alex Petrov
 * Student ID: 924945707
 * GitHub URL: https://github.com/CSC317-S26/assignment-3-rPersival
 * GitHub Profile: https://github.com/rPersival
 */
import {BackgroundBuilder} from "./backgroundBuilder.js";
import {ColumnBackgroundLayer} from "./columnBackgroundLayer.js";

export class BackgroundFactory {

    static getDefaultOne() {
        return new BackgroundBuilder()
            .setColor("#373737")
            .setPlayerColor("#FFFFFF")
            .setPlatformColor("#000000")
            .build()
    }

    static getDefaultTwo() {
        return new BackgroundBuilder()
            .setColor("#C8C8C8")
            .setPlayerColor("#000000")
            .setPlatformColor("#FFFFFF")
            .build()
    }

    static getLevelOne() {
        return new BackgroundBuilder()
            .setColor("#836193")
            .setPlayerColor("#FFFFFF")
            .setPlatformColor("#0C6B3E")
            .setOverscanColumns(240)
            .addLayer(new ColumnBackgroundLayer({
                colorOffset: {r: 13, g: 22, b: 13},
                minTopRatio: 0,
                maxTopRatio: 0.30,
                startTopRatio: 0.12,
                maxStepRatio: 0.1,
                parallaxX: 1 / 3,
                parallaxY: 1 / 9,
                columnWidth: 48,
            }))
            .addLayer(new ColumnBackgroundLayer({
                colorOffset: {r: 26, g: 44, b: 26},
                minTopRatio: 0.22,
                maxTopRatio: 0.60,
                startTopRatio: 0.42,
                maxStepRatio: 0.1,
                parallaxX: 1 / 2,
                parallaxY: 1 / 6,
                columnWidth: 48,
            }))
            .addLayer(new ColumnBackgroundLayer({
                colorOffset: {r: 39, g: 66, b: 39},
                minTopRatio: 0.75,
                maxTopRatio: 1,
                startTopRatio: 0.74,
                maxStepRatio: 0.1,
                parallaxX: 1,
                parallaxY: 1 / 3,
                columnWidth: 48,
            }))
            .build();
    }

    static getLevelTwo() {
        return new BackgroundBuilder()
            .setColor("#043968")
            .setPlayerColor("#000000")
            .setPlatformColor("#FEE0E0")
            .setOverscanColumns(240)
            .addLayer(new ColumnBackgroundLayer({
                color: "#534446",
                minTopRatio: 0,
                maxTopRatio: 0.30,
                startTopRatio: 0.12,
                maxStepRatio: 0.1,
                parallaxX: 1 / 3,
                parallaxY: 1 / 9,
                columnWidth: 48,
            }))
            .addLayer(new ColumnBackgroundLayer({
                color: "#A44F39",
                minTopRatio: 0.22,
                maxTopRatio: 0.60,
                startTopRatio: 0.42,
                maxStepRatio: 0.1,
                parallaxX: 1 / 2,
                parallaxY: 1 / 6,
                columnWidth: 48,
            }))
            .addLayer(new ColumnBackgroundLayer({
                color: "#D14E1A",
                minTopRatio: 0.75,
                maxTopRatio: 1,
                startTopRatio: 0.74,
                maxStepRatio: 0.1,
                parallaxX: 1,
                parallaxY: 1 / 3,
                columnWidth: 48,
            }))
            .build();
    }
}


