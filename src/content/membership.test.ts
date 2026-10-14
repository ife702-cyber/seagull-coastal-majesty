import { test } from "node:test";
import assert from "node:assert/strict";
import { MEMBERSHIP_COUNT, MEMBERSHIP_LABEL } from "./membership";

test("the verified Seagull membership count is 5,000+", () => {
  assert.equal(MEMBERSHIP_COUNT, 5000);
  assert.equal(MEMBERSHIP_LABEL, "5,000+");
});
