import { createFileRoute } from "@tanstack/react-router";
import { handleChat, loadConversation } from "@/lib/assistant/chat.server";

export const Route = createFileRoute("/api/assistant")({
  server: {
    handlers: {
      POST: ({ request }) => handleChat(request),
      GET: ({ request }) =>
        loadConversation(
          new URL(request.url).searchParams.get("id") ?? "",
          request.headers.get("x-seagull-conversation-token") ?? "",
        ),
    },
  },
});
