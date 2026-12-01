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

test("truncate cuts mid-word when there is no space before the limit", () => {
  assert.equal(truncate("hello", 4), "hel…");
});

test("truncate cuts mid-word when the space sits at the limit, not before it", () => {
  assert.equal(truncate("hello world", 5), "hell…");
});

test("truncate cuts on the last word boundary before the limit", () => {
  assert.equal(truncate("hello world", 8), "hello…");
});

test("truncate keeps the whole word when the limit lands on the space", () => {
  assert.equal(truncate("hello world", 6), "hello…");
});

test("truncate drops the space it cuts on", () => {
  assert.equal(truncate("hello world", 7), "hello…");
});

test("truncate cuts at the last of several spaces", () => {
  assert.equal(truncate("hello  world", 8), "hello…");
});

test("truncate cuts on a word boundary after a single-character word", () => {
  assert.equal(truncate("a bcdef", 4), "a…");
});

test("truncate cuts mid-word when the only space comes first", () => {
  assert.equal(truncate(" hello world", 5), " hel…");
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

test("truncate cuts a string that is one character over the limit", () => {
  assert.equal(truncate("hello!", 5), "hell…");
});

test("truncate counts the ellipsis inside the limit", () => {
  const result = truncate("the quick brown fox", 4);
  assert.equal(result, "the…");
  assert.equal(result.length, 4);
});

test("truncate returns an empty string when the limit is negative", () => {
  assert.equal(truncate("hello", -3), "");
});
