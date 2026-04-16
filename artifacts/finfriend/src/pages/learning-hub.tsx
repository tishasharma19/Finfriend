import { Link } from "wouter";
import { lessons } from "@/data/curriculum";
import { BookOpen, ChevronRight, CheckCircle } from "lucide-react";

function LearningHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800">Learning Hub</h1>
          </div>
          <p className="text-slate-500 ml-13">
            Master financial literacy step by step — watch videos, complete modules, then take a quiz.
          </p>
        </div>

        <div className="space-y-4">
          {lessons.map((lesson, idx) => (
            <div
              key={lesson.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className={`px-6 py-5 ${lesson.bgColor} border-b border-slate-100`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{lesson.icon}</span>
                    <div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                        Lesson {lesson.number}
                      </div>
                      <h2 className={`text-xl font-bold ${lesson.color}`}>{lesson.title}</h2>
                      <p className="text-sm text-slate-500">{lesson.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-white text-slate-600 rounded-full px-3 py-1 border border-slate-200 font-medium">
                      {lesson.modules.length} Modules
                    </span>
                    <span className="text-xs bg-white text-slate-600 rounded-full px-3 py-1 border border-slate-200 font-medium">
                      {lesson.quiz.length} Quiz Questions
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4">
                <div className="grid gap-2">
                  {lesson.modules.map((mod, mIdx) => (
                    <Link
                      key={mod.id}
                      href={`/lesson/${lesson.id}/module/${mod.id}`}
                    >
                      <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 cursor-pointer group transition-colors border border-transparent hover:border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-sm font-bold text-slate-500 group-hover:bg-green-100 group-hover:text-green-700 transition-colors">
                            {mIdx + 1}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                              {mod.title}
                            </p>
                            <p className="text-xs text-slate-400">{mod.videos.length} videos</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <Link href={`/lesson/${lesson.id}/quiz`}>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 cursor-pointer group transition-colors border border-amber-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                          <CheckCircle className="w-4 h-4 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-amber-800">Take the Quiz</p>
                          <p className="text-xs text-amber-600">{lesson.quiz.length} questions to test your knowledge</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-amber-300 group-hover:text-amber-500 transition-colors" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LearningHub;
