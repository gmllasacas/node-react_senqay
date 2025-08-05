const REQUIRED_FIELDS = [
  ["first_name", "Nombres es requerido"],
  ["last_name", "Apellidos es requerido"],
  ["email", "Correo es requerido"],
  ["phone", "Teléfono es requerido"],
  ["message", "Mensaje es requerido"]
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate a contact request payload and return an array of error messages.
 * @param {unknown} body
 * @returns {string[]}
 */
function validateContact(body) {
  if (!body || typeof body !== "object") {
    return ["No object is provided"];
  }

  const errors = REQUIRED_FIELDS
    .filter(([field]) => !body[field] || String(body[field]).trim() === "")
    .map(([, message]) => message);

  if (body.email && String(body.email).trim() !== "" && !EMAIL_REGEX.test(String(body.email).trim())) {
    errors.push("Correo no es válido");
  }

  return errors;
}

/**
 * Trim and extract allowed contact fields from a validated request body.
 * @param {Record<string, unknown>} body
 */
function sanitizeContact(body) {
  return {
    first_name: String(body.first_name).trim(),
    last_name: String(body.last_name).trim(),
    email: String(body.email).trim(),
    phone: String(body.phone).trim(),
    message: String(body.message).trim()
  };
}

module.exports = {
  validateContact,
  sanitizeContact
};
