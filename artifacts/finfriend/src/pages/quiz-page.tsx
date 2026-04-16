import { useState } from "react";
import { useParams, Link } from "wouter";
import { lessons } from "@/data/curriculum";
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, RefreshCw, Trophy } from "lucide-react";

type QuizState = "answering" | "correct" | "wrong" | "completed";

function QuizPage() {
  const params = useParams<{ lessonId: string }>();
  const { lessonId } = params;

  const lesson = lessons.find((l) => l.id === lessonId);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizState, setQuizState] = useState<QuizState>("answering");
  const [score, setScore] = useState(0);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-500">Lesson not found.</p>
          <Link href="/learning-hub">
            <span className="text-green-600 underline mt-2 block cursor-pointer">Back to Learning Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const totalQuestions = lesson.quiz.length;
  const currentQuestion = lesson.quiz[currentQuestionIdx];
  const isLastQuestion = currentQuestionIdx === totalQuestions - 1;

  const handleOptionSelect = (optionIdx: number) => {
    if (quizState !== "answering") return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setQuizState("correct");
      setScore((s) => s + 1);
    } else {
      setQuizState("wrong");
    }
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setQuizState("answering");
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setQuizState("completed");
    } else {
      setCurrentQuestionIdx((idx) => idx + 1);
      setSelectedOption(null);
      setQuizState("answering");
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setQuizState("answering");
    setScore(0);
  };

  const nextLesson = lessons.find((l) => l.number === lesson.number + 1);

  if (quizState === "completed") {
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = score >= Math.ceil(totalQuestions / 2);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-50 flex items-center justify-center">
            <Trophy className={`w-10 h-10 ${passed ? "text-amber-500" : "text-slate-400"}`} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {passed ? "Well done!" : "Keep practicing!"}
          </h2>
          <p className="text-slate-500 mb-6">
            You got <span className="font-bold text-slate-800">{score}</span> out of{" "}
            <span className="font-bold text-slate-800">{totalQuestions}</span> questions correct.
          </p>

          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={passed ? "#f59e0b" : "#94a3b8"}
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - percentage / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-slate-800">{percentage}%</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleRestart}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Retake Quiz
            </button>

            {nextLesson ? (
              <Link href={`/lesson/${nextLesson.id}/module/${nextLesson.modules[0].id}`}>
                <button className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors shadow-sm">
                  {nextLesson.icon} Start {nextLesson.title}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            ) : (
              <Link href="/learning-hub">
                <button className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors shadow-sm">
                  Back to Learning Hub
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/learning-hub">
            <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Learning Hub
            </button>
          </Link>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <span className={`${lesson.color} font-medium`}>{lesson.icon} {lesson.title}</span>
            <span>/</span>
            <span>Quiz</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Lesson Quiz</h1>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Question {currentQuestionIdx + 1} of {totalQuestions}</span>
            <span className="font-medium text-slate-600">Score: {score}/{currentQuestionIdx}</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestionIdx) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
          <p className="text-lg font-semibold text-slate-800 mb-6">{currentQuestion.question}</p>

          <div className="space-y-3">
            {currentQuestion.options.map((option, optIdx) => {
              let optionClass =
                "w-full text-left p-4 rounded-xl border-2 font-medium text-sm transition-all duration-200 cursor-pointer ";

              if (quizState === "answering") {
                optionClass += "border-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-50";
              } else if (optIdx === currentQuestion.correctIndex) {
                optionClass += "border-green-400 bg-green-50 text-green-800";
              } else if (optIdx === selectedOption && quizState === "wrong") {
                optionClass += "border-red-300 bg-red-50 text-red-700";
              } else {
                optionClass += "border-slate-100 text-slate-400 cursor-not-allowed";
              }

              return (
                <button
                  key={optIdx}
                  className={optionClass}
                  onClick={() => handleOptionSelect(optIdx)}
                  disabled={quizState !== "answering"}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        quizState === "answering"
                          ? "border-slate-300 text-slate-400"
                          : optIdx === currentQuestion.correctIndex
                          ? "border-green-400 text-green-600 bg-green-100"
                          : optIdx === selectedOption && quizState === "wrong"
                          ? "border-red-300 text-red-500 bg-red-50"
                          : "border-slate-200 text-slate-300"
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span>{option}</span>
                    {optIdx === currentQuestion.correctIndex && quizState !== "answering" && (
                      <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                    )}
                    {optIdx === selectedOption && quizState === "wrong" && (
                      <XCircle className="w-4 h-4 text-red-400 ml-auto" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {quizState === "correct" && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="font-semibold text-green-800">Correct! Great job!</p>
            </div>
            <p className="text-sm text-green-700">You selected the right answer.</p>
            <button
              onClick={handleNext}
              className="mt-3 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors shadow-sm"
            >
              {isLastQuestion ? "See Results" : "Next Question"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {quizState === "wrong" && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <XCircle className="w-5 h-5 text-red-500" />
              <p className="font-semibold text-red-800">Not quite! Try again.</p>
            </div>
            <p className="text-sm text-red-700">Review the options carefully and give it another shot.</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleTryAgain}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;
