const createApp = require("./app");
const app = createApp();

exports.encryptNameFn = app.encryptHandler;
exports.decryptNameFn = app.decryptHandler; 
