import type { Metadata } from "next";
import AboutContent from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Consultancy Mania is a study abroad consultancy from Karachi, working fully online with Pakistani students: one advisor, one fixed price, full refund if we can't get you admitted.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutContent />;
}
