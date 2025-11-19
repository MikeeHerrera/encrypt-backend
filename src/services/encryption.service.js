const crypto = require("crypto");
const { publicKey, privateKey } = require("../keys");
const ValidationService = require("./validation.service");

class EncryptionService {
   static encryptName(nameRaw) {
    const cleanName = ValidationService.sanitizeName(nameRaw);

    const buffer = Buffer.from(cleanName, "utf8");

    const encrypted = crypto.publicEncrypt(
      {
        key: publicKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256"
      },
      buffer
    );

    return encrypted.toString("base64");
  }

   static decryptName(encryptedBase64) {
    const buffer = Buffer.from(encryptedBase64, "base64");

    const decrypted = crypto.privateDecrypt(
      {
        key: privateKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256"
      },
      buffer
    );

    return decrypted.toString("utf8");
  }
}

module.exports = EncryptionService;
