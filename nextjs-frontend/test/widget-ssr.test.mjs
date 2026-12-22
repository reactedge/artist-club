import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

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

test("homepage includes menu links and the full artist catalogue before hydration", async () => {
  const response = await fetch(process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000");
  assert.equal(response.status, 200);
  const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const nav = html.match(/<nav aria-label="Main">.*?<\/header>/s)?.[0];
  for (const item of menu.flatMap(item => [item, ...item.children])) {
    assert.ok(nav?.includes('href="' + item.url + '"'), item.url);
  }
  const sellers = JSON.parse(read("runtime-data/member.json"));
  assert.equal(new Set(sellers.map(seller => seller.id)).size, sellers.length);
  for (const { id, name } of sellers) {
    assert.match(id, /^[^|]+$/);
    assert.ok(html.includes(escapeText(name)), name);
  }
  assert.equal(html.match(/class="reactedge-sellerlisting"/g)?.length, 1);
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
