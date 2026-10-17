import { test } from "node:test";
import assert from "node:assert/strict";
import { OFFICIAL_VOTING_URL, VOTING_LINK_PROPS } from "./voting";

test("preserves the exact official Seagull band destination", () => {
  assert.equal(OFFICIAL_VOTING_URL, "https://vote.carnivalcalabar.crossriverstate.gov.ng/bands/a8b00d03-c89c-47d9-a54d-9c9d93b895f9");
  assert.equal(VOTING_LINK_PROPS.href, OFFICIAL_VOTING_URL);
});

test("keeps the Seagull website open in a separate tab safely", () => {
  assert.equal(VOTING_LINK_PROPS.target, "_blank");
  assert.equal(VOTING_LINK_PROPS.rel, "noopener noreferrer");
});