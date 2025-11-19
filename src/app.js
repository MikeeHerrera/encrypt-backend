const EncryptController = require("./controllers/encrypt.controller");

function createApp() {
  const baseHeaders = (res) => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  };

   const ensureJson = (req, res) => {
    if (req.body && typeof req.body === "object") return req.body;

    try {
      return JSON.parse(req.rawBody.toString());
    } catch (err) {
      res.status(400).json({ error: "Invalid JSON" });
      return null;
    }
  };

  return {
    encryptHandler: (req, res) => {
      baseHeaders(res);

      if (req.method === "OPTIONS") return res.status(204).send("");
      if (req.method !== "POST")
        return res.status(405).json({ error: "Method not allowed" });

      req.body = ensureJson(req, res);
      if (!req.body) return;

      return EncryptController.handleEncrypt(req, res);
    },

    decryptHandler: (req, res) => {
      baseHeaders(res);

      if (req.method === "OPTIONS") return res.status(204).send("");
      if (req.method !== "POST")
        return res.status(405).json({ error: "Method not allowed" });

      req.body = ensureJson(req, res);
      if (!req.body) return;

      return EncryptController.handleDecrypt(req, res);
    }
  };
}

module.exports = createApp;
