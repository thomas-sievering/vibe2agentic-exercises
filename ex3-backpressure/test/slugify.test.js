import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.js";

test("lowercases and hyphenates words", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("trims surrounding whitespace", () => {
  assert.equal(slugify("  Hello World  "), "hello-world");
});

test("collapses repeated separators", () => {
  assert.equal(slugify("a   b---c"), "a-b-c");
});

test("strips non-alphanumeric characters", () => {
  assert.equal(slugify("Wow! Agentic? Engineering."), "wow-agentic-engineering");
});

test("no leading or trailing hyphens", () => {
  assert.equal(slugify("--Hello--"), "hello");
});

test("blank input yields empty string", () => {
  assert.equal(slugify("   "), "");
});
