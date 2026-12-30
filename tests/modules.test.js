import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { MODULES } from "../data/modules.js";

const root = new URL("../", import.meta.url);
const lessons = MODULES.flatMap((module) => module.lessons);

test("every lesson points to a file", () => {
  for (const lesson of lessons) {
    assert.ok(existsSync(new URL(lesson.path, root)), `${lesson.path} does not exist`);
  }
});

test("lesson ids are unique, because the address uses them", () => {
  const ids = lessons.map((lesson) => lesson.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("every notes file is in the app", () => {
  const listed = new Set(lessons.map((lesson) => lesson.path));
  const files = readdirSync(new URL("docs/", root), { recursive: true })
    .map((file) => `docs/${file.replaceAll("\\", "/")}`)
    .filter((file) => file.endsWith(".md"));
  assert.deepEqual(files.filter((file) => !listed.has(file)), []);
});
