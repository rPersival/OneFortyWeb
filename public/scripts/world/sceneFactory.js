import {Scene} from "./scene.js";
import {COLLISION_TYPE, GameObject} from "../game/entities/gameObject.js";
import {Obstacle} from "../game/entities/obstacle.js";
import {Player} from "../game/entities/player.js";
import {BackgroundFactory} from "./background/backgroundFactory.js";
import {Key} from "../game/entities/key.js";
import {AUDIO_FILES} from "../audio/audioFile.js";
import {FadingBlock} from "../game/entities/fadingBlock.js";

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

        objects.push(new Obstacle(1180, 300, 240, 80));

        objects.push(new FadingBlock(2000, 220, 80, 80, 2080, 220));

        return new Scene(player, objects, AUDIO_FILES.LEVEL_1_AMBIENCE, background ?? undefined);
    }

    static createHomeScene(background = BackgroundFactory.getDefaultOne()) {
        const objects = [];
        const player = new Player(850, 200, 30, 30, 260);
        const keyRadius = 9;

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
        objects.push(new Key(1330 - keyRadius, 150, keyRadius, "#003B0E", "#FF96B6"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1359.9, -1020, 61, 1130));

        // second square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1419.9, -1140, 61, 1130));

        // second key
        objects.push(new Key(1450 - keyRadius, 150, keyRadius, "#13005F", "#00BF5B"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1479.9, -1020, 61, 1130));

        // third square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1539.9, -1200, 61, 1130));

        // third key
        objects.push(new Key(1570 - keyRadius, 150, keyRadius, "#000B8F", "#A67A21"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1599.9, -1020, 61, 1130));

        // fourth square
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1659.9, -1260, 61, 1130));

        // fourth key
        objects.push(new Key(1690 - keyRadius, 150, keyRadius, "#A05513", "#67B7FC"));

        // wall in-between
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 1719.9, -1020, 61, 1130));

        objects.push(new Obstacle(1180, 300, 240, 80));

        objects.push(new FadingBlock(2000, 220, 80, 80, 2080, 220));

        return new Scene(player, objects, AUDIO_FILES.MENU_AMBIENCE, background ?? undefined);
    }
}
