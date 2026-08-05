import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props {
  name?: string;
  tier?: string;
  amount?: string;
  reference?: string;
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
const panel = {
  backgroundColor: "#FAF8F5",
  border: "1px solid #E7E1D9",
  padding: "20px 22px",
  margin: "24px 0",
};
const label = {
  color: "#8B1E2D",
  fontSize: "11px",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 2px",
  fontFamily: "Arial, sans-serif",
};
const value = { color: "#2F3437", fontSize: "15px", margin: "0 0 14px", lineHeight: "1.5" };
const hr = { borderColor: "#E7E1D9", margin: "28px 0" };
const footer = { color: "#6B6560", fontSize: "13px", lineHeight: "1.6", margin: 0 };

const Email = ({ name, tier, amount, reference }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your Seagull Band registration is confirmed.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Seagull Band</Text>
        <Heading style={heading}>Your registration is confirmed.</Heading>
        <Text style={paragraph}>
          {name ? `Dear ${name},` : "Hello,"} welcome to the band. Your payment has been received
          and your place for the 2026 season is secured.
        </Text>
        <Section style={panel}>
          <Text style={label}>Membership</Text>
          <Text style={value}>{tier || "Membership"}</Text>
          <Text style={label}>Amount paid</Text>
          <Text style={value}>{amount || "Confirmed"}</Text>
          <Text style={label}>Payment reference</Text>
          <Text style={{ ...value, marginBottom: 0 }}>{reference || "Available on request"}</Text>
        </Section>
        <Text style={paragraph}>
          Our membership desk will contact you with rehearsal dates, costume fitting details and
          everything you need before the parade.
        </Text>
        <Hr style={hr} />
        <Text style={footer}>
          Seagull Band, Big Qua Shopping Mall, Calabar, Cross River State, Nigeria.
          <br />
          info@seagullband.org
        </Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Your Seagull Band registration is confirmed",
  displayName: "Registration confirmation",
  previewData: {
    name: "Emmanuel",
    tier: "Souvenir Membership",
    amount: "$100",
    reference: "SGB-2026-0001",
  },
} satisfies TemplateEntry;
