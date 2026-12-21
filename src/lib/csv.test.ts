import { test } from "node:test";
import assert from "node:assert/strict";
import { safeCsvCell } from "./csv";

test("CSV cells escape quotes and preserve ordinary values", () => {
  assert.equal(safeCsvCell('Seagull "Band"'), '"Seagull ""Band"""');
  assert.equal(safeCsvCell(null), '""');
  assert.equal(safeCsvCell("Calabar"), '"Calabar"');
});

test("CSV cells neutralize formula prefixes, including leading whitespace", () => {
  for (const value of ["=1+1", "+SUM(A1:A2)", "-1+2", "@SUM(A1)", "\t=HYPERLINK(1)", "  +1+1"]) {
    assert.equal(safeCsvCell(value).startsWith("\"'"), true, `${JSON.stringify(value)} should be neutralized`);
  }
});