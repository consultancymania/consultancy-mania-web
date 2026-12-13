import type { Metadata } from "next";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Contact us · Free profile evaluation",
  description:
    "Talk to a study abroad advisor on WhatsApp, call, email or video. Send your profile and get a reply within 24 hours. Your first consultation is free.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactContent />;
}
