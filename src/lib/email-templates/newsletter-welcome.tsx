import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props {
  email?: string;
}

const main = { backgroundColor: "#ffffff", fontFamily: "Georgia, 'Times New Roman', serif" };
const container = { maxWidth: "560px", margin: "0 auto", padding: "32px 28px" };
const brand = {
  color: "#8B1E2D",
  fontSize: "13px",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px",
  fontFamily: "Arial, sans-serif",
};
const heading = { color: "#8B1E2D", fontSize: "28px", lineHeight: "1.2", margin: "0 0 16px" };
const paragraph = { color: "#2F3437", fontSize: "16px", lineHeight: "1.65", margin: "0 0 16px" };
const hr = { borderColor: "#E7E1D9", margin: "28px 0" };
const footer = { color: "#6B6560", fontSize: "13px", lineHeight: "1.6", margin: 0 };

const Email = ({ email }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>You are subscribed to Seagull Band updates.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Seagull Band</Text>
        <Heading style={heading}>You are on the list.</Heading>
        <Text style={paragraph}>
          Thank you for subscribing{email ? ` with ${email}` : ""}. You will be among the first to
          receive updates on our events, performances, rehearsals and newsletters.
        </Text>
        <Text style={paragraph}>
          Expect studio updates, the Seagull season calendar and early news from the road to
          Carnival Calabar, sent once a month, never more.
        </Text>
        <Hr style={hr} />
        <Text style={footer}>
          Seagull Band, Calabar, Cross River State, Nigeria.
          <br />
          info@seagullband.org
        </Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Welcome to Seagull Band updates",
  displayName: "Newsletter welcome",
  previewData: { email: "supporter@example.com" },
} satisfies TemplateEntry;
