export interface Committee {
  code: string;
  name: string;
  agenda: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface ScheduleItem {
  day: string;
  time: string;
  session: string;
  dateTime: string;
}

export interface FeeItem {
  type: string;
  price: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
