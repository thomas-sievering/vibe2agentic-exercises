import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { add, isPalindrome, fizzbuzz } from "../src/tasks.js";

describe("add", () => {
  test("adds two numbers", () => assert.equal(add(2, 3), 5));
  test("handles negatives", () => assert.equal(add(-4, 1), -3));
});

describe("isPalindrome", () => {
  test("true for a palindrome", () => assert.equal(isPalindrome("level"), true));
  test("ignores case and spaces", () => assert.equal(isPalindrome("Never odd or even"), true));
  test("false for a non-palindrome", () => assert.equal(isPalindrome("agentic"), false));
});

describe("fizzbuzz", () => {
  test("returns 1..n as strings with Fizz and Buzz", () => {
    assert.deepEqual(fizzbuzz(5), ["1", "2", "Fizz", "4", "Buzz"]);
  });
  test("FizzBuzz on multiples of 15", () => {
    assert.equal(fizzbuzz(15)[14], "FizzBuzz");
  });
});
