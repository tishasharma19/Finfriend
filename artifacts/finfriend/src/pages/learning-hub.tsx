import { Link } from "wouter";
import { lessons } from "@/data/curriculum";
import { Navbar } from "@/components/navbar";
import { BookOpen, ChevronRight, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/auth";

const lessonBgs = ["#FEDEE9", "#EAEAF4", "#F8E5E5"];
const lessonAccents = ["#c04060", "#6060a0", "#654633"];

export default function LearningHub() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-[#654633] rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[#FAF5EE]" />
            </div>
            <h1 className="text-2xl font-bold text-[#2d1810]">Learning Hub</h1>
          </div>
          <p className="text-sm text-[#a08070] ml-13">
            Watch videos, complete modules, then ace the quiz.
          </p>
        </div>

        <div className="space-y-4">
          {lessons.map((lesson, idx) => {
            const completedMods = user ? lesson.modules.filter((m) => user.completedModules.includes(m.id)).length : 0;
            return (
              <div key={lesson.id} className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="px-5 py-4 border-b border-[#FAF5EE]" style={{ backgroundColor: lessonBgs[idx] + "90" }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{lesson.icon}</span>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: lessonAccents[idx] }}>
                          Lesson {lesson.number}
                        </div>
                        <h2 className="text-base font-bold text-[#2d1810]">{lesson.title}</h2>
                        <p className="text-xs text-[#a08070]">{lesson.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-[#654633]">{completedMods}/{lesson.modules.length}</p>
                      <p className="text-[10px] text-[#a08070]">modules</p>
                    </div>
                  </div>
                  {user && completedMods > 0 && (
                    <div className="mt-3">
                      <div className="w-full h-1.5 bg-white/70 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${(completedMods / lesson.modules.length) * 100}%`, backgroundColor: lessonAccents[idx] }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-5 py-3">
                  <div className="grid gap-1.5">
                    {lesson.modules.map((mod, mIdx) => {
                      const done = user?.completedModules.includes(mod.id);
                      return (
                        <Link key={mod.id} href={`/lesson/${lesson.id}/module/${mod.id}`}>
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF5EE] cursor-pointer group transition-colors">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                                done ? "bg-[#654633] text-[#FAF5EE]" : "bg-[#FAF5EE] text-[#a08070] group-hover:bg-[#F8E5E5]"
                              }`}>
                                {done ? "✓" : mIdx + 1}
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-[#3d2010] group-hover:text-[#2d1810]">
                                  {mod.title}
                                </p>
                                <p className="text-[10px] text-[#c0a090]">{mod.videos.length} videos</p>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-[#c0a090] group-hover:text-[#654633] transition-colors" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#FAF5EE]">
                    <Link href={`/lesson/${lesson.id}/quiz`}>
                      <div className="flex items-center justify-between p-2.5 rounded-xl cursor-pointer group transition-colors hover:bg-[#FAF5EE]" style={{ background: lessonBgs[idx] + "40" }}>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: lessonBgs[idx] }}>
                            <CheckCircle className="w-3.5 h-3.5" style={{ color: lessonAccents[idx] }} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#3d2010]">Take the Quiz</p>
                            <p className="text-[10px] text-[#a08070]">{lesson.quiz.length} questions</p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-[#c0a090] group-hover:text-[#654633] transition-colors" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Navbar />
    </div>
  );
}
