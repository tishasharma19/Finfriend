import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { Navbar } from "@/components/navbar";
import { User, Bell, Accessibility, LogOut, ChevronRight, Edit2, Moon, Sun } from "lucide-react";

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const [, navigate] = useLocation();
  const [editName, setEditName] = useState(false);
  const [nameVal, setNameVal] = useState(user?.name || "");
  const [notifications, setNotifications] = useState({
    streak: true,
    newLesson: true,
    badge: true,
    subsidy: false,
  });
  const [fontSize, setFontSize] = useState("Medium");
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const levelColors: Record<string, string> = {
    Beginner: "#FEDEE9",
    Independent: "#EAEAF4",
    Confident: "#FFB98D",
    Investor: "#F8E5E5",
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-[#2d1810] mb-5">My Profile</h1>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-4">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-[#654633]"
              style={{ backgroundColor: levelColors[user.level] }}
            >
              {user.name[0]}
            </div>
            <div className="flex-1">
              {editName ? (
                <div className="flex gap-2">
                  <input
                    value={nameVal}
                    onChange={(e) => setNameVal(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-[#F8E5E5] text-sm text-[#2d1810] focus:outline-none focus:ring-2 focus:ring-[#654633]/30"
                  />
                  <button
                    onClick={() => { updateUser({ name: nameVal }); setEditName(false); }}
                    className="px-3 py-1.5 bg-[#654633] text-[#FAF5EE] text-xs font-semibold rounded-xl"
                  >Save</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <p className="font-bold text-[#2d1810]">{user.name}</p>
                  <button onClick={() => setEditName(true)} className="text-[#a08070] hover:text-[#654633] transition-colors">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <p className="text-xs text-[#a08070]">@{user.username}</p>
              <span
                className="inline-block mt-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: levelColors[user.level], color: "#654633" }}
              >
                {user.level}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#FAF5EE]">
            {[
              { label: "XP", value: user.xp },
              { label: "Streak", value: `${user.streak}d` },
              { label: "FinCoins", value: user.finCoins },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-lg font-extrabold text-[#654633]">{s.value}</p>
                <p className="text-[10px] text-[#a08070]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-[#654633]" />
            <h2 className="text-sm font-bold text-[#2d1810]">Notifications</h2>
          </div>
          <div className="space-y-3">
            {Object.entries(notifications).map(([key, val]) => {
              const labels: Record<string, string> = {
                streak: "Daily streak reminder",
                newLesson: "New lesson available",
                badge: "Badge earned",
                subsidy: "Subsidy scheme alerts",
              };
              return (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-[#3d2010]">{labels[key]}</span>
                  <button
                    onClick={() => setNotifications((n) => ({ ...n, [key]: !val }))}
                    className={`w-11 h-6 rounded-full transition-colors relative ${val ? "bg-[#654633]" : "bg-[#F8E5E5]"}`}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${val ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Accessibility className="w-4 h-4 text-[#654633]" />
            <h2 className="text-sm font-bold text-[#2d1810]">Accessibility</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#3d2010]">Font Size</span>
              <div className="flex gap-1">
                {["Small", "Medium", "Large"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                      fontSize === size ? "bg-[#654633] text-[#FAF5EE]" : "bg-[#FAF5EE] text-[#a08070]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#3d2010]">High Contrast</span>
              <button
                onClick={() => setHighContrast((v) => !v)}
                className={`w-11 h-6 rounded-full transition-colors relative ${highContrast ? "bg-[#654633]" : "bg-[#F8E5E5]"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${highContrast ? "left-5" : "left-0.5"}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#3d2010]">Screen Reader Support</span>
              <span className="text-xs text-[#654633] font-medium bg-[#FAF5EE] px-2 py-0.5 rounded-full">Enabled</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-4 mb-4 space-y-0.5">
          {[
            { label: "Email", value: user.email },
            { label: "Username", value: `@${user.username}` },
            { label: "Level", value: user.level },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-[#FAF5EE] last:border-0">
              <span className="text-xs text-[#a08070]">{item.label}</span>
              <span className="text-sm font-medium text-[#3d2010]">{item.value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between py-2.5">
            <span className="text-xs text-[#a08070]">Language</span>
            <button className="flex items-center gap-1 text-sm font-medium text-[#654633]">
              English <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-100 text-red-500 font-semibold text-sm hover:bg-red-50 transition-colors mb-4"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>

        <button className="w-full text-center text-xs text-[#c0a090] hover:text-red-400 transition-colors pb-4">
          Delete Account
        </button>
      </div>
      <Navbar />
    </div>
  );
}
