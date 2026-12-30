// Links in the notes are written for GitHub. These helpers make the same links work in the app.

export const SECTION_PREFIX = "section-";

/** The anchor that GitHub gives a heading. `seen` counts repeated headings on one page. */
export function headingSlug(text, seen = new Map()) {
  const base = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, "").replaceAll(" ", "-");
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

/** Read "#doc-<lesson id>/<section>". Returns null when the hash is not a lesson. */
export function parseLessonHash(hash) {
  const match = hash.match(/^#doc-([^/]+)(?:\/(.+))?$/);
  if (!match) return null;
  let section = match[2] ?? null;
  try {
    if (section) section = decodeURIComponent(section);
  } catch {
    section = null;
  }
  return { lessonId: match[1], section };
}

export function lessonHash(lessonId, section) {
  return section ? `#doc-${lessonId}/${section}` : `#doc-${lessonId}`;
}

/**
 * Turn a link from a note into a link for the app.
 * `lesson` is the note that contains the link, and `lessons` are all notes.
 */
export function resolveNoteLink(href, lesson, lessons, repositoryUrl) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { href, external: /^https?:/i.test(href) };

  const [path, section] = href.split("#");
  if (!path) return { href: lessonHash(lesson.id, section), external: false };

  const target = new URL(path, `https://notes.invalid/${lesson.path}`).pathname.slice(1);
  const other = lessons.find((item) => item.path === target);
  if (other) return { href: lessonHash(other.id, section), external: false };

  return { href: `${repositoryUrl}/blob/main/${target}${section ? `#${section}` : ""}`, external: true };
}
