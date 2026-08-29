import { FAQItem, FeeItem } from "@/lib/types";

export const feesData: FeeItem[] = [
  { type: "All-Inclusive Delegate Access Pass", price: "₹1,299" },
  { type: "Chamber Placements Included", price: "NPA, GSC, SWR, UNGA, AIPPM, IPC" },
  { type: "Hospitality & Credentials", price: "Full Luncheon, Delegate Kit & Certificates" },
  { type: "Registration Phase", price: "Priority Allotment Active" },
];

export const faqData: FAQItem[] = [
  {
    question: "Who is eligible to participate in Bharat Diplomacy Conclave?",
    answer: "Registration is open to high school students (Classes 9 to 12), undergraduate and postgraduate college students, and independent young professionals interested in foreign policy, governance, and multilateral diplomacy.",
  },
  {
    question: "How does the conference format work?",
    answer: "Delegates represent allocated countries, ministries, or official delegations across simulated committees. Sessions follow structured parliamentary rules of procedure, incorporating working papers, formal debates, crisis directives, and draft resolutions.",
  },
  {
    question: "Which committees are being simulated this year?",
    answer: "The conference features six primary committees: National Policy Assembly (NPA), Global Security Council (GSC), Strategic War Room (SWR), General Assembly DISEC (UNGA), All India Political Parties Meet (AIPPM), and the International Press Corps (IPC).",
  },
  {
    question: "How are country and portfolio allocations determined?",
    answer: "Allocations depend on preference ranking, delegate experience, and registration timestamp. Once an application is submitted, our atomic database system places a temporary seat hold on your preferred portfolio until confirmation.",
  },
  {
    question: "What is included in the delegate registration fee (₹1,299)?",
    answer: "The unified registration fee of ₹1,299 covers official conference accreditation, delegate handbook, background study guides, luncheon and high tea during conference days, verified participation certificates, and award eligibility.",
  },
  {
    question: "What is the official dress code for committee sessions?",
    answer: "Formal diplomatic business attire is required for all committee sessions. Western formal suits or formal Indian attire (such as Bandhgala, formal kurta jacket, or formal sarees) are standard.",
  },
];
