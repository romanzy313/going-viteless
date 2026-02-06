import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert";

class Exponentiator {
  constructor(private exponent: number) {}

  doMath(num: number): number {
    return Math.pow(num, this.exponent);
  }
}

describe("with setup", () => {
  let exponentiator: Exponentiator;

  beforeEach(() => {
    exponentiator = new Exponentiator(2);
  });

  afterEach(() => {
    // cleanup if needed
  });

  it("works", () => {
    const result = exponentiator.doMath(8);

    assert.strictEqual(result, 64);
  });
});
