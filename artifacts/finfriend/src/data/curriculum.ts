export interface VideoLink {
  url: string;
  title: string;
}

export interface Module {
  id: string;
  title: string;
  videos: VideoLink[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgColor: string;
  modules: Module[];
  quiz: QuizQuestion[];
}

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    number: 1,
    title: "Understanding Money",
    subtitle: "Absolute Beginner",
    icon: "🌱",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    modules: [
      {
        id: "l1-m1",
        title: "Module 1: What is Money?",
        videos: [
          { url: "https://www.youtube.com/watch?v=4XZIv4__sQA", title: "What is Money? - Part 1" },
          { url: "https://www.youtube.com/watch?v=Y2d2kL6Q4GQ", title: "What is Money? - Part 2" },
          { url: "https://www.youtube.com/watch?v=3ez10ADR_gM", title: "What is Money? - Part 3" },
        ],
      },
      {
        id: "l1-m2",
        title: "Module 2: What is Income?",
        videos: [
          { url: "https://www.youtube.com/watch?v=uU64zaQKd30", title: "What is Income? - Part 1" },
          { url: "https://www.youtube.com/watch?v=5MgBikgcWnY", title: "What is Income? - Part 2" },
          { url: "https://www.youtube.com/watch?v=9i7z4v9xG7E", title: "What is Income? - Part 3" },
        ],
      },
      {
        id: "l1-m3",
        title: "Module 3: Needs vs Wants",
        videos: [
          { url: "https://www.youtube.com/watch?v=9r4gW5Yv7mY", title: "Needs vs Wants - Part 1" },
          { url: "https://www.youtube.com/watch?v=0xIuP9Q3x6k", title: "Needs vs Wants - Part 2" },
          { url: "https://www.youtube.com/watch?v=Qd6nLM2QlWw", title: "Needs vs Wants - Part 3" },
        ],
      },
      {
        id: "l1-m4",
        title: "Module 4: Saving Money",
        videos: [
          { url: "https://www.youtube.com/watch?v=1Z0kEgx_d18", title: "Saving Money - Part 1" },
          { url: "https://www.youtube.com/watch?v=F9fXJ9k1kXc", title: "Saving Money - Part 2" },
          { url: "https://www.youtube.com/watch?v=ZV0b8v0fH4k", title: "Saving Money - Part 3" },
        ],
      },
      {
        id: "l1-m5",
        title: "Module 5: Spending Basics",
        videos: [
          { url: "https://www.youtube.com/watch?v=HqfV7V3N0bM", title: "Spending Basics - Part 1" },
          { url: "https://www.youtube.com/watch?v=3W4ZfX7kQ1c", title: "Spending Basics - Part 2" },
          { url: "https://www.youtube.com/watch?v=V2x2s7k8G4A", title: "Spending Basics - Part 3" },
        ],
      },
      {
        id: "l1-m6",
        title: "Module 6: How Money Flows",
        videos: [
          { url: "https://www.youtube.com/watch?v=ss6gY1d1nqg", title: "How Money Flows - Part 1" },
          { url: "https://www.youtube.com/watch?v=8w2h3d9k1Gk", title: "How Money Flows - Part 2" },
        ],
      },
    ],
    quiz: [
      {
        id: 1,
        question: "What is money used for?",
        options: ["Decoration", "Exchange of value", "Entertainment", "Saving only"],
        correctIndex: 1,
      },
      {
        id: 2,
        question: "Income means:",
        options: ["Money coming in", "Spending", "Borrowing", "Bills"],
        correctIndex: 0,
      },
      {
        id: 3,
        question: "Saving means:",
        options: ["Spending everything", "Keeping money for future", "Borrowing", "Investing only"],
        correctIndex: 1,
      },
      {
        id: 4,
        question: "Needs are:",
        options: ["Luxury items", "Essentials like rent and food", "Entertainment", "Shopping"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lesson-2",
    number: 2,
    title: "Managing Your Money",
    subtitle: "Budgeting & Control",
    icon: "💰",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    modules: [
      {
        id: "l2-m1",
        title: "Module 1: What is Budgeting?",
        videos: [
          { url: "https://www.youtube.com/watch?v=sVKQn2I4HDM", title: "What is Budgeting? - Part 1" },
          { url: "https://www.youtube.com/watch?v=HQzoZfc3GwQ", title: "What is Budgeting? - Part 2" },
          { url: "https://www.youtube.com/watch?v=7y1G3fF6kWQ", title: "What is Budgeting? - Part 3" },
        ],
      },
      {
        id: "l2-m2",
        title: "Module 2: Needs vs Wants (Deeper)",
        videos: [
          { url: "https://www.youtube.com/watch?v=4XZIv4__sQA", title: "Needs vs Wants Deep Dive - Part 1" },
          { url: "https://www.youtube.com/watch?v=9r4gW5Yv7mY", title: "Needs vs Wants Deep Dive - Part 2" },
        ],
      },
      {
        id: "l2-m3",
        title: "Module 3: 50/30/20 Rule",
        videos: [
          { url: "https://www.youtube.com/watch?v=HQzoZfc3GwQ", title: "50/30/20 Rule - Part 1" },
          { url: "https://www.youtube.com/watch?v=7y1G3fF6kWQ", title: "50/30/20 Rule - Part 2" },
          { url: "https://www.youtube.com/watch?v=G2f3kPz9n8Q", title: "50/30/20 Rule - Part 3" },
        ],
      },
      {
        id: "l2-m4",
        title: "Module 4: Tracking Expenses",
        videos: [
          { url: "https://www.youtube.com/watch?v=R0lX8y7iV3k", title: "Tracking Expenses - Part 1" },
          { url: "https://www.youtube.com/watch?v=2sQK1Yw6y9A", title: "Tracking Expenses - Part 2" },
        ],
      },
      {
        id: "l2-m5",
        title: "Module 5: Emergency Fund",
        videos: [
          { url: "https://www.youtube.com/watch?v=Jc8Xh6s1y7E", title: "Emergency Fund - Part 1" },
          { url: "https://www.youtube.com/watch?v=6vX9k1kQ2Jw", title: "Emergency Fund - Part 2" },
        ],
      },
      {
        id: "l2-m6",
        title: "Module 6: Common Money Mistakes",
        videos: [
          { url: "https://www.youtube.com/watch?v=ZVtY8nJ8j9s", title: "Common Money Mistakes - Part 1" },
          { url: "https://www.youtube.com/watch?v=5k3k8s9X0fM", title: "Common Money Mistakes - Part 2" },
        ],
      },
    ],
    quiz: [
      {
        id: 1,
        question: "Budgeting helps you:",
        options: ["Spend randomly", "Control money", "Borrow more", "Avoid income"],
        correctIndex: 1,
      },
      {
        id: 2,
        question: "The 50/30/20 rule includes:",
        options: ["Needs, wants, savings", "Only savings", "Only debt", "Only investing"],
        correctIndex: 0,
      },
      {
        id: 3,
        question: "Emergency fund is for:",
        options: ["Shopping", "Emergencies", "Travel", "Investing"],
        correctIndex: 1,
      },
      {
        id: 4,
        question: "Tracking expenses helps you:",
        options: ["Ignore spending", "Understand spending", "Earn more", "Save automatically"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lesson-3",
    number: 3,
    title: "Growing Your Money",
    subtitle: "Investing & Wealth",
    icon: "📈",
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    modules: [
      {
        id: "l3-m1",
        title: "Module 1: What is Investing?",
        videos: [
          { url: "https://www.youtube.com/watch?v=SSdZw9z7m7o", title: "What is Investing? - Part 1" },
          { url: "https://www.youtube.com/watch?v=G2f3kPz9n8Q", title: "What is Investing? - Part 2" },
          { url: "https://www.youtube.com/watch?v=3K0m1Zz5HnI", title: "What is Investing? - Part 3" },
        ],
      },
      {
        id: "l3-m2",
        title: "Module 2: Saving vs Investing",
        videos: [
          { url: "https://www.youtube.com/watch?v=3K0m1Zz5HnI", title: "Saving vs Investing - Part 1" },
          { url: "https://www.youtube.com/watch?v=9v4k1k8dX3Q", title: "Saving vs Investing - Part 2" },
        ],
      },
      {
        id: "l3-m3",
        title: "Module 3: Compound Interest",
        videos: [
          { url: "https://www.youtube.com/watch?v=wf91rEGw88Q", title: "Compound Interest - Part 1" },
          { url: "https://www.youtube.com/watch?v=8Yk3i6k9X2Q", title: "Compound Interest - Part 2" },
          { url: "https://www.youtube.com/watch?v=Y5mJ7h8kL2M", title: "Compound Interest - Part 3" },
        ],
      },
      {
        id: "l3-m4",
        title: "Module 4: What is Debt?",
        videos: [
          { url: "https://www.youtube.com/watch?v=6zW4k0y5z3Y", title: "What is Debt? - Part 1" },
          { url: "https://www.youtube.com/watch?v=3k9X1d8fG2Q", title: "What is Debt? - Part 2" },
        ],
      },
      {
        id: "l3-m5",
        title: "Module 5: Credit Score Basics",
        videos: [
          { url: "https://www.youtube.com/watch?v=5z1lY8g7YxE", title: "Credit Score Basics - Part 1" },
          { url: "https://www.youtube.com/watch?v=2d3k9X0fJ7Q", title: "Credit Score Basics - Part 2" },
        ],
      },
      {
        id: "l3-m6",
        title: "Module 6: Financial Independence",
        videos: [
          { url: "https://www.youtube.com/watch?v=I4kqVx8bQ0A", title: "Financial Independence - Part 1" },
          { url: "https://www.youtube.com/watch?v=9k3X8d7F2LQ", title: "Financial Independence - Part 2" },
        ],
      },
    ],
    quiz: [
      {
        id: 1,
        question: "Investing means:",
        options: ["Spending", "Growing money", "Saving only", "Borrowing"],
        correctIndex: 1,
      },
      {
        id: 2,
        question: "Compound interest is:",
        options: ["Losing money", "Money growing on money", "Tax", "Salary"],
        correctIndex: 1,
      },
      {
        id: 3,
        question: "Debt is:",
        options: ["Savings", "Borrowed money", "Income", "Budget"],
        correctIndex: 1,
      },
      {
        id: 4,
        question: "Credit score affects:",
        options: ["Shopping", "Loan approval", "Food", "Income"],
        correctIndex: 1,
      },
    ],
  },
];
