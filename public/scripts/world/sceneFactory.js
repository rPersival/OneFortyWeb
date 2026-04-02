import {Scene} from "./scene.js";
import {COLLISION_TYPE, GameObject} from "../game/gameObject.js";
import {Obstacle} from "../game/obstacle.js";
import {Player} from "../game/player.js";

export class SceneFactory {
    static createBlankScene(background = null) {
        return new Scene(null, [], background ?? undefined);
    }

    static createTestScene(background = null) {
        const objects = [];
        const player = new Player(850, 190, 30, 30, 400);

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 0, 300, 10000, 3000));

        objects.push(new GameObject(COLLISION_TYPE.SOLID, 580, 200, 101, 101));
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 480, 100, 101, 201));
        objects.push(new GameObject(COLLISION_TYPE.SOLID, 380, 200, 101, 101));

        objects.push(new Obstacle(1180, 300, 240, 80));

        return new Scene(player, objects, background ?? undefined);
    }
}
