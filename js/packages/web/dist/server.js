"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const url_1 = require("url");
const fs_1 = __importDefault(require("fs"));
const next_1 = __importDefault(require("next"));
let port = parseInt(process.env.PORT || '3000', 10);
const production = process.env.NODE_ENV === 'production';
const dev = !production;
const app = (0, next_1.default)({ dev });
const handle = app.getRequestHandler();
if (production) {
    port = 3000;
}
app.prepare().then(() => {
    (0, http_1.createServer)((req, res) => {
        const parsedUrl = (0, url_1.parse)(req.url, true);
        handle(req, res, parsedUrl);
    }).listen(port);
    if (production) {
        fs_1.default.writeFileSync('/tmp/app-initialized', '');
    }
    // tslint:disable-next-line:no-console
    console.log(`> Server listening at http://localhost:${port} as ${dev ? 'development' : process.env.NODE_ENV}`);
});
