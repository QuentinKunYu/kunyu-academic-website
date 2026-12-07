import type { NewsItem } from "./types";

/** Recent updates, newest first. Keep 3–6 items; older ones can be deleted. */
export const news: NewsItem[] = [
  {
    date: "Dec 2026",
    text: "My first-author short paper, \u201cEvaluating Whether LLM Recommendations Respond to the Decision Value of Missing Preferences,\u201d was accepted at ECIR 2027.",
  },
  {
    date: "Nov 2026",
    text: "\u201cThe Machine Brand Image: Evaluating LLM Recommendations Across Prompts and Models\u201d was accepted for presentation at the 2027 American Academy of Advertising (AAA) Conference.",
  },
  {
    date: "Sep 2026",
    text: "Started an industry capstone with Research Net.AI on benchmarking agentic orchestration.",
    link: { label: "Project", href: "/research/research-net-agentic-benchmarking" },
    draft: true,
    verify: ["Confirm the start month, then remove `draft: true`."],
  },
  {
    date: "Sep 2026",
    text: "Preprint on evaluating brand retrieval and ranking in LLM recommendations is now on arXiv.",
    link: { label: "arXiv", href: "https://arxiv.org/abs/2609.16304" },
  },
];
