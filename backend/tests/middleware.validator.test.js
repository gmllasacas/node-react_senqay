const test = require("node:test");
const assert = require("node:assert/strict");

const { validateContact, sanitizeContact } = require("../app/validators/contact.validator");
const { notFoundHandler, errorHandler } = require("../app/middleware/errorHandler");
const { requireApiKey } = require("../app/middleware/auth");
const { createRateLimiter } = require("../app/middleware/rateLimit");

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    headersSent: false,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    }
  };
}

test("validateContact rejects missing object, missing fields, and invalid email", () => {
  assert.deepEqual(validateContact(null), ["No object is provided"]);

  const missingErrors = validateContact({ first_name: "Ana" });
  assert.equal(missingErrors.length, 4);

  const invalidEmailErrors = validateContact({
    first_name: "Ana",
    last_name: "Perez",
    email: "not-an-email",
    phone: "999",
    message: "Hola"
  });
  assert.deepEqual(invalidEmailErrors, ["Correo no es válido"]);
});

test("sanitizeContact trims all contact fields", () => {
  const sanitized = sanitizeContact({
    first_name: "  Ana ",
    last_name: " Perez  ",
    email: " ana@example.com ",
    phone: " 12345 ",
    message: " Hola "
  });

  assert.deepEqual(sanitized, {
    first_name: "Ana",
    last_name: "Perez",
    email: "ana@example.com",
    phone: "12345",
    message: "Hola"
  });
});

test("errorHandler and notFoundHandler return expected JSON responses", () => {
  const res404 = createMockRes();
  notFoundHandler({}, res404);
  assert.equal(res404.statusCode, 404);
  assert.deepEqual(res404.body, { message: "Route not found." });

  const res500 = createMockRes();
  errorHandler(new Error("Boom"), {}, res500, () => {});
  assert.equal(res500.statusCode, 500);
  assert.deepEqual(res500.body, { message: "Boom" });
});

test("requireApiKey allows requests when API_KEY is unset and enforces it when set", () => {
  const prevKey = process.env.API_KEY;
  delete process.env.API_KEY;

  try {
    let nextCalled = false;
    requireApiKey({ headers: {} }, createMockRes(), () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);

    process.env.API_KEY = "secret-key";

    const unauthRes = createMockRes();
    requireApiKey({ headers: {} }, unauthRes, () => {});
    assert.equal(unauthRes.statusCode, 401);

    let authorized = false;
    requireApiKey(
      { headers: { "x-api-key": "secret-key" } },
      createMockRes(),
      () => {
        authorized = true;
      }
    );
    assert.equal(authorized, true);
  } finally {
    if (prevKey === undefined) delete process.env.API_KEY;
    else process.env.API_KEY = prevKey;
  }
});

test("createRateLimiter blocks requests after max limit", () => {
  const limiter = createRateLimiter({ windowMs: 60000, max: 2 });
  const req = { ip: "127.0.0.1" };

  let passed = 0;
  limiter(req, createMockRes(), () => {
    passed += 1;
  });
  limiter(req, createMockRes(), () => {
    passed += 1;
  });
  assert.equal(passed, 2);

  const blockedRes = createMockRes();
  limiter(req, blockedRes, () => {
    passed += 1;
  });
  assert.equal(passed, 2);
  assert.equal(blockedRes.statusCode, 429);
});
