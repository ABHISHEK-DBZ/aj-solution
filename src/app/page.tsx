import PortfolioExperience from "@/components/PortfolioExperience";

export const metadata = {
  title: "ABHISHEK JHA // THE SYSTEM BUILDER",
  description:
    "An immersive WebGL storytelling experience exploring Abhishek Jha's journey from digital logic & VLSI engineering to AI systems and product architecture.",
  keywords: [
    "Abhishek Jha",
    "The System Builder",
    "AI Engineer",
    "VLSI",
    "Digital Logic",
    "Lexacore",
    "KhataCopilot",
    "Smart Krishi Sahayak",
    "RAG",
    "WebGL",
  ],
  authors: [{ name: "Abhishek Jha" }],
  openGraph: {
    title: "ABHISHEK JHA // THE SYSTEM BUILDER",
    description:
      "From Digital Logic to Intelligent Systems. An immersive digital laboratory experience.",
    type: "website",
  },
};

export default function Home() {
  return <PortfolioExperience />;
}
