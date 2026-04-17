import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { lessons } from "@/data/curriculum";
import { useAuth } from "@/context/auth";
import { AppLayout } from "@/components/app-layout";
import { ArrowLeft, CheckCircle, XCircle, RefreshCw, ArrowRight } from "lucide-react";

type QuizState = "answering" | "correct" | "wrong" | "completed";

export default function ModuleQuiz() {
  const params = useParams<{ lessonId: string; moduleId: string }>();
  const { lessonId, moduleId } = params;
  const { addXP, addFinCoins, addBadge } = useAuth();
  const [, navigate] = useLocation();

  const lesson = lessons.find((l) => l.id === lessonId);
  const moduleIdx = lesson?.modules.findIndex((m) => m.id === moduleId) ?? -1;
  const mod = lesson?.modules[moduleIdx];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [state, setState] = useState<QuizState>("answering");
  const [score, setScore] = useState(0);

  if (!lesson || !mod) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6]">
        <button onClick={() => navigate("/learning-hub")} className="text-[#654633] underline cursor-pointer">Back to Learning Hub</button>
      </div>
    );
  }

  const quiz = mod.quiz;
  const total = quiz.length;
  const question = quiz[currentIdx];
  const isLast = currentIdx === total - 1;
  const nextModule = lesson.modules[moduleIdx + 1];
  const nextLesson = lessons.find((l) => l.number === lesson.number + 1);

  const lessonBgs = ["#FEDEE9", "#EAEAF4", "#F8E5E5"];
  const bg = lessonBgs[lesson.number - 1] || "#FAF5EE";

  const handleOption = (idx: number) => {
    if (state !== "answering") return;
    setSelected(idx);
    if (idx === question.correctIndex) {
      setState("correct");
      setScore((s) => s + 1);
    } else {
      setState("wrong");
    }
  };

  const handleNext = () => {
    if (isLast) {
      addXP(50);
      addFinCoins(30);
      if (score + 1 === total) addBadge("Quiz Master");
      setState("completed");
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setState("answering");
    }
  };

  const handleRetry = () => {
    setSelected(null);
    setState("answering");
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelected(null);
    setState("answering");
    setScore(0);
  };

  const goNext = () => {
    if (nextModule) {
      navigate(`/lesson/${lessonId}/module/${nextModule.id}`);
    } else if (nextLesson) {
      navigate(`/lesson/${nextLesson.id}/module/${nextLesson.modules[0].id}`);
    } else {
      navigate("/learning-hub");
    }
  };

  if (state === "completed") {
    const pct = Math.round((score / total) * 100);
    const passed = score >= Math.ceil(total / 2);
    return (
      <AppLayout>
        <div className="max-w-lg mx-auto px-4 lg:px-8 pt-6 lg:pt-10">
          <div className="bg-white rounded-3xl border border-[#F8E5E5] shadow-xl p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl" style={{ backgroundColor: bg }}>
              {passed ? "🎉" : "💪"}
            </div>
            <h2 className="text-2xl font-bold text-[#2d1810] mb-1">{passed ? "Well done!" : "Keep going!"}</h2>
            <p className="text-[#a08070] text-sm mb-2">
              <span className="font-bold text-[#2d1810]">{score}/{total}</span> correct on <span className="font-semibold text-[#654633]">{mod.title}</span>
            </p>

            <div className="relative w-28 h-28 mx-auto my-6">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#F8E5E5" strokeWidth="10" />
                <circle cx="60" cy="60" r="50" fill="none" stroke={passed ? "#654633" : "#c0a090"} strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-[#2d1810]">{pct}%</span>
              </div>
            </div>

            <div className="bg-[#FAF5EE] rounded-xl p-3 mb-5 text-xs text-[#a08070]">
              🪙 +30 FinCoins &nbsp;·&nbsp; ⚡ +50 XP earned
            </div>

            <div className="space-y-2.5">
              <button onClick={handleRestart}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#F8E5E5] text-[#a08070] font-medium text-sm hover:bg-[#FAF5EE] transition-colors">
                <RefreshCw className="w-4 h-4" /> Retake Quiz
              </button>
              <button onClick={goNext}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#654633] text-[#FAF5EE] font-bold text-sm hover:bg-[#533827] transition-colors">
                {nextModule
                  ? <><span>Next: {nextModule.title}</span> <ArrowRight className="w-4 h-4" /></>
                  : nextLesson
                    ? <><span>Start {nextLesson.icon} {nextLesson.title}</span> <ArrowRight className="w-4 h-4" /></>
                    : "Back to Learning Hub"
                }
              </button>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        <button
          onClick={() => navigate(`/lesson/${lessonId}/module/${moduleId}`)}
          className="flex items-center gap-2 text-sm text-[#a08070] hover:text-[#654633] transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Module
        </button>

        <div className="flex items-center gap-2 text-xs text-[#a08070] mb-1">
          <span className="font-semibold text-[#654633]">{lesson.icon} {lesson.title}</span>
          <span>/</span>
          <span className="text-[#2d1810] font-medium">{mod.title}</span>
          <span>/</span>
          <span>Quiz</span>
        </div>
        <h1 className="text-xl font-bold text-[#2d1810] mb-4">Module Quiz</h1>

        <div className="mb-5">
          <div className="flex items-center justify-between text-xs text-[#a08070] mb-1.5">
            <span>Question {currentIdx + 1} of {total}</span>
            <span className="font-semibold text-[#654633]">Score: {score}/{currentIdx}</span>
          </div>
          <div className="flex gap-1.5">
            {quiz.map((_, i) => (
              <div key={i} className={`flex-1 h-2 rounded-full transition-colors ${
                i < currentIdx ? "bg-[#654633]"
                : i === currentIdx ? "bg-[#FFB98D]"
                : "bg-[#F8E5E5]"
              }`} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-4">
          <p className="text-base font-bold text-[#2d1810] mb-5 leading-snug">{question.question}</p>
          <div className="space-y-2.5">
            {question.options.map((opt, i) => {
              let cls = "w-full text-left p-3.5 rounded-xl border-2 font-medium text-sm transition-all duration-200 cursor-pointer ";
              if (state === "answering") {
                cls += "border-[#F8E5E5] text-[#3d2010] hover:border-[#654633] hover:bg-[#FAF5EE]";
              } else if (i === question.correctIndex) {
                cls += "border-green-300 bg-green-50 text-green-800";
              } else if (i === selected && state === "wrong") {
                cls += "border-red-200 bg-red-50 text-red-700";
              } else {
                cls += "border-[#F8E5E5] text-[#c0a090] cursor-not-allowed";
              }
              return (
                <button key={i} className={cls} onClick={() => handleOption(i)} disabled={state !== "answering"}>
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      state === "answering" ? "border-[#e0c8b8] text-[#a08070]"
                      : i === question.correctIndex ? "border-green-300 text-green-700 bg-green-100"
                      : i === selected && state === "wrong" ? "border-red-200 text-red-500 bg-red-50"
                      : "border-[#F8E5E5] text-[#d0b0a0]"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span>{opt}</span>
                    {i === question.correctIndex && state !== "answering" && <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />}
                    {i === selected && state === "wrong" && <XCircle className="w-4 h-4 text-red-400 ml-auto" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {state === "correct" && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-0.5">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="font-bold text-green-800 text-sm">Correct! Keep it up!</p>
            </div>
            <p className="text-xs text-green-600 mb-3">You picked the right answer.</p>
            <button onClick={handleNext}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#654633] text-[#FAF5EE] font-semibold text-sm hover:bg-[#533827] transition-colors">
              {isLast ? "See Results 🎉" : "Next Question"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {state === "wrong" && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-0.5">
              <XCircle className="w-5 h-5 text-red-500" />
              <p className="font-bold text-red-800 text-sm">Not quite! Give it another try.</p>
            </div>
            <p className="text-xs text-red-600 mb-3">Take another look at the options.</p>
            <button onClick={handleRetry}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-colors">
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
