import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const page = read("index.html");

test("the page shows the version from package.json", () => {
  const { version } = JSON.parse(read("package.json"));
  assert.ok(page.includes(`>v${version}<`));
});

test("scripts from other sites have a fixed version and an integrity hash", () => {
  for (const [tag] of page.matchAll(/<script[^>]+src="https:[^>]+>/g)) {
    assert.match(tag, /@\d+\.\d+\.\d+\//, tag);
    assert.match(tag, /integrity="sha384-/, tag);
    assert.match(tag, /crossorigin="anonymous"/, tag);
  }
});
