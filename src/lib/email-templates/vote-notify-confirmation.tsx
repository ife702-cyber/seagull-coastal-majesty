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
  name?: string;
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

const Email = ({ name }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We will alert you the moment Carnival voting opens.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Seagull Band</Text>
        <Heading style={heading}>You will be the first to know.</Heading>
        <Text style={paragraph}>
          {name ? `Dear ${name},` : "Hello,"} thank you for standing with Seagull Band. You are now
          on our voting alert list.
        </Text>
        <Text style={paragraph}>
          The moment official Carnival Calabar voting opens, we will email you with the direct link
          and clear instructions on how to cast your vote for Seagull Band.
        </Text>
        <Text style={paragraph}>
          A reminder: all votes are cast on the official carnival platform. Seagull Band never
          collects votes or vote payments directly.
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
  subject: "You are on the Seagull Band voting alert list",
  displayName: "Vote notify confirmation",
  previewData: { name: "Emem" },
} satisfies TemplateEntry;
