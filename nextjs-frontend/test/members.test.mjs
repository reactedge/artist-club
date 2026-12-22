import assert from "node:assert/strict";
import { mkdtemp, mkdir, rename, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readMembers } from "../src/app/directory/data/readMembers.ts";

test("each read follows the link after atomic publication", async t => {
  const root = await mkdtemp(join(tmpdir(), "directory-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "runtime-data"));
  const file = join(root, "published.json");
  await symlink(file, join(root, "runtime-data/member.json"));
  await assert.rejects(readMembers(root), { code: "ENOENT" });
  const row = { id: "sample", name: "Sample", category: "Craft", lat: 50, lng: -2 };
  await writeFile(file, JSON.stringify([{ ...row, internal: true }]));
  const [first] = await readMembers(root);
  assert.equal(first.name, "Sample");
  assert.ok(!("internal" in first));
  await writeFile(file + ".tmp", JSON.stringify([{ ...row, name: "Updated" }]));
  await rename(file + ".tmp", file);
  assert.equal((await readMembers(root))[0].name, "Updated");
  for (const invalid of [[row, row], [{ ...row, id: "bad|key" }], [{ ...row, lat: 91 }], {}]) {
    await writeFile(file, JSON.stringify(invalid));
    await assert.rejects(readMembers(root));
  }
});
