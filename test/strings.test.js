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
  assert.equal(truncate("helloworld", 8), "hellowo…");
});

test("truncate replaces only the last character with the ellipsis", () => {
  assert.equal(truncate("hello", 1), "…");
});

test("truncate returns an empty string when maxLength is zero", () => {
  assert.equal(truncate("hello", 0), "");
});

test("truncate returns an empty string when maxLength is negative", () => {
  assert.equal(truncate("hello", -3), "");
});

test("truncate leaves a single character unchanged when maxLength is one", () => {
  assert.equal(truncate("a", 1), "a");
});

test("truncate cuts text that is one character over maxLength", () => {
  assert.equal(truncate("abcd", 3), "ab…");
});

test("truncate cuts at the last space before the limit", () => {
  assert.equal(truncate("hello world", 8), "hello…");
});

test("truncate cuts at a space that sits just inside the limit", () => {
  assert.equal(truncate("hello world", 7), "hello…");
});

test("truncate leaves no trailing space before the ellipsis", () => {
  assert.equal(truncate("hello  world", 8), "hello…");
});

test("truncate cuts mid-word when the only space is the first character", () => {
  assert.equal(truncate(" hello", 5), " hel…");
});
