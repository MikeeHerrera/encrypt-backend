const EncryptionService = require("../services/encryption.service");
const logger = require("../utils/logger");

class EncryptController {
   static handleEncrypt(req, res) {
    logger.info("Petición recibida: ENCRYPT", req.body);

    try {
      const { name } = req.body || {};
      if (!name) {
        return res.status(400).json({ error: "El campo 'name' es requerido." });
      }

      const encrypted = EncryptionService.encryptName(name);

      return res.status(200).json({
        encrypted,
        algorithm: "RSA/ECB/PKCS1Padding",
        encoding: "UTF-8"
      });

    } catch (err) {
      logger.error(err.message);
      return res.status(400).json({ error: err.message });
    }
  }

   static handleDecrypt(req, res) {
    logger.info("Petición recibida: DECRYPT", req.body);

    try {
      const { encrypted } = req.body || {};
      if (!encrypted) {
        return res.status(400).json({ error: "El campo 'encrypted' es requerido." });
      }

      const decrypted = EncryptionService.decryptName(encrypted);

      return res.status(200).json({
        decrypted,
        algorithm: "RSA/ECB/PKCS1Padding",
        encoding: "UTF-8"
      });

    } catch (err) {
      logger.error(err.message);
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = EncryptController;
