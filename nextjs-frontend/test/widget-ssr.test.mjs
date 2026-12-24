import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";

function read(path) {
  return readFileSync(new URL("../" + path, import.meta.url), "utf8");
}

function contract(name) {
  return JSON.parse(read("src/app/reactedge/contracts/" + name + ".json"));
}

function page(name) {
  return read(".next/server/app/" + name + ".html").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function escapeText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const menu = contract("megamenu/data");

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return "http://127.0.0.1:" + server.address().port;
}

test("homepage HTML and finder endpoint share the Art Mosaic catalogue", async t => {
  const sellers = [
    { id: "artist-a", name: "A & B", category: "Painting", lat: 50, lng: -2, featured: true },
    { id: "artist-b", name: "Studio B", category: "Ceramics", lat: 51, lng: -1, featured: false },
    { id: "artist-c", name: "Studio C", category: "Art", lat: 52, lng: -1 },
  ];
  let rows = [sellers[0], sellers[0]];
  const api = createServer((request, response) => {
    assert.equal(request.url, "/members?directory=artmosaic");
    response.end(JSON.stringify(rows));
  });
  process.env.MEMBER_API_ORIGIN = await listen(api);
  t.after(() => api.close());
  const app = next({ dev: false });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  const origin = await listen(server);
  t.after(async () => {
    server.close();
    await app.close();
  });

  assert.equal((await fetch(origin + "/api/members")).status, 503);
  const unavailable = await fetch(origin);
  assert.match(await unavailable.text(), /Artist directory unavailable/);
  rows = sellers;
  const members = await fetch(origin + "/api/members?directory=tradehome");
  assert.deepEqual((await members.json()).map(row => row.id), sellers.map(row => row.id));
  const response = await fetch(origin);
  const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal(response.status, 200);
  const nav = html.match(/<nav aria-label="Main">.*?<\/header>/s)?.[0];
  for (const item of menu.flatMap(item => [item, ...item.children])) {
    assert.ok(nav?.includes('href="' + item.url + '"'), item.url);
  }
  assert.equal(contract("sellerfinder").data.sellers, undefined);
  assert.equal(new Set(sellers.map(seller => seller.id)).size, sellers.length);
  for (const { id, name } of sellers) {
    assert.match(id, /^[^|]+$/);
    assert.ok(html.includes(escapeText(name)), name);
  }
  assert.equal(html.match(/class="reactedge-sellerlisting"/g)?.length, 1);
  const featured = html.match(/<section[^>]*aria-labelledby="featured-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(featured?.includes(escapeText(sellers[0].name)));
  assert.ok(!featured?.includes(sellers[1].name));
  assert.ok(!featured?.includes(sellers[2].name));
});

test("contact form renders once with all configured fields", () => {
  const html = page("contact");
  assert.equal(html.match(/data-contact-form=/g)?.length, 1);
  for (const { name } of contract("contactus/default").data.fields) {
    assert.ok(html.includes('data-field-name="' + name + '"'), name);
  }
});

for (const { id, url } of menu.find(item => item.id === "help").children) {
  test(url + " includes its FAQ answers without JavaScript", () => {
    const html = page(url.slice(1));
    const questions = contract("categoryfaq/" + id);
    assert.equal(html.match(/<summary>/g)?.length, questions.length);
    for (const { question, answer } of questions) {
      assert.ok(html.includes(escapeText(question)), question);
      assert.ok(html.includes(escapeText(answer)), answer);
    }
  });
}
