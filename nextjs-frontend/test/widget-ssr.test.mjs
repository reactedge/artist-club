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

test("homepage HTML and members endpoint share the Art Mosaic catalogue", async t => {
  const sellers = [
    { id: "artist-a", name: "A & B", category: "Painting", verified: true, lat: 50, lng: -2 },
    { id: "artist-b", name: "Studio B", category: "Ceramics", lat: 51, lng: -1 },
    { id: "artist-c", name: "Studio C", category: "Glass", verified: false, lat: 52, lng: -1 },
  ];
  let rows = [sellers[0], sellers[0]];
  const api = createServer((request, response) => {
    assert.equal(request.url, "/members?directory=artmosaic");
    response.end(JSON.stringify(rows));
  });
  process.env.NEXT_PUBLIC_SELLERFINDER_URL = (await listen(api)) + "/members?directory=artmosaic";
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
  const cards = html.match(/<li class="sellerCard">.*?<\/li>/gs) ?? [];
  assert.deepEqual(
    cards.map((card) => card.includes("Not verified")),
    [false, true, true],
  );
  assert.equal(html.match(/class="reactedge-sellerlisting"/g)?.length, 1);
  for (const [i, seller] of sellers.entries()) {
    assert.ok(cards[i].includes(`href="/report?artist=${seller.id}"`));
    assert.ok(cards[i].includes(`href="/claim?artist=${seller.id}"`));
  }
  const report = await fetch(origin + "/report?artist=artist-a");
  const form = (await report.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(form, /Business name<input[^>]*readOnly=""[^>]*value="A &amp; B"/i);
  assert.match(form, /data-contact-form/);
  for (const reason of [
    "Incorrect business information",
    "Business no longer trading",
    "Request removal of this listing",
    "Other issue",
  ]) {
    assert.ok(form.includes(reason));
  }
  assert.doesNotMatch(form, /type="checkbox"|Business owner/);
  const claim = await fetch(origin + "/claim?artist=artist-a");
  const claimForm = (await claim.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(claimForm, /Business name<input[^>]*value="A &amp; B"/);
  assert.match(claimForm, /Business owner/);
  assert.match(claimForm, /Authorised representative/);
  assert.match(claimForm, /type="checkbox"[^>]*required/);
  assert.match(
    claimForm,
    /<option[^>]*>I confirm that I am authorised to represent this business\.<\/option>/,
  );
  assert.match(claimForm, /I confirm that I am authorised to represent this business\.<\/label>/);
  assert.doesNotMatch(claimForm, /Incorrect business information/);
  const missing = await fetch(origin + "/report?artist=missing");
  assert.doesNotMatch(await missing.text(), /data-contact-form/);

  let submitted;
  const inbox = createServer(async (request, response) => {
    let body = "";
    for await (const chunk of request) body += chunk;
    submitted = JSON.parse(body);
    response.end("{}");
  });
  const previousEndpoint = process.env.CONTACT_MESSAGE_SERVICE_URL;
  process.env.CONTACT_MESSAGE_SERVICE_URL = await listen(inbox);
  t.after(() => {
    inbox.close();
    if (previousEndpoint === undefined) delete process.env.CONTACT_MESSAGE_SERVICE_URL;
    else process.env.CONTACT_MESSAGE_SERVICE_URL = previousEndpoint;
  });
  const submit = (id, category = "report-closed", fields = {}) =>
    fetch(origin + "/api/send/message?artist=" + id, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category,
        fields: { ...fields, artistName: "Wrong name", message: "Closed" },
      }),
    });
  assert.equal((await submit("missing")).status, 404);
  assert.equal(submitted, undefined);
  assert.equal((await submit(sellers[0].id)).status, 204);
  assert.deepEqual(submitted.fields, {
    artistName: "A & B",
    artistId: sellers[0].id,
    message: "Closed",
  });

  assert.equal((await submit(sellers[1].id, "claim-owner", { authorised: "true" })).status, 204);
  assert.deepEqual(submitted.fields, {
    artistName: "Studio B",
    artistId: sellers[1].id,
    message: "Closed",
    authorised: "true",
  });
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
