import assert from "node:assert/strict";
import { test } from "node:test";
import { DOMAIN_INFO, PAPERS, TOTAL_QUESTIONS } from "../data/papers.js";

const questions = PAPERS.flatMap((paper) => paper.questions);
const isTrueFalse = (question) => question.opts.length === 2;

test("there are 10 papers with 40 questions each", () => {
  assert.equal(PAPERS.length, 10);
  assert.equal(TOTAL_QUESTIONS, 400);
  for (const paper of PAPERS) assert.equal(paper.questions.length, 40, paper.title);
});

test("question ids follow the paper and the position", () => {
  for (const paper of PAPERS) {
    paper.questions.forEach((question, index) => {
      assert.equal(question.id, `${paper.id}-${index + 1}`);
    });
  }
});

test("every question is complete", () => {
  for (const { id, q, opts, a, exp, domain } of questions) {
    assert.ok(q.trim(), `${id} has no question`);
    assert.ok(exp.trim(), `${id} has no explanation`);
    assert.ok(DOMAIN_INFO[domain], `${id} has an unknown domain`);
    assert.ok(Number.isInteger(a) && a >= 0 && a < opts.length, `${id} has no valid answer`);
    assert.equal(new Set(opts).size, opts.length, `${id} repeats an option`);
  }
});

test("questions have four options, or are True / False", () => {
  for (const question of questions) {
    if (isTrueFalse(question)) assert.deepEqual(question.opts, ["True", "False"], question.id);
    else assert.equal(question.opts.length, 4, question.id);
  }
});

test("no question is asked twice in the same words", () => {
  const seen = new Map();
  for (const { id, q } of questions) {
    const key = q.toLowerCase().replace(/[^a-z0-9]/g, "");
    assert.ok(!seen.has(key), `${id} repeats ${seen.get(key)}`);
    seen.set(key, id);
  }
});

test("each paper follows the weights in the exam guide", () => {
  for (const paper of PAPERS) {
    for (const [domain, info] of Object.entries(DOMAIN_INFO)) {
      const [low, high] = info.weight.match(/\d+/g).map(Number);
      const count = paper.questions.filter((question) => question.domain === Number(domain)).length;
      const share = (count / paper.questions.length) * 100;
      // Two questions of tolerance: a paper has only 40.
      assert.ok(share >= low - 5 && share <= high + 5, `${paper.title}, ${info.label}: ${share}%`);
    }
  }
});

test("the correct answer is spread over the four positions", () => {
  for (const paper of PAPERS) {
    const four = paper.questions.filter((question) => !isTrueFalse(question));
    for (const position of [0, 1, 2, 3]) {
      const share = four.filter((question) => question.a === position).length / four.length;
      assert.ok(share >= 0.15 && share <= 0.35, `${paper.title}, option ${"ABCD"[position]}: ${share}`);
    }
  }
});

test("questions do not ask about retired services or old names", () => {
  // Explanations may still mention an old name, to help readers who know it.
  const old = /TCO Calculator|Azure Blueprints|unmanaged disk|Azure AD\b|Azure Active Directory|Log Analytics agent|DDoS Protection Standard|Azure Stack|Azure CDN|Azure File Storage|PowerShell Core|Azure Security Center|Azure Security Benchmark/i;
  for (const { id, q, opts } of questions) {
    for (const text of [q, ...opts]) assert.doesNotMatch(text, old, id);
  }
});
