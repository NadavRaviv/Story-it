/**
 * Local checks for the Netlify adapter. No network, no database, no secrets.
 * Run: npm run verify:netlify
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import express from "express";

process.env.DATABASE_URL ??= "postgres://storyit:storyit@127.0.0.1:1/storyit";
process.env.NETLIFY = "true";
delete process.env.AWS_LAMBDA_FUNCTION_NAME;
delete process.env.LAMBDA_TASK_ROOT;
delete process.env.OPENAI_API_KEY;
delete process.env.OPENAI_BASE_URL;
delete process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
delete process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;

type MountedRoute = { path: string; methods: string[] };
type RouteLayer = { route?: { path: string; methods: Record<string, boolean> } };

async function main() {
const { normalizeApiPath, createExpressHandler } = await import("../server/express-adapter");
const { resolveOpenAIConfig } = await import("../server/openai");
const { createPoolConfig, isNetlifyRuntime, pool } = await import("../server/db");
const { createNetlifyApp } = await import("../server/netlify-app");
const { netlifyApiPaths } = await import("../server/api-paths");

function fail(message: string): never {
  throw new Error(message);
}

assert.equal(normalizeApiPath("/api/books/3/generate"), "/api/books/3/generate");
assert.equal(normalizeApiPath("/.netlify/functions/api/books/3"), "/api/books/3");
assert.equal(normalizeApiPath("/.netlify/functions/api"), "/api");

assert.throws(() => resolveOpenAIConfig(), /OPENAI_API_KEY/);

process.env.AI_INTEGRATIONS_OPENAI_API_KEY = "sk-legacy";
process.env.AI_INTEGRATIONS_OPENAI_BASE_URL = "https://replit.example/v1";
process.env.OPENAI_BASE_URL = "https://openai.example/v1";
let config = resolveOpenAIConfig();
assert.equal(config.apiKey, "sk-legacy");
assert.equal(config.baseURL, "https://replit.example/v1");

process.env.OPENAI_API_KEY = "sk-preferred";
config = resolveOpenAIConfig();
assert.equal(config.apiKey, "sk-preferred");
assert.equal(config.baseURL, "https://openai.example/v1");

delete process.env.OPENAI_BASE_URL;
config = resolveOpenAIConfig();
assert.equal(config.apiKey, "sk-preferred");
assert.equal(config.baseURL, undefined);
delete process.env.OPENAI_API_KEY;
delete process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
delete process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;

assert.equal(isNetlifyRuntime(), true);
const livePool = pool as unknown as {
  options: { max: number; allowExitOnIdle: boolean; connectionTimeoutMillis: number };
};
assert.equal(livePool.options.max, 1);
assert.equal(livePool.options.allowExitOnIdle, true);
assert.equal(livePool.options.connectionTimeoutMillis, 10_000);

const savedNetlify = process.env.NETLIFY;
delete process.env.NETLIFY;
assert.equal(isNetlifyRuntime(), false);
const replitConfig = createPoolConfig("postgres://example");
assert.equal(replitConfig.max, 10);
assert.equal(replitConfig.allowExitOnIdle, false);
assert.equal(replitConfig.connectionTimeoutMillis, 0);
process.env.NETLIFY = savedNetlify;

const stub = express();
stub.use(express.json());
stub.get("/api/books/:id", (req, res) => {
  res.json({ id: req.params.id, q: req.query.lang ?? null });
});
stub.post("/api/echo", (req, res) => {
  res.json(req.body);
});
stub.delete("/api/ideas/:ideaId", (_req, res) => {
  res.status(204).end();
});
stub.post("/api/kids/tts", (_req, res) => {
  const bytes = Buffer.from([0xff, 0xfb, 0x90, 0x00, 0x00, 0xc0]);
  res.setHeader("Content-Type", "audio/mpeg");
  res.send(bytes);
});

const handle = createExpressHandler(stub);

const getRes = await handle(
  new Request("https://story-it.example/.netlify/functions/api/books/7?lang=%D7%A1%D7%99%D7%A4%D7%95%D7%A8"),
);
assert.equal(getRes.status, 200);
assert.deepEqual(await getRes.json(), { id: "7", q: "סיפור" });

const postRes = await handle(
  new Request("https://story-it.example/api/echo", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "סיפור" }),
  }),
);
assert.equal(postRes.status, 200);
assert.deepEqual(await postRes.json(), { title: "סיפור" });

const emptyRes = await handle(
  new Request("https://story-it.example/api/ideas/4", { method: "DELETE" }),
);
assert.equal(emptyRes.status, 204);
assert.equal(await emptyRes.text(), "");

const audioRes = await handle(
  new Request("https://story-it.example/api/kids/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "hello" }),
  }),
);
assert.equal(audioRes.status, 200);
assert.equal(audioRes.headers.get("content-type"), "audio/mpeg");
const audioBytes = Buffer.from(await audioRes.arrayBuffer());
assert.deepEqual(Array.from(audioBytes), [0xff, 0xfb, 0x90, 0x00, 0x00, 0xc0]);

const app = createNetlifyApp();
const router = app as express.Express & {
  _router?: { stack: RouteLayer[] };
  router?: { stack: RouteLayer[] };
};
const stack = router._router?.stack ?? router.router?.stack;

if (!stack) fail("Express router stack was not found");

const mounted: MountedRoute[] = stack
  .filter((layer: RouteLayer) => layer.route)
  .map((layer: RouteLayer) => ({
    path: layer.route!.path,
    methods: Object.entries(layer.route!.methods)
      .filter(([, on]) => on)
      .map(([method]) => method.toUpperCase())
      .sort(),
  }));

const expected: Array<{ path: string; methods: string[] }> = [
  { path: "/api/books", methods: ["GET"] },
  { path: "/api/books/:id", methods: ["GET"] },
  { path: "/api/books", methods: ["POST"] },
  { path: "/api/books/:id", methods: ["PUT"] },
  { path: "/api/books/:id", methods: ["DELETE"] },
  { path: "/api/books/:id/generate", methods: ["POST"] },
  { path: "/api/books/:id/ideas", methods: ["POST"] },
  { path: "/api/ideas/:ideaId", methods: ["DELETE"] },
  { path: "/api/kids/generate", methods: ["POST"] },
  { path: "/api/kids/tts", methods: ["POST"] },
];

for (const route of expected) {
  const found = mounted.some(
    (item: MountedRoute) =>
      item.path === route.path && route.methods.every((method) => item.methods.includes(method)),
  );
  if (!found) {
    fail(`Missing ${route.methods.join(",")} ${route.path}. Mounted: ${JSON.stringify(mounted)}`);
  }
}

for (const path of netlifyApiPaths) {
  if (!mounted.some((item: MountedRoute) => item.path === path)) {
    fail(`netlifyApiPaths entry ${path} is not mounted`);
  }
}

const functionSource = readFileSync("netlify/functions/api.mts", "utf8");
const pathBlock = functionSource.match(/path:\s*\[([\s\S]*?)\]/);
if (!pathBlock) fail("Could not find a literal path array in netlify/functions/api.mts");
const literalPaths = Array.from(pathBlock[1].matchAll(/"([^"]+)"/g), (match) => match[1]);
assert.deepEqual(literalPaths, [...netlifyApiPaths]);
if (functionSource.includes("...netlifyApiPaths")) {
  fail("Function config path must be string literals; Netlify does not evaluate spreads");
}

if (mounted.some((item: MountedRoute) => item.path.startsWith("/api/conversations"))) {
  fail("Chat routes were mounted on the Netlify app");
}

const api = createExpressHandler(app);

const missingFields = await api(
  new Request("https://story-it.example/api/kids/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ hero: "Luna" }),
  }),
);
assert.equal(missingFields.status, 400);
assert.equal((await missingFields.json()).message, "Missing required fields");

const missingAudio = await api(
  new Request("https://story-it.example/api/kids/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  }),
);
assert.equal(missingAudio.status, 400);
assert.equal((await missingAudio.json()).message, "No text provided");

const badGenerate = await api(
  new Request("https://story-it.example/api/books/1/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ wordCount: 1 }),
  }),
);
assert.equal(badGenerate.status, 400);

const badBook = await api(
  new Request("https://story-it.example/api/books", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: 12 }),
  }),
);
assert.equal(badBook.status, 400);

const badIdea = await api(
  new Request("https://story-it.example/api/books/1/ideas", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ category: "nope", content: "x" }),
  }),
);
assert.equal(badIdea.status, 400);

const chat = await api(new Request("https://story-it.example/api/conversations"));
assert.equal(chat.status, 404);

await pool.end();
console.log("verify:netlify ok");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
