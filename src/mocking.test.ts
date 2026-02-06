import { it, mock } from "node:test";
import assert from "node:assert";

function functionRunner(fn: (arg: string, date: Date) => void) {
  const now = new Date();
  return {
    run: (arg: string) => fn(arg, now),
  };
}

it("can mock functions", () => {
  const mockFn = mock.fn();
  mock.timers.enable({ now: new Date("2000-01-01T00:02:02Z"), apis: ["Date"] });

  const runner = functionRunner(mockFn);
  runner.run("test");

  assert.strictEqual(mockFn.mock.calls.length, 1);
  assert.deepStrictEqual(mockFn.mock.calls[0]?.arguments, [
    "test",
    new Date("2000-01-01T00:02:02Z"),
  ]);

  // reseting after it not needed in node
  // mock.timers.reset()
});
