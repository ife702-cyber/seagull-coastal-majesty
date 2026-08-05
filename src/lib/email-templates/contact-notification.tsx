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
  email?: string;
  organisation?: string;
  subject?: string;
  message?: string;
  enquiryType?: string;
  submittedAt?: string;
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
const heading = { color: "#8B1E2D", fontSize: "26px", lineHeight: "1.2", margin: "0 0 16px" };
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

const Email = ({
  name,
  email,
  organisation,
  subject,
  message,
  enquiryType,
  submittedAt,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New enquiry from the Seagull Band website.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Seagull Band</Text>
        <Heading style={heading}>New website enquiry</Heading>
        <Section style={panel}>
          <Text style={label}>Enquiry type</Text>
          <Text style={value}>{enquiryType || "General"}</Text>
          <Text style={label}>Name</Text>
          <Text style={value}>{name || "Not provided"}</Text>
          <Text style={label}>Email</Text>
          <Text style={value}>{email || "Not provided"}</Text>
          <Text style={label}>Organisation</Text>
          <Text style={value}>{organisation || "Not provided"}</Text>
          <Text style={label}>Subject</Text>
          <Text style={value}>{subject || "Not provided"}</Text>
          <Text style={label}>Message</Text>
          <Text style={value}>{message || "Not provided"}</Text>
          <Text style={label}>Received</Text>
          <Text style={{ ...value, marginBottom: 0 }}>{submittedAt || "Just now"}</Text>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>Sent automatically from seagullband.org</Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "New website enquiry, Seagull Band",
  displayName: "Contact notification (team)",
  to: "info@seagullband.org",
  previewData: {
    name: "Ada",
    email: "ada@example.com",
    enquiryType: "Media",
    subject: "Media accreditation",
    message: "Please share details on press access.",
    submittedAt: "5 August 2026, 19:00 (WAT)",
  },
} satisfies TemplateEntry;
