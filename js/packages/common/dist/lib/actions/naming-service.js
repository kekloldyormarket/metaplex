"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTwitterHandle = void 0;
const spl_name_service_1 = require("@solana/spl-name-service");
const utils_1 = require("../utils");
const getTwitterHandle = async (connection, pubkey) => {
    try {
        const [twitterHandle] = await (0, spl_name_service_1.getHandleAndRegistryKey)(connection, (0, utils_1.toPublicKey)(pubkey));
        return twitterHandle;
    }
    catch (err) {
        console.warn(`err: `, err);
        return undefined;
    }
};
exports.getTwitterHandle = getTwitterHandle;
//# sourceMappingURL=naming-service.js.map