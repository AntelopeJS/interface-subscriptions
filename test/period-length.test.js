const assert = require("node:assert/strict");

const { assertPeriodLength } = require("#built/tests/support");

const START = 1_790_000_000_000;
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/** @param {number} length */
const lasting = (length) => ({
  currentPeriodStart: START,
  currentPeriodEnd: START + length,
});

describe("assertPeriodLength", () => {
  it("accepts a month between local midnights that holds the autumn clock change", () => {
    assertPeriodLength(lasting(31 * DAY + HOUR), 1);
  });

  it("refuses a month longer than that", () => {
    assert.throws(() => assertPeriodLength(lasting(31 * DAY + HOUR + 1000), 1));
  });
});
