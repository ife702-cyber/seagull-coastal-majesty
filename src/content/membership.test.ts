import { test } from "node:test";
import assert from "node:assert/strict";
import { MEMBERSHIP_COUNT } from "./membership";

test("the verified Seagull membership count is 500", () => {
  assert.equal(MEMBERSHIP_COUNT, 500);
});