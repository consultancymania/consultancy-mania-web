import type { Metadata } from "next";
import StudyInGermanyContent from "@/components/pages/StudyInGermanyContent";

export const metadata: Metadata = {
  title: "Study in Germany from Pakistan",
  description:
    "Universities, admission requirements, costs, blocked account and student visa for Pakistani students who want to study in Germany.",
  alternates: { canonical: "/study-in-germany" },
};

export default function Page() {
  return <StudyInGermanyContent />;
}
