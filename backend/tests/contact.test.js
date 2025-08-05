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
  const app = createApp();
  server = http.createServer(app);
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

test.beforeEach(async () => {
  await db.contacts.destroy({ where: {} });
});

test("POST /api/contact returns 400 when required fields are missing", async () => {
  const res = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ first_name: "Ana" })
  });

  assert.equal(res.status, 400);
  const body = await res.json();
  assert.match(body.message, /Apellidos es requerido/);
  assert.match(body.message, /Correo es requerido/);
  assert.match(body.message, /Teléfono es requerido/);
  assert.match(body.message, /Mensaje es requerido/);
});

test("POST /api/contact creates a contact when all fields are valid", async () => {
  const payload = {
    first_name: "Ana",
    last_name: "Perez",
    email: "ana@example.com",
    phone: "999888777",
    message: "Necesito información"
  };

  const res = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.id);
  assert.equal(body.first_name, payload.first_name);
  assert.equal(body.email, payload.email);
});

test("GET /api/contact lists contacts and filters by email", async () => {
  await db.contacts.bulkCreate([
    {
      first_name: "Ana",
      last_name: "Perez",
      email: "ana@example.com",
      phone: "111",
      message: "Hola 1"
    },
    {
      first_name: "Luis",
      last_name: "Gomez",
      email: "luis@example.com",
      phone: "222",
      message: "Hola 2"
    }
  ]);

  const allRes = await fetch(`${baseUrl}/api/contact`);
  assert.equal(allRes.status, 200);
  const allContacts = await allRes.json();
  assert.equal(allContacts.length, 2);

  const filteredRes = await fetch(`${baseUrl}/api/contact?email=luis`);
  assert.equal(filteredRes.status, 200);
  const filteredContacts = await filteredRes.json();
  assert.equal(filteredContacts.length, 1);
  assert.equal(filteredContacts[0].email, "luis@example.com");
});

test("GET /api/contact supports pagination via ?page=", async () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({
    first_name: `User${i + 1}`,
    last_name: "Test",
    email: `user${i + 1}@example.com`,
    phone: "000",
    message: "Msg"
  }));
  await db.contacts.bulkCreate(rows);

  const page1Res = await fetch(`${baseUrl}/api/contact?page=1`);
  assert.equal(page1Res.status, 200);
  const page1 = await page1Res.json();
  assert.equal(page1.length, 10);

  const page2Res = await fetch(`${baseUrl}/api/contact?page=2`);
  assert.equal(page2Res.status, 200);
  const page2 = await page2Res.json();
  assert.equal(page2.length, 2);
});

test("POST /api/contact returns 400 when body is empty or missing", async () => {
  const emptyObjRes = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  });
  assert.equal(emptyObjRes.status, 400);
  const emptyObjBody = await emptyObjRes.json();
  assert.match(emptyObjBody.message, /Nombres es requerido/);
  assert.match(emptyObjBody.message, /Apellidos es requerido/);
  assert.match(emptyObjBody.message, /Correo es requerido/);
  assert.match(emptyObjBody.message, /Teléfono es requerido/);
  assert.match(emptyObjBody.message, /Mensaje es requerido/);

  const noBodyRes = await fetch(`${baseUrl}/api/contact`, {
    method: "POST"
  });
  assert.equal(noBodyRes.status, 400);
});

test("POST /api/contact rejects whitespace-only fields and trims valid fields", async () => {
  const wsRes = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: "   ",
      last_name: "Perez",
      email: "ana@example.com",
      phone: "999888777",
      message: "\t\n"
    })
  });
  assert.equal(wsRes.status, 400);
  const wsBody = await wsRes.json();
  assert.match(wsBody.message, /Nombres es requerido/);
  assert.match(wsBody.message, /Mensaje es requerido/);

  const trimRes = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: "  Ana  ",
      last_name: "  Perez  ",
      email: "  ana@example.com  ",
      phone: " 999888777 ",
      message: "  Hola mundo  "
    })
  });
  assert.equal(trimRes.status, 200);
  const saved = await trimRes.json();
  assert.equal(saved.first_name, "Ana");
  assert.equal(saved.last_name, "Perez");
  assert.equal(saved.email, "ana@example.com");
  assert.equal(saved.phone, "999888777");
  assert.equal(saved.message, "Hola mundo");
  assert.ok(saved.createdAt);
  assert.ok(saved.updatedAt);
});

test("GET /api/contact handles empty results, invalid page numbers, and combined filters", async () => {
  const emptyRes = await fetch(`${baseUrl}/api/contact`);
  assert.equal(emptyRes.status, 200);
  assert.deepEqual(await emptyRes.json(), []);

  await db.contacts.bulkCreate([
    { first_name: "A1", last_name: "L", email: "match1@example.com", phone: "1", message: "M" },
    { first_name: "A2", last_name: "L", email: "match2@example.com", phone: "2", message: "M" },
    { first_name: "A3", last_name: "L", email: "match3@example.com", phone: "3", message: "M" },
    { first_name: "B1", last_name: "L", email: "other@example.com", phone: "4", message: "M" }
  ]);

  const noMatchRes = await fetch(`${baseUrl}/api/contact?email=nonexistent`);
  assert.equal(noMatchRes.status, 200);
  assert.deepEqual(await noMatchRes.json(), []);

  const prevLimit = process.env.LIST_PER_PAGE;
  process.env.LIST_PER_PAGE = "2";
  try {
    const combinedRes = await fetch(`${baseUrl}/api/contact?email=match&page=2`);
    assert.equal(combinedRes.status, 200);
    const combined = await combinedRes.json();
    assert.equal(combined.length, 1);
    assert.equal(combined[0].email, "match3@example.com");

    const invalidPageRes = await fetch(`${baseUrl}/api/contact?page=-5`);
    assert.equal(invalidPageRes.status, 200);
    assert.equal((await invalidPageRes.json()).length, 2);

    const nanPageRes = await fetch(`${baseUrl}/api/contact?page=abc`);
    assert.equal(nanPageRes.status, 200);
    assert.equal((await nanPageRes.json()).length, 2);

    const outOfRangeRes = await fetch(`${baseUrl}/api/contact?page=99`);
    assert.equal(outOfRangeRes.status, 200);
    assert.deepEqual(await outOfRangeRes.json(), []);
  } finally {
    if (prevLimit === undefined) delete process.env.LIST_PER_PAGE;
    else process.env.LIST_PER_PAGE = prevLimit;
  }
});

test("POST and GET /api/contact return 500 when database operations fail", async () => {
  const origCreate = db.contacts.create;
  const origFindAll = db.contacts.findAll;

  db.contacts.create = async () => {
    throw new Error("Simulated create failure");
  };
  try {
    const postRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: "Ana",
        last_name: "Perez",
        email: "ana@example.com",
        phone: "999",
        message: "Hola"
      })
    });
    assert.equal(postRes.status, 500);
    const postBody = await postRes.json();
    assert.equal(postBody.message, "Simulated create failure");
  } finally {
    db.contacts.create = origCreate;
  }

  db.contacts.findAll = async () => {
    throw new Error("Simulated findAll failure");
  };
  try {
    const getRes = await fetch(`${baseUrl}/api/contact`);
    assert.equal(getRes.status, 500);
    const getBody = await getRes.json();
    assert.equal(getBody.message, "Simulated findAll failure");
  } finally {
    db.contacts.findAll = origFindAll;
  }
});

test("Contact model enforces non-null fields at the database level", async () => {
  await assert.rejects(
    () => db.contacts.create({ first_name: "Ana" }),
    /notNull Violation/
  );
});
