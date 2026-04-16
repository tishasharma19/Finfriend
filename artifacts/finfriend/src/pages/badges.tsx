import { useAuth } from "@/context/auth";
import { Navbar } from "@/components/navbar";
import { Award, Download, Share2, Lock } from "lucide-react";

const allBadges = [
  { id: "First Budget", icon: "🌱", desc: "Complete Budget module", color: "#FEDEE9" },
  { id: "Emergency Fund Builder", icon: "🛡️", desc: "Save for 3 months emergency", color: "#EAEAF4" },
  { id: "Investment Explorer", icon: "📈", desc: "Make first simulated trade", color: "#F8E5E5" },
  { id: "On Fire", icon: "🔥", desc: "Achieve 7-day streak", color: "#FFB98D33" },
  { id: "10 Lessons Done", icon: "💡", desc: "Complete 10 lessons", color: "#FEDEE9" },
  { id: "Quiz Master", icon: "🏆", desc: "Score 100% on any quiz", color: "#F8E5E5" },
  { id: "Money Savvy", icon: "💰", desc: "Complete Lesson 1", color: "#EAEAF4" },
  { id: "Budget Boss", icon: "📊", desc: "Complete Lesson 2", color: "#FEDEE9" },
];

const certificates = [
  { title: "Beginner Certificate", desc: "Complete Level 1", icon: "🌱", unlocked: false },
  { title: "Independent Learner", desc: "Complete Level 2", icon: "🔵", unlocked: false },
  { title: "Confident with Money", desc: "Complete Level 3", icon: "🟣", unlocked: false },
  { title: "FinLit Investor", desc: "Complete all 4 levels", icon: "🏆", unlocked: false },
];

export default function Badges() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-[#2d1810] mb-1">Badges & Rewards</h1>
        <p className="text-sm text-[#a08070] mb-5">Collect badges as you learn and grow</p>

        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center">
            <p className="text-2xl font-bold text-[#654633]">{user.badges.length}</p>
            <p className="text-xs text-[#a08070]">Badges Earned</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center">
            <p className="text-2xl font-bold text-[#654633]">{allBadges.length - user.badges.length}</p>
            <p className="text-xs text-[#a08070]">To Unlock</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 border border-[#F8E5E5] text-center">
            <p className="text-2xl font-bold text-[#654633]">0</p>
            <p className="text-xs text-[#a08070]">Certificates</p>
          </div>
        </div>

        <h2 className="text-sm font-bold text-[#2d1810] mb-3">Your Badges</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {allBadges.map((badge) => {
            const earned = user.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm ${!earned ? "opacity-50" : ""}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 mx-auto"
                  style={{ backgroundColor: earned ? badge.color : "#F5EFE6" }}
                >
                  {earned ? badge.icon : <Lock className="w-5 h-5 text-[#c0a090]" />}
                </div>
                <p className="text-xs font-bold text-[#2d1810] text-center mb-0.5">{badge.id}</p>
                <p className="text-[10px] text-[#a08070] text-center">{badge.desc}</p>
                {earned && (
                  <div className="mt-2 flex justify-center">
                    <span className="text-[10px] bg-[#FEDEE9] text-[#a04050] px-2 py-0.5 rounded-full font-semibold">Earned!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <h2 className="text-sm font-bold text-[#2d1810] mb-3">Certificates</h2>
        <div className="space-y-3">
          {certificates.map((cert, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FAF5EE] rounded-xl flex items-center justify-center text-2xl">
                  {cert.unlocked ? cert.icon : <Lock className="w-5 h-5 text-[#c0a090]" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2d1810]">{cert.title}</p>
                  <p className="text-xs text-[#a08070]">{cert.desc}</p>
                </div>
              </div>
              {cert.unlocked ? (
                <div className="flex gap-2">
                  <button className="p-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F8E5E5] transition-colors">
                    <Download className="w-4 h-4 text-[#654633]" />
                  </button>
                  <button className="p-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F8E5E5] transition-colors">
                    <Share2 className="w-4 h-4 text-[#654633]" />
                  </button>
                </div>
              ) : (
                <span className="text-[10px] bg-[#F5EFE6] text-[#c0a090] px-2 py-1 rounded-full border border-[#F8E5E5]">Locked</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <Navbar />
    </div>
  );
}
