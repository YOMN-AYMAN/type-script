"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = db;
const mongoose_1 = require("mongoose");
function db() {
    console.log("MONGO_URI =", process.env.MONGO_URI);
    (0, mongoose_1.connect)(process.env.MONGO_URI).then(() => {
        console.log("mongoDB connected successfully");
    }).catch((error) => {
        console.log("connecting failed there is an error ", error);
    });
}
//# sourceMappingURL=dbConnection.js.map