import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { ArrowRight } from "lucide-react";

const questions = [
  {
    q: "How would you describe your money knowledge?",
    options: ["Total Beginner", "Some Basics", "Know a Bit", "Pretty Confident"],
    key: "knowledge",
  },
  {
    q: "What's your main financial goal?",
    options: ["Save more", "Pay off debt", "Start investing", "Understand basics"],
    key: "goal",
  },
  {
    q: "How old are you?",
    options: ["Under 18", "18–25", "26–35", "36+"],
    key: "age",
  },
];

const levelMap: Record<string, "Beginner" | "Independent" | "Confident" | "Investor"> = {
  "Total Beginner": "Beginner",
  "Some Basics": "Beginner",
  "Know a Bit": "Independent",
  "Pretty Confident": "Confident",
};

export default function Onboarding() {
  const { setOnboarded } = useAuth();
  const [, navigate] = useLocation();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswer = (option: string) => {
    const newAnswers = { ...answers, [questions[currentQ].key]: option };
    setAnswers(newAnswers);
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      const knowledgeAnswer = newAnswers["knowledge"] || "Total Beginner";
      const level = levelMap[knowledgeAnswer] || "Beginner";
      setOnboarded(level);
      navigate("/dashboard");
    }
  };

  const q = questions[currentQ];
  const progress = ((currentQ) / questions.length) * 100;

  const levelColors = ["#FEDEE9", "#F8E5E5", "#EAEAF4", "#FFB98D33"];

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#654633] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-lg">FF</span>
          </div>
          <h1 className="text-2xl font-bold text-[#2d1810]">Quick Check-In</h1>
          <p className="text-[#a08070] text-sm mt-1">Help us personalise your learning journey</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-[#a08070] mb-2">
            <span>Question {currentQ + 1} of {questions.length}</span>
          </div>
          <div className="w-full h-2 bg-[#F8E5E5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#654633] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#F8E5E5] shadow-sm p-6">
          <p className="text-base font-semibold text-[#2d1810] mb-5 text-center">{q.q}</p>
          <div className="space-y-2.5">
            {q.options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="w-full text-left px-4 py-3.5 rounded-xl border-2 border-[#F8E5E5] hover:border-[#654633] hover:bg-[#FAF5EE] text-sm font-medium text-[#3d2010] transition-all flex items-center gap-3 group"
                style={{ backgroundColor: answers[q.key] === opt ? levelColors[i] : undefined }}
              >
                <div className="w-7 h-7 rounded-full border-2 border-[#e0c8b8] group-hover:border-[#654633] flex items-center justify-center text-xs font-bold text-[#a08070] group-hover:text-[#654633] transition-colors">
                  {String.fromCharCode(65 + i)}
                </div>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-[#c0a090] mt-5">
          Your answers help us place you at the right level
        </p>
      </div>
    </div>
  );
}
