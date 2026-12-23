"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("express-async-errors");
const env_1 = require("./config/env");
const app_1 = require("./app");
const db_1 = require("./config/db");
validateEnv();
const app = (0, app_1.createApp)();
const server = app.listen(env_1.env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`CareTrail backend listening on port ${env_1.env.PORT} (${env_1.env.NODE_ENV})`);
});
process.on("unhandledRejection", (err) => {
    // eslint-disable-next-line no-console
    console.error("Unhandled rejection:", err);
    process.exit(1);
});
process.on("SIGTERM", async () => {
    await db_1.prisma.$disconnect();
    server.close();
});
function validateEnv() {
    const missing = [];
    if (!env_1.env.DATABASE_URL)
        missing.push("DATABASE_URL");
    if (!env_1.env.JWT_SECRET || env_1.env.JWT_SECRET.length < 16)
        missing.push("JWT_SECRET (>=16 chars)");
    if (missing.length) {
        // eslint-disable-next-line no-console
        console.error(`Missing required env: ${missing.join(", ")}`);
        process.exit(1);
    }
}
//# sourceMappingURL=index.js.map