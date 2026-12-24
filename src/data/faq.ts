// Single source of truth for homepage frequently asked questions - shared by
// the visible FAQ accordion and the FAQPage JSON-LD structured data.

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What do the combined wellness packages include?",
    answer:
      "Every combined package includes Gym, Sauna, Steam, Cardio, Locker, and Spa access twice a month. Choose 3 months (NRs. 40,000), 6 months (NRs. 60,000), or a full year (NRs. 100,000).",
  },
  {
    question: "Can I try a facility before committing to a membership?",
    answer:
      "Yes. Book a sauna, steam and heated pool session (NRs. 1,000) or a guided tour covering the gym, pro boxing, heated pool, spa, sauna, and restaurant, then decide what fits you best.",
  },
  {
    question: "What are the opening hours?",
    answer:
      "Open 7 days a week. Gym 5 AM – 9 PM (Sat 5 AM – 7 PM), Boxing 6 AM – 10 PM, Restaurant 7 AM – 10 PM, Cafeteria 7 AM – 9 PM, Spa 10 AM – 7 PM, Parlour 10 AM – 7 PM, and Sauna/Steam & Heated Pool 7–10 AM and 4–8 PM.",
  },
  {
    question: "Do you run Kickboxing, Zumba and personal training?",
    answer:
      "Yes. Kickboxing Classes (1 month NRs. 6,000 · 3 months NRs. 15,000 · 6 months NRs. 27,000 · 1 year NRs. 50,000), Zumba membership (1 month NRs. 2,500 · 3 months NRs. 6,500 · 6 months NRs. 11,500 · 1 year NRs. 22,000), and personal training are available, with professional diet plan support in the gym.",
  },
  {
    question: "Is there parking, and are guests welcome?",
    answer:
      "Guests are welcome with a valid pass or member guest privileges. On-site parking is available, and the restaurant and lounge are open to day-pass holders and members alike.",
  },
  {
    question: "How do I book a spa treatment or reserve the pool?",
    answer:
      "Use the contact form, call us, or book at the front desk. Combined packages include spa access twice a month; VIP members can ask about exclusive wellness packages and special offers.",
  },
  {
    question: "Is locker membership the same as gym membership?",
    answer:
      "No. Locker Membership is separate (1 month NRs. 600 · 3 months NRs. 1,400 · 6 months NRs. 2,600 · 1 year NRs. 3,800). Combined wellness packages already include locker access.",
  },
];
