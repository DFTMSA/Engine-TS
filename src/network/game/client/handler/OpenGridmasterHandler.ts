import Player from '#/engine/entity/Player.js';
import ScriptProvider from '#/engine/script/ScriptProvider.js';
import ScriptRunner from '#/engine/script/ScriptRunner.js';
import ServerTriggerType from '#/engine/script/ServerTriggerType.js';
import ClientGameMessageHandler from '#/network/game/client/ClientGameMessageHandler.js';
import OpenGridmaster from '#/network/game/client/model/OpenGridmaster.js';
import Environment from '#/util/Environment.js';

export default class OpenGridmasterHandler extends ClientGameMessageHandler<OpenGridmasterl> {
    handle(_message: OpenGridmaster, player: Player): boolean {
        const script = ScriptProvider.getByTriggerSpecific(ServerTriggerType.TUTORIAL, -1, -1);
        if (script) {
            player.executeScript(ScriptRunner.init(script, player), true);
        } else if (Environment.NODE_DEBUG) {
            player.messageGame(`No trigger found.`);
        }

        return true;
    }
}
