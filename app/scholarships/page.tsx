import type { Metadata } from "next";
import ScholarshipsContent from "@/components/pages/ScholarshipsContent";

export const metadata: Metadata = {
  title: "Fully funded scholarships: DAAD, Erasmus Mundus, KNB",
  description:
    "Compare fully funded scholarships for Pakistani students — DAAD, Erasmus Mundus and KNB — and get help with your motivation letter, CV and application.",
  alternates: { canonical: "/scholarships" },
};

export default function Page() {
  return <ScholarshipsContent />;
}
