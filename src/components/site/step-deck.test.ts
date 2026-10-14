import { test } from "node:test";
import assert from "node:assert/strict";
import { nextStepIndex } from "./step-deck";

test("the eight registration cards cycle in order and loop from 08 to 01", () => {
  let active = 0;
  const visited = [];
  for (let i = 0; i < 16; i++) {
    visited.push(active + 1);
    active = nextStepIndex(active, 8);
  }
  assert.deepEqual(visited, [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(active, 0);
});