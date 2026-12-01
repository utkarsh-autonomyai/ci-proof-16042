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

test("truncate leaves text shorter than maxLength unchanged", () => {
  assert.equal(truncate("hi", 5), "hi");
});

test("truncate cuts long text to maxLength ending in an ellipsis", () => {
  assert.equal(truncate("hello world", 8), "hello w…");
});

test("truncate replaces only the last character with the ellipsis", () => {
  assert.equal(truncate("hello", 1), "…");
});

test("truncate returns an empty string when maxLength is zero", () => {
  assert.equal(truncate("hello", 0), "");
});
