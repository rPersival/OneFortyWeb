import {Scene} from "./scene.js";
import {COLLISION_TYPE, GameObject} from "../game/entities/gameObject.js";
import {Obstacle} from "../game/entities/obstacle.js";
import {Player} from "../game/entities/player.js";
import {BackgroundFactory} from "./background/backgroundFactory.js";
import {Key} from "../game/entities/key.js";
import {AUDIO_FILES} from "../audio/audioFile.js";
import {FadingBlock} from "../game/entities/fadingBlock.js";
import {GAME_EVENT_TYPE, GameEvent} from "../game/events/gameEvent.js";
import {Portal} from "../game/entities/portal.js";
import {Levels, LEVELS} from "./levels.js";
import {Trigger, TRIGGERS} from "../game/entities/trigger.js";
import {BEATS, Mover} from "../game/entities/mover.js";

export class SceneFactory {

    static create(level) {
        switch (level) {
            case LEVELS.HOME_LEVEL:
                return this.createHomeScene();
            case LEVELS.LEVEL_ONE:
                return this.createLevelOne();
            case LEVELS.LEVEL_TWO:
                return this.createLevelTwo();
            case LEVELS.TEST_LEVEL:
                return this.createTestScene();
        }
    }

    static createBlankScene(background = null) {
        return new Scene(null, [], background ?? undefined);
    }

    static createTestScene(background = null) {
        const objects = [];
        const player = new Player(850, 190, 30, 30, 300);

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 0, 300, 10000, 3000));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 580, 200, 101, 101));
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 480, 100, 101, 201));
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 380, 200, 101, 101));

        objects.push(new Obstacle(1180, 299, 240, 80));

        objects.push(new FadingBlock(2000, 220, 80, 80, 2080, 220));

        return new Scene(player, objects, [
            { key: "ambience-main", trackName: AUDIO_FILES.LEVEL_1_AMBIENCE.name, gain: 1 }
        ], background ?? undefined);
    }

    static createHomeScene(background = BackgroundFactory.getDefaultOne()) {
        const objects = [];
        const player = new Player(850, 200, 30, 30, 260);
        const keys = [
            new Key(1330 - Key.KEY_RADIUS, 80, "#003B0E", "#FF96B6", LEVELS.LEVEL_ONE),
            new Key(1450 - Key.KEY_RADIUS, 20, "#13005F", "#00BF5B", LEVELS.LEVEL_TWO),
            new Key(1570 - Key.KEY_RADIUS, -40, "#000B8F", "#A67A21", LEVELS.LEVEL_THREE),
            new Key(1690 - Key.KEY_RADIUS, -100, "#A05513", "#67B7FC", LEVELS.LEVEL_FOUR)
        ];

        // platform
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 0, 300, 10000, 3000));

        // left wall
        objects.push(new GameObject(COLLISION_TYPE.SOLID, -1000, -18000, 1001, 20001));

        // level selector top
        // objects.push(new GameObject(COLLISION_TYPE.SOLID, 1000, -1020, 1001, 1130));
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 999.9, -1020, 301, 1130));

        // first square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1299.9, -1080, 61, 1130));

        // first key
        objects.push(keys[0]);

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1359.9, -1020, 61, 1130));

        // second square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1419.9, -1140, 61, 1130));

        // second key
        objects.push(keys[1]);

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1479.9, -1020, 61, 1130));

        // third square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1539.9, -1200, 61, 1130));

        // third key
        objects.push(keys[2]);

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1599.9, -1020, 61, 1130));

        // fourth square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1659.9, -1260, 61, 1130));

        // fourth key
        objects.push(keys[3]);

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1719.9, -1020, 61, 1130));

        // trigger key

        objects.push(new Trigger(1100, 110, 100, 190, () => {
            for (const key of keys) {
                if (Levels.isUnlocked(key.targetLevel)) {
                    key.moveSmoothlyTo(key.posX, 150, 1);
                }
            }
        }));

        // objects.push(new Obstacle(1180, 299, 200, 80));

        // objects.push(new FadingBlock(2000, 220, 80, 80, 2080, 220));

        return new Scene(player, objects, [
            { key: "ambience-main", trackName: AUDIO_FILES.MENU_AMBIENCE.name, gain: 1 }
        ], background ?? undefined);
    }

    static createLevelOne(background = BackgroundFactory.getLevelOne()) {
        const objects = [];
        const player = new Player(850, 200, 30, 30, 260);
        const posFirstFadingBlock = {x: 2300, y: 630};

        const posSecondFadingBlock = {x: 3670, y: 630};
        const posThirdFadingBlock = {x: 3970, y: 630};
        const posFourthFadingBlock = {x: 4270, y: 630};

        const posFifthFadingBlock = {x: 5000, y: 150};

        let keyMoved = false;

        // left wall
        objects.push(new GameObject(COLLISION_TYPE.SOLID, -4000, -18000, 4001, 20001));

        // platform
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 0, 300, 1500, 3000));

        // section A

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1500, 600, 300, 3000));

        objects.push(new Obstacle(1500, 550, 300, 50));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1800, 530, 300, 3000));

        // section B

        objects.push(new Obstacle(2100, 900, 900, 50));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 2100, 950, 900, 3000));

        objects.push(new FadingBlock(posFirstFadingBlock.x, posFirstFadingBlock.y, 70, 70, posFirstFadingBlock.x + 300, posFirstFadingBlock.y));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 2870, 530, 600, 3000));

        // section C

        // objects.push(new GameObject(COLLISION_TYPE.SOLID, 3170, 530, 300, 3000));

        objects.push(new Obstacle(3470, 900, 1100, 50));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 3470, 950, 1100, 3000));

        objects.push(new FadingBlock(posSecondFadingBlock.x, posSecondFadingBlock.y, 70, 70, posSecondFadingBlock.x, posSecondFadingBlock.y - 200));
        objects.push(new FadingBlock(posThirdFadingBlock.x, posThirdFadingBlock.y, 70, 70, posThirdFadingBlock.x, posThirdFadingBlock.y - 200));
        objects.push(new FadingBlock(posFourthFadingBlock.x, posFourthFadingBlock.y, 70, 70, posFourthFadingBlock.x, posFourthFadingBlock.y - 200));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 4540, 330, 3000, 3000));

        const key = new Key(5035 - Key.KEY_RADIUS, 175, "#A05513", "#67B7FC", LEVELS.HOME_LEVEL);
        // section D
        objects.push(key);

        objects.push(new FadingBlock(posFifthFadingBlock.x, posFifthFadingBlock.y, 70, 70, posFifthFadingBlock.x + 400, posFifthFadingBlock.y, () => {
            const event = GameEvent.create(GAME_EVENT_TYPE.KEY_HIDE, { keyMoved });
            let moveBy = 400 * (keyMoved ? -1 : 1);
            key.moveSmoothlyBy(moveBy, 0, 0.7);
            keyMoved = !keyMoved;
            return event;
        }));

        const portal = new Portal(5700, 250, 80, { beforeSwitch: () => {
                Levels.unlock(LEVELS.LEVEL_TWO);
            }});
        objects.push(portal);
        objects.push(portal.trigger);

        // objects.push(new Trigger(5760, 290, 40, 40, TRIGGERS.SWITCH_SCENE({
        //     beforeSwitch: () => {
        //         Levels.unlock(LEVELS.LEVEL_TWO);
        //     }
        // })));

        // right wall
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 7540, -18000, 6000, 20001));

        return new Scene(player, objects, [
            { key: "ambience-main", trackName: AUDIO_FILES.LEVEL_1_AMBIENCE.name, gain: 1 }
        ], background ?? undefined);
    }

    static createLevelTwo(background = BackgroundFactory.getLevelTwo()) {
        const objects = [];
        const player = new Player(850, 200, 30, 30, 260);
        const ambience = [
            { key: "ambience-main", trackName: AUDIO_FILES.LEVEL_2_AMBIENCE_1.name, gain: 1 },
            { key: "ambience-mover", trackName: AUDIO_FILES.LEVEL_2_MOVER.name, gain: 0.65 },
        ];

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 0, 300, 1500, 3000));
        objects.push(new Trigger(1180, 180, 120, 120, TRIGGERS.QUEUE_AMBIENCE_SWAP({
            layer: "ambience-main",
            trackName: AUDIO_FILES.LEVEL_2_AMBIENCE_2.name,
        })));

        objects.push(Mover.create(1380, 180, 120, 120, 1380, 60, BEATS.BEAT1));
        objects.push(Mover.create(1500, 60, 120, 120, 1500, 180, BEATS.BEAT2));

        return new Scene(player, objects, ambience, background ?? undefined);
    }
}
