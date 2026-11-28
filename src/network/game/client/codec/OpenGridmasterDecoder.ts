import ClientGameMessageDecoder from '#/network/game/client/ClientGameMessageDecoder.js';
import ClientGameProt from '#/network/game/client/ClientGameProt.js';
import OpenGridmaster from '#/network/game/client/model/OpenGridmaster.js';

export default class OpenGridmaster extends ClientGameMessageDecoder<CloseModal> {
    prot = ClientGameProt.OPEN_GRIDMASTER;

    decode() {
        return new OpenGridmaster();
    }
}
