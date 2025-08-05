const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const configPath = path.resolve(__dirname, "../app/config/db.config.js");

function loadFreshConfig() {
  delete require.cache[configPath];
  return require(configPath);
}

const ENV_KEYS = [
  "DB_DIALECT",
  "DB_HOST",
  "DB_PORT",
  "DB_USER",
  "DB_PASSWORD",
  "DB_SCHEMA",
  "DB_STORAGE"
];

test("db.config returns expected defaults when env vars are unset", () => {
  const saved = {};
  for (const key of ENV_KEYS) {
    saved[key] = process.env[key];
    delete process.env[key];
  }

  try {
    const config = loadFreshConfig();
    assert.equal(config.HOST, "localhost");
    assert.equal(config.PORT, "3308");
    assert.equal(config.USER, "root");
    assert.equal(config.PASSWORD, "");
    assert.equal(config.DB, "senqay");
    assert.equal(config.dialect, "mysql");
    assert.equal(config.storage, "./database.sqlite");
    assert.deepEqual(config.pool, {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    });
  } finally {
    for (const key of ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
    delete require.cache[configPath];
  }
});

test("db.config reads overrides from environment variables", () => {
  const saved = {};
  for (const key of ENV_KEYS) {
    saved[key] = process.env[key];
  }

  process.env.DB_DIALECT = "sqlite";
  process.env.DB_HOST = "127.0.0.1";
  process.env.DB_PORT = "3306";
  process.env.DB_USER = "tester";
  process.env.DB_PASSWORD = "secret";
  process.env.DB_SCHEMA = "test_db";
  process.env.DB_STORAGE = ":memory:";

  try {
    const config = loadFreshConfig();
    assert.equal(config.dialect, "sqlite");
    assert.equal(config.HOST, "127.0.0.1");
    assert.equal(config.PORT, "3306");
    assert.equal(config.USER, "tester");
    assert.equal(config.PASSWORD, "secret");
    assert.equal(config.DB, "test_db");
    assert.equal(config.storage, ":memory:");
  } finally {
    for (const key of ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
    delete require.cache[configPath];
  }
});
