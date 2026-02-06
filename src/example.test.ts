import { describe, it } from "node:test";
import assert from "node:assert";
import { add, throwError } from "./example.js";

it("can sum numbers", () => {
  const actual = add(1, 2);
  const expected = 3;

  assert.strictEqual(actual, expected);
});

it("can handle errors", () => {
  // by error type (Error is of type ErrorConstructor)
  assert.throws(() => throwError("test error"), Error);

  // with message assertion
  assert.throws(() => throwError("test error"), Error, "test error");
});

// Bonus! Golang insipred
describe("table tests", () => {
  const testCases = [
    { name: "positive numbers", a: 1, b: 2, expected: 3 },
    { name: "double infinity", a: Infinity, b: Infinity, expected: Infinity },
    { name: "subtract self", a: -Infinity, b: Infinity, expected: NaN },
    { name: "IEEE 754 :)", a: 0.1, b: 0.2, expected: 0.30000000000000004 },
  ];

  testCases.forEach(({ name, a, b, expected }) => {
    it(name, () => {
      const result = add(a, b);
      assert.strictEqual(
        result,
        expected,
        `Expected add(${a}, ${b}) to equal ${expected}, got ${result}`,
      );
    });
  });
});
