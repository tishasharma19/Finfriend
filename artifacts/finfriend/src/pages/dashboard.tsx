import { useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { AppLayout } from "@/components/app-layout";
import { Flame, TrendingUp, Coins, BookOpen, Award, ChevronRight, Zap, Star } from "lucide-react";
import { lessons } from "@/data/curriculum";

export default function Dashboard() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  if (!user) return null;

  const completedCount = user.completedModules.length;
  const totalModules = lessons.reduce((a, l) => a + l.modules.length, 0);
  const progressPct = totalModules ? Math.round((completedCount / totalModules) * 100) : 0;

  const levelColors: Record<string, string> = {
    Beginner: "#FEDEE9",
    Independent: "#EAEAF4",
    Confident: "#FFB98D33",
    Investor: "#F8E5E5",
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-[#a08070] font-medium">Good morning,</p>
            <h1 className="text-xl font-bold text-[#2d1810]">{user.name.split(" ")[0]} 👋</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#FEDEE9] px-3 py-1.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-[#d45060]" />
              <span className="text-xs font-bold text-[#a03040]">{user.streak} day streak</span>
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#654633] font-bold text-sm"
              style={{ backgroundColor: levelColors[user.level] }}
            >
              {user.name[0]}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center shadow-sm">
            <div className="w-9 h-9 bg-[#FEDEE9] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Flame className="w-4 h-4 text-[#d45060]" />
            </div>
            <p className="text-lg font-bold text-[#2d1810]">{user.streak}</p>
            <p className="text-[10px] text-[#a08070] font-medium">Day Streak</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center shadow-sm">
            <div className="w-9 h-9 bg-[#EAEAF4] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Zap className="w-4 h-4 text-[#6060c0]" />
            </div>
            <p className="text-lg font-bold text-[#2d1810]">{user.xp}</p>
            <p className="text-[10px] text-[#a08070] font-medium">XP Points</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center shadow-sm">
            <div className="w-9 h-9 bg-[#FFB98D33] rounded-xl flex items-center justify-center mx-auto mb-2">
              <Coins className="w-4 h-4 text-[#c07030]" />
            </div>
            <p className="text-lg font-bold text-[#2d1810]">{user.finCoins}</p>
            <p className="text-[10px] text-[#a08070] font-medium">FinCoins</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#F8E5E5] shadow-sm mb-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-bold text-[#2d1810]">Your Progress</p>
              <p className="text-xs text-[#a08070]">Level: <span className="font-semibold text-[#654633]">{user.level}</span></p>
            </div>
            <span className="text-lg font-bold text-[#654633]">{progressPct}%</span>
          </div>
          <div className="w-full h-3 bg-[#F8E5E5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#654633] rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-xs text-[#a08070] mt-2">{completedCount} of {totalModules} modules completed</p>
        </div>

        {user.badges.length > 0 && (
          <div className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm mb-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-bold text-[#2d1810]">Recent Badges</p>
              <button onClick={() => navigate("/badges")} className="text-xs text-[#654633] font-semibold cursor-pointer hover:underline">
                View All →
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {user.badges.slice(0, 3).map((b, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-[#FAF5EE] border border-[#F8E5E5] rounded-full px-3 py-1.5">
                  <Award className="w-3 h-3 text-[#FFB98D]" />
                  <span className="text-xs font-medium text-[#654633]">{b}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <h2 className="text-sm font-bold text-[#2d1810] mb-3">Continue Learning</h2>
        <div className="space-y-3 mb-5">
          {lessons.map((lesson) => {
            const done = lesson.modules.filter((m) => user.completedModules.includes(m.id)).length;
            return (
              <div
                key={lesson.id}
                onClick={() => navigate(`/lesson/${lesson.id}/module/${lesson.modules[0].id}`)}
                className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: lesson.number === 1 ? "#FEDEE9" : lesson.number === 2 ? "#EAEAF4" : "#F8E5E5" }}
                  >
                    {lesson.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#2d1810]">{lesson.title}</p>
                    <p className="text-xs text-[#a08070]">{done}/{lesson.modules.length} modules</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#c0a090]" />
              </div>
            );
          })}
        </div>

        <div className="bg-[#654633] rounded-2xl p-5 mb-5 text-[#FAF5EE]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold mb-1">Mock Wallet</p>
              <p className="text-2xl font-extrabold">🪙 {user.finCoins}</p>
              <p className="text-xs text-[#d4b098] mt-0.5">FinCoins available</p>
            </div>
            <button
              onClick={() => navigate("/simulator")}
              className="bg-[#FFB98D] text-[#3d2010] font-bold text-xs px-4 py-2 rounded-xl hover:bg-[#ffa870] transition-colors"
            >
              Simulator →
            </button>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
