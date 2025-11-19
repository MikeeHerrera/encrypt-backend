 class ValidationService {
  static sanitizeName(nameRaw) {
    if (typeof nameRaw !== "string") {
      throw new Error("El nombre debe ser una cadena de texto.");
    }

    let name = nameRaw.trim();
    if (!name) throw new Error("El nombre no puede estar vacío.");

     name = name.replace(/[^a-zA-Z0-9 ]/g, "");

    if (!/^[a-zA-Z0-9 ]+$/.test(name)) {
      throw new Error("Solo se permiten caracteres alfanuméricos y espacios.");
    }

    if (name.length > 15) {
      throw new Error("El nombre no puede superar los 15 caracteres.");
    }

    return name;
  }
}

module.exports = ValidationService;
