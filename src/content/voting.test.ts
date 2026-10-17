import { describe, expect, it } from "vitest";
import { OFFICIAL_VOTING_URL, VOTING_LINK_PROPS } from "./voting";

describe("official Seagull voting", () => {
  it("preserves the exact official band destination", () => {
    expect(OFFICIAL_VOTING_URL).toBe("https://vote.carnivalcalabar.crossriverstate.gov.ng/bands/a8b00d03-c89c-47d9-a54d-9c9d93b895f9");
    expect(VOTING_LINK_PROPS.href).toBe(OFFICIAL_VOTING_URL);
  });
  it("keeps the Seagull website open in a separate tab safely", () => {
    expect(VOTING_LINK_PROPS.target).toBe("_blank");
    expect(VOTING_LINK_PROPS.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
  });
});