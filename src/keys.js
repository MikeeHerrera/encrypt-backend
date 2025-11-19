 const fs = require("fs");
const path = require("path");

module.exports = {
  publicKey: fs.readFileSync(
    path.join(__dirname, "../keys/public.pem"),
    "utf8"
  ),
  privateKey: fs.readFileSync(
    path.join(__dirname, "../keys/private.pem"),
    "utf8"
  )
};
