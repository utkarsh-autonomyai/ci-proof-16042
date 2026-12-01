import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase, truncate } from "../src/strings.js";

test("slugify makes a url-safe slug", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
});

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("hello world"), "Hello World");
});

test("truncate leaves text that fits unchanged", () => {
  assert.equal(truncate("hello", 5), "hello");
});

test("truncate leaves text shorter than the limit unchanged", () => {
  assert.equal(truncate("hello", 10), "hello");
});

test("truncate cuts text to the limit with an ellipsis", () => {
  assert.equal(truncate("hello world", 8), "hello w…");
});

test("truncate keeps the ellipsis as the only character when the limit is one", () => {
  assert.equal(truncate("hello", 1), "…");
});

test("truncate returns an empty string when there is no room", () => {
  assert.equal(truncate("hello", 0), "");
});

test("truncate returns an empty string for an empty string", () => {
  assert.equal(truncate("", 5), "");
});
