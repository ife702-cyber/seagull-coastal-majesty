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
  submittedAt?: string;
  inquiryId?: string;
}

const main = { backgroundColor: "#ffffff", fontFamily: "Georgia, 'Times New Roman', serif" };
const container = { maxWidth: "560px", margin: "0 auto", padding: "32px 28px" };
const badge = {
  backgroundColor: "#8B1E2D",
  color: "#FAF8F5",
  fontSize: "11px",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  padding: "8px 14px",
  margin: "0 0 18px",
  display: "inline-block",
  fontFamily: "Arial, sans-serif",
};
const heading = { color: "#8B1E2D", fontSize: "26px", lineHeight: "1.25", margin: "0 0 12px" };
const paragraph = { color: "#2F3437", fontSize: "15px", lineHeight: "1.6", margin: "0 0 16px" };
const panel = {
  backgroundColor: "#FAF8F5",
  border: "1px solid #E7E1D9",
  padding: "20px 22px",
  margin: "20px 0",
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
const hr = { borderColor: "#E7E1D9", margin: "26px 0" };
const footer = { color: "#6B6560", fontSize: "13px", margin: 0 };

const Email = ({ name, company, email, tier, message, submittedAt, inquiryId }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New sponsorship proposal request from {company || "a prospective partner"}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={badge}>New Sponsorship Proposal Request</Text>
        <Heading style={heading}>{company || "New enquiry"}</Heading>
        <Text style={paragraph}>
          A new sponsorship proposal request was submitted through the Seagull Band website.
        </Text>

        <Section style={panel}>
          <Text style={label}>Submitted</Text>
          <Text style={value}>{submittedAt || "Just now"}</Text>
          <Text style={label}>Contact name</Text>
          <Text style={value}>{name || "Not provided"}</Text>
          <Text style={label}>Company or organisation</Text>
          <Text style={value}>{company || "Not provided"}</Text>
          <Text style={label}>Corporate email</Text>
          <Text style={value}>{email || "Not provided"}</Text>
          <Text style={label}>Requested tier</Text>
          <Text style={value}>{tier || "Not specified"}</Text>
          <Text style={label}>Objectives</Text>
          <Text style={{ ...value, marginBottom: 0 }}>{message || "Not provided"}</Text>
        </Section>

        <Text style={paragraph}>Reply directly to this email to reach the applicant.</Text>

        <Hr style={hr} />
        <Text style={footer}>Reference: {inquiryId || "unavailable"}</Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: (data: Record<string, unknown>) =>
    `New Sponsorship Proposal Request: ${(data["company"] as string) || "Website enquiry"}`,
  displayName: "Sponsorship request notification (team)",
  to: "info@seagullband.org",
  previewData: {
    name: "Adaeze Okon",
    company: "Northbridge Group",
    email: "adaeze@northbridge.com",
    tier: "Gold Partner",
    message: "We would like to explore a cultural partnership for the 2026 season.",
    submittedAt: "5 August 2026, 16:40 WAT",
    inquiryId: "00000000-0000-0000-0000-000000000000",
  },
} satisfies TemplateEntry;
