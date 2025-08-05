process.env.DB_DIALECT = "sqlite";
process.env.DB_STORAGE = ":memory:";

const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const createApp = require("../app");
const db = require("../app/models");

let server;
let baseUrl;

test.before(async () => {
  await db.sequelize.sync({ force: true });
  server = http.createServer(createApp({ frontendHost: "http://localhost:3000" }));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await db.sequelize.close();
});

test("GET / returns frontend_host message", async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.deepEqual(body, { message: "frontend_host: http://localhost:3000" });
});

test("CORS sets Access-Control-Allow-Origin to the configured frontendHost", async () => {
  const res = await fetch(`${baseUrl}/`, {
    headers: { Origin: "http://localhost:3000" }
  });
  assert.equal(
    res.headers.get("access-control-allow-origin"),
    "http://localhost:3000"
  );
});

test("POST /api/contact accepts application/x-www-form-urlencoded payloads", async () => {
  const form = new URLSearchParams({
    first_name: "Maria",
    last_name: "Lopez",
    email: "maria@example.com",
    phone: "987654321",
    message: "Consulta por formulario"
  });

  const res = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.email, "maria@example.com");
});

test("Unknown routes and unsupported methods on /api/contact return 404", async () => {
  const unknownRes = await fetch(`${baseUrl}/api/unknown`);
  assert.equal(unknownRes.status, 404);

  const deleteRes = await fetch(`${baseUrl}/api/contact`, {
    method: "DELETE"
  });
  assert.equal(deleteRes.status, 404);
});
