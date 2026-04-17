export interface Video {
  title: string;
  url: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Module {
  id: string;
  title: string;
  videos: Video[];
  quiz: QuizQuestion[];
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  modules: Module[];
}

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    number: 1,
    title: "Understanding Money",
    subtitle: "Foundation",
    icon: "💰",
    modules: [
      {
        id: "l1-m1",
        title: "Basics of Money & History",
        videos: [
          { title: "The History of Money", url: "https://www.youtube.com/watch?v=PHe0bXAIuk0" },
          { title: "What Is Money? (TED-Ed)", url: "https://www.youtube.com/watch?v=XNu5ppFZbHo" },
        ],
        quiz: [
          {
            question: "Why did humans move from barter to money?",
            options: ["To increase taxes", "To solve double coincidence of wants", "To reduce population", "To store food"],
            correctIndex: 1,
          },
          {
            question: "What is a \"store of value\"?",
            options: ["Money that disappears", "Money that maintains purchasing power over time", "Only gold", "Only digital money"],
            correctIndex: 1,
          },
          {
            question: "Which is NOT a function of money?",
            options: ["Medium of exchange", "Unit of account", "Source of energy", "Store of value"],
            correctIndex: 2,
          },
        ],
      },
      {
        id: "l1-m2",
        title: "Income, Taxes & Net Worth",
        videos: [
          { title: "Understanding Your Income", url: "https://www.youtube.com/watch?v=A9Xq3FGjpZA" },
          { title: "Taxes Explained (CrashCourse)", url: "https://www.youtube.com/watch?v=7Qtr_vA3Prw" },
        ],
        quiz: [
          {
            question: "Gross income means:",
            options: ["Income after tax", "Income before tax", "Only salary", "Profit only"],
            correctIndex: 1,
          },
          {
            question: "Net income is:",
            options: ["Income before expenses", "Income after taxes & deductions", "Only business income", "Cash only"],
            correctIndex: 1,
          },
          {
            question: "Net worth = ?",
            options: ["Income - tax", "Assets - liabilities", "Salary - expenses", "Savings only"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l1-m3",
        title: "Debt & Credit",
        videos: [
          { title: "Good Debt vs Bad Debt", url: "https://www.youtube.com/watch?v=HWPJUZItq5Q" },
          { title: "Banking & Credit Explained", url: "https://www.youtube.com/watch?v=fTTGALaRZoc" },
        ],
        quiz: [
          {
            question: "Example of good debt:",
            options: ["Credit card shopping", "Home loan", "Gambling loan", "Payday loan"],
            correctIndex: 1,
          },
          {
            question: "Credit score affects:",
            options: ["Your height", "Loan interest rates", "Your job title", "Your salary"],
            correctIndex: 1,
          },
          {
            question: "High credit score means:",
            options: ["High risk", "Low trust", "Lower borrowing cost", "No loans allowed"],
            correctIndex: 2,
          },
        ],
      },
      {
        id: "l1-m4",
        title: "Inflation & Money Psychology",
        videos: [
          { title: "What Is Inflation?", url: "https://www.youtube.com/watch?v=UMAELCrJxt0" },
          { title: "The Psychology Of Money (TEDx)", url: "https://www.youtube.com/watch?v=LhpDoU2IA2g" },
        ],
        quiz: [
          {
            question: "Inflation means:",
            options: ["Prices falling", "Prices rising", "Income rising", "Taxes falling"],
            correctIndex: 1,
          },
          {
            question: "Inflation reduces:",
            options: ["Salary", "Purchasing power", "Population", "Investments"],
            correctIndex: 1,
          },
          {
            question: "Wealth-building mindset focuses on:",
            options: ["Spending more", "Saving and investing", "Avoiding income", "Taking random loans"],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  {
    id: "lesson-2",
    number: 2,
    title: "Managing Money",
    subtitle: "Action Plan",
    icon: "📊",
    modules: [
      {
        id: "l2-m1",
        title: "Budgeting",
        videos: [
          { title: "How to Budget Your Money", url: "https://www.youtube.com/watch?v=HQzoZfc3GwQ" },
          { title: "The 50/30/20 Budget Rule", url: "https://www.youtube.com/watch?v=sVKQn2I4HDM" },
        ],
        quiz: [
          {
            question: "50/30/20 rule → 30% is for:",
            options: ["Savings", "Needs", "Wants", "Taxes"],
            correctIndex: 2,
          },
          {
            question: "\"Pay yourself first\" means:",
            options: ["Spend first", "Save before spending", "Pay friends", "Avoid bills"],
            correctIndex: 1,
          },
          {
            question: "Budget helps you:",
            options: ["Lose money", "Control spending", "Avoid income", "Increase debt"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l2-m2",
        title: "Tracking Expenses",
        videos: [
          { title: "Track Your Spending", url: "https://www.youtube.com/watch?v=6mRbDEtDoyA" },
          { title: "3 Tricks to Control Spending (TED)", url: "https://www.youtube.com/watch?v=DOisAG9yoNk" },
        ],
        quiz: [
          {
            question: "Recurring expense example:",
            options: ["Rent", "Lottery", "Gift", "Bonus"],
            correctIndex: 0,
          },
          {
            question: "Tracking expenses helps:",
            options: ["Increase spending", "Reduce impulse buying", "Avoid saving", "Lose money"],
            correctIndex: 1,
          },
          {
            question: "Impulse spending is:",
            options: ["Planned spending", "Emotional/unplanned buying", "Investment", "Saving"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l2-m3",
        title: "Emergency Fund",
        videos: [
          { title: "Why You Need an Emergency Fund", url: "https://www.youtube.com/watch?v=R3ZJKN_5M44" },
          { title: "Building Your Emergency Fund", url: "https://www.youtube.com/watch?v=4j2emMn7UaI" },
        ],
        quiz: [
          {
            question: "Ideal emergency fund covers:",
            options: ["1 week", "1 month", "3–6 months expenses", "10 years"],
            correctIndex: 2,
          },
          {
            question: "Emergency means:",
            options: ["Buying phone", "Job loss/medical issue", "Shopping sale", "Vacation"],
            correctIndex: 1,
          },
          {
            question: "Emergency fund should be:",
            options: ["Invested in risky assets", "Easily accessible", "Locked forever", "Spent monthly"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l2-m4",
        title: "Banking & Automation",
        videos: [
          { title: "How Bank Accounts Work", url: "https://www.youtube.com/watch?v=JdUKhgW1gOo" },
          { title: "Mastering Money Management (TEDx)", url: "https://www.youtube.com/watch?v=0laavBo25ew" },
        ],
        quiz: [
          {
            question: "Automation helps because:",
            options: ["Requires willpower", "Removes human error", "Increases spending", "Delays saving"],
            correctIndex: 1,
          },
          {
            question: "HYSA gives:",
            options: ["Lower interest", "Higher interest", "No access", "No safety"],
            correctIndex: 1,
          },
          {
            question: "Checking account is mainly for:",
            options: ["Investing", "Daily transactions", "Long-term growth", "Loans"],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  {
    id: "lesson-3",
    number: 3,
    title: "Growing Money",
    subtitle: "Strategy",
    icon: "📈",
    modules: [
      {
        id: "l3-m1",
        title: "Investing Mindset",
        videos: [
          { title: "Why You Should Start Investing", url: "https://www.youtube.com/watch?v=ZCFkWDdmXG8" },
          { title: "Investing for Beginners", url: "https://www.youtube.com/watch?v=0L2n8Tg2FwI" },
        ],
        quiz: [
          {
            question: "Investing is:",
            options: ["Saving only", "Growing money over time", "Spending", "Borrowing"],
            correctIndex: 1,
          },
          {
            question: "Biggest risk of not investing:",
            options: ["Losing money", "Inflation loss", "No taxes", "No income"],
            correctIndex: 1,
          },
          {
            question: "When to start investing:",
            options: ["Late", "As early as possible", "After retirement", "Never"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l3-m2",
        title: "The Power of Compounding",
        videos: [
          { title: "Compound Interest Explained", url: "https://www.youtube.com/watch?v=wf91rEGw88Q" },
          { title: "How Compounding Grows Wealth", url: "https://www.youtube.com/watch?v=5egrlkUWFhk" },
        ],
        quiz: [
          {
            question: "Compounding means:",
            options: ["Simple interest", "Interest on interest", "No growth", "Fixed salary"],
            correctIndex: 1,
          },
          {
            question: "Starting early gives:",
            options: ["Less growth", "More growth", "No change", "Loss"],
            correctIndex: 1,
          },
          {
            question: "Compounding works best with:",
            options: ["Time", "Spending", "Debt", "Taxes"],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "l3-m3",
        title: "Diversification & Index Funds",
        videos: [
          { title: "What Is Diversification?", url: "https://www.youtube.com/watch?v=8TJQhQ2GZ0Y" },
          { title: "Index Funds Explained", url: "https://www.youtube.com/watch?v=fwe-PjrX23o" },
        ],
        quiz: [
          {
            question: "Diversification means:",
            options: ["One stock", "Multiple investments", "No investing", "Saving only"],
            correctIndex: 1,
          },
          {
            question: "Index funds are:",
            options: ["Risky", "Diversified", "Single stock", "Loans"],
            correctIndex: 1,
          },
          {
            question: "Benefit of diversification:",
            options: ["Higher risk", "Lower risk", "No return", "No control"],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "l3-m4",
        title: "Retirement & Long-Term Wealth",
        videos: [
          { title: "Path to Financial Independence (TEDx)", url: "https://www.youtube.com/watch?v=_-kUV9HMVMU" },
          { title: "Why the Rich Get Richer (Kiyosaki TEDx)", url: "https://www.youtube.com/watch?v=abMQhaMdQu0" },
        ],
        quiz: [
          {
            question: "Roth IRA advantage:",
            options: ["Tax later", "Tax-free growth", "No growth", "High fees"],
            correctIndex: 1,
          },
          {
            question: "Long-term investing works due to:",
            options: ["Luck", "Compounding", "Spending", "Debt"],
            correctIndex: 1,
          },
          {
            question: "Checking investments daily:",
            options: ["Good habit", "Causes panic", "Increases returns", "Required"],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
];
