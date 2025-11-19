const EncryptionService = require("../src/services/encryption.service");
const { decryptName } = require("../decrypt-test");

function assert(c, m) {
  if (!c) throw new Error(m);
}

try {
  const testName = "Miguel123";
  const encrypted = EncryptionService.encryptName(testName);
  const decrypted = decryptName(encrypted);

  assert(decrypted === testName, "Encriptación no coincide");
  console.log("✅ Tests OK");
} catch (err) {
  console.error("❌ Test falló:", err.message);
  process.exit(1);
}
