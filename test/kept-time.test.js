const assert = require("node:assert/strict");

const { assertKeptTime } = require("#built/tests/support");

const ASKED = 1_790_000_000_000;
const HOUR = 60 * 60 * 1000;

describe("assertKeptTime", () => {
  it("accepts a provider that keeps the second", () => {
    assertKeptTime(ASKED, ASKED, "trialEnd");
  });

  it("accepts a provider that rounds up to a day, a 25-hour one included", () => {
    assertKeptTime(ASKED + 9 * HOUR, ASKED, "trialEnd");
    assertKeptTime(ASKED + 25 * HOUR - 1000, ASKED, "trialEnd");
  });

  it("refuses an earlier time, which charges before the payer agreed to", () => {
    assert.throws(() => assertKeptTime(ASKED - 1000, ASKED, "trialEnd"));
  });

  it("refuses a time a day or more later, or none", () => {
    assert.throws(() => assertKeptTime(ASKED + 25 * HOUR, ASKED, "trialEnd"));
    assert.throws(() => assertKeptTime(undefined, ASKED, "trialEnd"));
  });
});
