import { createFileRoute } from "@tanstack/react-router";
import { registerConversation } from "@/lib/assistant/chat.server";

export const Route = createFileRoute("/api/assistant/conversation")({
  server: {
    handlers: {
      POST: ({ request }) => registerConversation(request),
    },
  },
});