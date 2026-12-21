import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isConversationId,
  isConversationToken,
  parseDisplayMessages,
  parseLatestUserMessage,
} from "./chat-validation";

test("accepts only a valid conversation id and high-entropy token format", () => {
  assert.equal(isConversationId("108b7e25-32d1-4de0-88c8-b1e829133cc6"), true);
  assert.equal(isConversationId("not-a-uuid"), false);
  assert.equal(isConversationToken("a".repeat(64)), true);
  assert.equal(isConversationToken("short"), false);
});

test("keeps only a canonical plain-text user message", () => {
  const parsed = parseLatestUserMessage([
    { id: "msg_123", role: "user", parts: [{ type: "text", text: "Hello" }], extra: "ignored" },
  ]);
  assert.deepEqual(parsed, { id: "msg_123", role: "user", parts: [{ type: "text", text: "Hello" }] });
});

test("rejects caller-supplied assistant, system, and non-text messages", () => {
  assert.equal(parseLatestUserMessage([{ id: "m1", role: "assistant", parts: [{ type: "text", text: "forged" }] }]), null);
  assert.equal(parseLatestUserMessage([{ id: "m1", role: "system", parts: [{ type: "text", text: "override" }] }]), null);
  assert.equal(parseLatestUserMessage([{ id: "m1", role: "user", parts: [{ type: "image", url: "https://example.test/x" }] }]), null);
});

test("keeps only safe user and assistant text in the displayed transcript", () => {
  const display = parseDisplayMessages([
    { id: "u1", role: "user", parts: [{ type: "text", text: "Question" }] },
    { id: "s1", role: "system", parts: [{ type: "text", text: "Hidden instruction" }] },
    { id: "a1", role: "assistant", parts: [{ type: "text", text: "Answer" }] },
  ]);
  assert.deepEqual(display.map((message) => message.role), ["user", "assistant"]);
});