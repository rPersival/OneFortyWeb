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

export class SceneFactory {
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

        return new Scene(player, objects, AUDIO_FILES.LEVEL_1_AMBIENCE, background ?? undefined);
    }

    static createHomeScene(background = BackgroundFactory.getDefaultOne()) {
        const objects = [];
        const player = new Player(850, 200, 30, 30, 260);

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
        objects.push(new Key(1330 - Key.KEY_RADIUS, 150, "#003B0E", "#FF96B6"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1359.9, -1020, 61, 1130));

        // second square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1419.9, -1140, 61, 1130));

        // second key
        objects.push(new Key(1450 - Key.KEY_RADIUS, 20, "#13005F", "#00BF5B"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1479.9, -1020, 61, 1130));

        // third square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1539.9, -1200, 61, 1130));

        // third key
        objects.push(new Key(1570 - Key.KEY_RADIUS, -40, "#000B8F", "#A67A21"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1599.9, -1020, 61, 1130));

        // fourth square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1659.9, -1260, 61, 1130));

        // fourth key
        objects.push(new Key(1690 - Key.KEY_RADIUS, -100, "#A05513", "#67B7FC"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1719.9, -1020, 61, 1130));

        // objects.push(new Obstacle(1180, 299, 200, 80));

        // objects.push(new FadingBlock(2000, 220, 80, 80, 2080, 220));

        return new Scene(player, objects, AUDIO_FILES.MENU_AMBIENCE, background ?? undefined);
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

        const key = new Key(5035 - Key.KEY_RADIUS, 175, "#A05513", "#67B7FC");
        // section D
        objects.push(key);

        objects.push(new FadingBlock(posFifthFadingBlock.x, posFifthFadingBlock.y, 70, 70, posFifthFadingBlock.x + 400, posFifthFadingBlock.y, () => {
            const event = GameEvent.create(GAME_EVENT_TYPE.KEY_HIDE, { keyMoved });
            let moveBy = 400 * (keyMoved ? -1 : 1);
            key.moveSmoothlyBy(moveBy, 0, 0.7);
            keyMoved = !keyMoved;
            return event;
        }));

        objects.push(new Portal(5700, 250, 80));

        // right wall
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 7540, -18000, 6000, 20001));

        return new Scene(player, objects, AUDIO_FILES.LEVEL_1_AMBIENCE, background ?? undefined);
    }
}
