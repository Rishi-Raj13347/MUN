import { FAQItem, FeeItem } from "@/lib/types";

export const feesData: FeeItem[] = [
  { type: "Individual Delegate", price: "₹500" },
  { type: "School Delegation (5+)", price: "₹400 / delegate" },
  { type: "Executive Board Application", price: "Free" },
  { type: "Registration Deadline", price: "31 Aug 2026" },
];

export const faqData: FAQItem[] = [
  {
    question: "How are committee allotments decided?",
    answer: "Allotments are based on your preference order at registration and committee seniority — earlier registrations get priority on their first-choice committee.",
  },
  {
    question: "Is there a dress code?",
    answer: "Western formals or Indian formal wear for all committee sessions. Details are shared in the delegate handbook after registration.",
  },
  {
    question: "Do I need prior MUN experience?",
    answer: "No — UNEP and International Press are beginner-friendly committees built for first-time delegates.",
  },
  {
    question: "What should I bring on the day?",
    answer: "Your delegate ID (emailed after registration), a notepad, and a laptop if you're drafting resolutions digitally.",
  },
];
