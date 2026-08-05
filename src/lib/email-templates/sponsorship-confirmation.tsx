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
  company?: string;
  email?: string;
  tier?: string;
  message?: string;
  proposalNote?: string;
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

const Email = ({ name, company, email, tier, message, proposalNote }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We have received your sponsorship proposal request.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Seagull Band</Text>
        <Heading style={heading}>Thank you for your interest in sponsoring Seagull Band.</Heading>
        <Text style={paragraph}>
          {name ? `Dear ${name},` : "Hello,"} your sponsorship proposal request has been received
          successfully. Our partnerships team reviews every enquiry personally and will be in touch
          within two business days with next steps.
        </Text>

        <Section style={panel}>
          <Text style={label}>Contact</Text>
          <Text style={value}>{name || "Not provided"}</Text>
          <Text style={label}>Company or organisation</Text>
          <Text style={value}>{company || "Not provided"}</Text>
          <Text style={label}>Email</Text>
          <Text style={value}>{email || "Not provided"}</Text>
          <Text style={label}>Partnership tier</Text>
          <Text style={value}>{tier || "Not specified"}</Text>
          <Text style={label}>Objectives</Text>
          <Text style={{ ...value, marginBottom: 0 }}>{message || "Not provided"}</Text>
        </Section>

        <Text style={paragraph}>
          {proposalNote ||
            "Our sponsorship proposal document is being finalised for the 2026 season. A member of the partnerships team will send it to you directly, shortly."}
        </Text>

        <Hr style={hr} />
        <Text style={footer}>
          Seagull Band, Calabar, Cross River State, Nigeria.
          <br />
          Partnerships: info@seagullband.org
        </Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "We have received your sponsorship request, Seagull Band",
  displayName: "Sponsorship request confirmation",
  previewData: {
    name: "Adaeze Okon",
    company: "Northbridge Group",
    email: "adaeze@northbridge.com",
    tier: "Gold Partner",
    message: "We would like to explore a cultural partnership for the 2026 season.",
  },
} satisfies TemplateEntry;
