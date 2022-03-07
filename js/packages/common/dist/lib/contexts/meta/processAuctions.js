"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processAuctions = void 0;
const actions_1 = require("../../actions");
const utils_1 = require("../../utils");
const accounts_1 = require("../accounts");
const AUCTION_BLOCK_LIST = [
    '9zcrbzSmBPdDjAGYXkfufP2wy1kbHKac8UYLBmHpbuYy',
    'DzR58tU6ZXx2sMBVjaL2dhNF9SL9qd42eYXLbtu5qcCx',
    '5c87cDHxwiF3jeapwrYEtJjCxoddMrRKRwrFh7NAATtg',
    'BrHimLGmvsGqVrQQxHQH1vrU9srodpwjYipr51Dh2kq7',
    'Hg94dq2qJ4bdvq1ttvtXWRnvG4ZRW3xZBqY83cHJjjsz',
    '3cvup2CrUPjhPuyPrGYbNExg6wWdAhMnQ7Fzy4gwL4mP',
    'BJRYaWyTtj93LkS5tZ6Bqo9em3oFXjASXPC1Z4xDH6s9',
    'EVa8npkseLJGW5pi2QTJkURX8huFcdtSYEQUupebpxGk',
    'Px79FbkMahpELmzj5qvqobfVmqGZMS3G1BQJPeugETM',
];
const processAuctions = async ({ account, pubkey }, setter) => {
    if (!isAuctionAccount(account) || isOnBlockList(pubkey))
        return;
    try {
        const parsedAccount = accounts_1.cache.add(pubkey, account, actions_1.AuctionParser, false);
        setter('auctions', pubkey, parsedAccount);
    }
    catch (e) {
        // ignore errors
        // add type as first byte for easier deserialization
    }
    try {
        if (isExtendedAuctionAccount(account)) {
            const parsedAccount = accounts_1.cache.add(pubkey, account, actions_1.AuctionDataExtendedParser, false);
            setter('auctionDataExtended', pubkey, parsedAccount);
        }
    }
    catch {
        // ignore errors
        // add type as first byte for easier deserialization
    }
    try {
        if (isBidderMetadataAccount(account)) {
            const parsedAccount = accounts_1.cache.add(pubkey, account, actions_1.BidderMetadataParser, false);
            setter('bidderMetadataByAuctionAndBidder', parsedAccount.info.auctionPubkey +
                '-' +
                parsedAccount.info.bidderPubkey, parsedAccount);
        }
    }
    catch {
        // ignore errors
        // add type as first byte for easier deserialization
    }
    try {
        if (isBidderPotAccount(account)) {
            const parsedAccount = accounts_1.cache.add(pubkey, account, actions_1.BidderPotParser, false);
            setter('bidderPotsByAuctionAndBidder', parsedAccount.info.auctionAct + '-' + parsedAccount.info.bidderAct, parsedAccount);
        }
    }
    catch {
        // ignore errors
        // add type as first byte for easier deserialization
    }
};
exports.processAuctions = processAuctions;
const isOnBlockList = (pubkey) => AUCTION_BLOCK_LIST.includes(pubkey);
const isAuctionAccount = account => (0, utils_1.pubkeyToString)(account === null || account === void 0 ? void 0 : account.owner) === utils_1.AUCTION_ID;
const isExtendedAuctionAccount = account => account.data.length === actions_1.MAX_AUCTION_DATA_EXTENDED_SIZE;
const isBidderMetadataAccount = account => account.data.length === actions_1.BIDDER_METADATA_LEN;
const isBidderPotAccount = account => account.data.length === actions_1.BIDDER_POT_LEN;
//# sourceMappingURL=processAuctions.js.map