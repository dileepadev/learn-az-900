import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { MODULES } from "../data/modules.js";
import { headingSlug, lessonHash, parseLessonHash, resolveNoteLink } from "../lib/links.js";

const REPOSITORY = "https://github.com/dileepadev/learn-az-900";
const lessons = MODULES.flatMap((module) => module.lessons);
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function sectionsOf(lesson) {
  const seen = new Map();
  const text = read(lesson.path).replace(/^```[\s\S]*?^```/gm, "");
  return new Set(
    [...text.matchAll(/^#{1,6} +(.+)$/gm)].map(([, heading]) => {
      const plain = heading.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "");
      return headingSlug(plain, seen);
    }),
  );
}

test("headings get the same anchors as on GitHub", () => {
  const seen = new Map();
  assert.equal(headingSlug("Compute & Networking", seen), "compute--networking");
  assert.equal(headingSlug("What's new?", seen), "whats-new");
  assert.equal(headingSlug("Read More", seen), "read-more");
  assert.equal(headingSlug("Read More", seen), "read-more-1");
});

test("lesson hashes can be read back", () => {
  assert.deepEqual(parseLessonHash("#doc-1-cloud-computing"), { lessonId: "1-cloud-computing", section: null });
  assert.deepEqual(parseLessonHash(lessonHash("a", "read-more")), { lessonId: "a", section: "read-more" });
  assert.deepEqual(parseLessonHash("#doc-a/%E0%A4%A"), { lessonId: "a", section: null });
  assert.equal(parseLessonHash("#practice"), null);
});

test("links from the notes open in the right place", () => {
  const [first, second] = lessons;
  const resolve = (href) => resolveNoteLink(href, first, lessons, REPOSITORY);
  assert.deepEqual(resolve("#read-more"), { href: `#doc-${first.id}/read-more`, external: false });
  assert.deepEqual(resolve(`./${second.path.split("/").pop()}`), { href: `#doc-${second.id}`, external: false });
  assert.deepEqual(resolve("https://learn.microsoft.com/"), { href: "https://learn.microsoft.com/", external: true });
  assert.deepEqual(resolve("mailto:a@example.com"), { href: "mailto:a@example.com", external: false });
  assert.deepEqual(resolve("../../README.md#license"), { href: `${REPOSITORY}/blob/main/README.md#license`, external: true });
});

test("every link inside the notes leads to a lesson and a section that exist", () => {
  const sections = new Map(lessons.map((lesson) => [lesson.id, sectionsOf(lesson)]));
  let checked = 0;
  for (const lesson of lessons) {
    for (const [, href] of read(lesson.path).matchAll(/\]\(([^)\s]+)\)/g)) {
      const link = resolveNoteLink(href, lesson, lessons, REPOSITORY);
      if (link.external) continue;
      const target = parseLessonHash(link.href);
      assert.ok(target && sections.has(target.lessonId), `${lesson.path}: ${href}`);
      if (target.section) assert.ok(sections.get(target.lessonId).has(target.section), `${lesson.path}: ${href}`);
      checked += 1;
    }
  }
  assert.ok(checked > 100, `only ${checked} links checked`);
});
