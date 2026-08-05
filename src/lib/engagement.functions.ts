import { createServerFn } from "@tanstack/react-start";
import {
  contactMessageSchema,
  newsletterSchema,
  voteNotifySchema,
} from "./engagement-schema";

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => newsletterSchema.parse(data))
  .handler(async ({ data }) => {
    const { subscribeNewsletterImpl } = await import("./engagement.server");
    return subscribeNewsletterImpl(data);
  });

export const joinVoteNotifyList = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => voteNotifySchema.parse(data))
  .handler(async ({ data }) => {
    const { joinVoteNotifyImpl } = await import("./engagement.server");
    return joinVoteNotifyImpl(data);
  });

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    const { submitContactImpl } = await import("./engagement.server");
    return submitContactImpl(data);
  });
