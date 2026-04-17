import { ReactNode } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { BookOpen, TrendingUp, MapPin, Award, User, Home } from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/learning-hub", icon: BookOpen, label: "Learn" },
  { href: "/simulator", icon: TrendingUp, label: "Simulate" },
  { href: "/find-atm", icon: MapPin, label: "ATM" },
  { href: "/badges", icon: Award, label: "Badges" },
  { href: "/profile", icon: User, label: "Profile" },
];

interface Props {
  children: ReactNode;
  noPadding?: boolean;
}

export function AppLayout({ children, noPadding }: Props) {
  const { user } = useAuth();
  const [location, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex flex-col">
      <div className="flex flex-1 max-w-[1400px] mx-auto w-full">
        <aside className="hidden lg:flex flex-col w-64 shrink-0 sticky top-0 h-screen pt-6 pb-6 px-4 border-r border-[#F0E8DC] bg-[#FAF5EE]/70">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 mb-8 group text-left"
          >
            <div className="w-9 h-9 bg-[#654633] rounded-xl flex items-center justify-center group-hover:bg-[#533827] transition-colors">
              <span className="text-[#FAF5EE] font-extrabold text-sm tracking-tight">FF</span>
            </div>
            <span className="font-bold text-[#2d1810] text-lg group-hover:text-[#654633] transition-colors">FinFriend</span>
          </button>

          {user && (
            <div className="bg-white rounded-2xl border border-[#F8E5E5] p-4 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEDEE9] flex items-center justify-center font-bold text-[#654633]">
                  {user.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2d1810] leading-tight">{user.name.split(" ")[0]}</p>
                  <p className="text-[10px] text-[#a08070]">{user.level}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="bg-[#FEDEE9] rounded-xl p-2 text-center">
                  <p className="text-xs font-bold text-[#a03050]">{user.streak}</p>
                  <p className="text-[9px] text-[#c06070]">streak</p>
                </div>
                <div className="bg-[#EAEAF4] rounded-xl p-2 text-center">
                  <p className="text-xs font-bold text-[#5050a0]">{user.xp}</p>
                  <p className="text-[9px] text-[#8080c0]">XP</p>
                </div>
                <div className="bg-[#FAF5EE] rounded-xl p-2 text-center">
                  <p className="text-xs font-bold text-[#c07030]">{user.finCoins}</p>
                  <p className="text-[9px] text-[#a08060]">coins</p>
                </div>
              </div>
            </div>
          )}

          <nav className="flex-1 space-y-1">
            {navItems.map(({ href, icon: Icon, label }) => {
              const active = location === href || location.startsWith(href + "/");
              return (
                <button
                  key={href}
                  onClick={() => navigate(href)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                    active
                      ? "bg-[#654633] text-[#FAF5EE]"
                      : "text-[#6a4a3a] hover:bg-[#F8E5E5] hover:text-[#2d1810]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 bg-[#654633] rounded-2xl p-4 text-[#FAF5EE]">
            <p className="text-xs font-bold mb-1">🎯 Daily Goal</p>
            <p className="text-[10px] text-[#d4b098] mb-2">Complete 1 module today</p>
            <div className="w-full h-1.5 bg-[#533827] rounded-full overflow-hidden">
              <div className="h-full bg-[#FFB98D] rounded-full w-1/3" />
            </div>
          </div>
        </aside>

        <main className={`flex-1 min-w-0 ${noPadding ? "" : "pb-24 lg:pb-8"}`}>
          <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#FAF5EE]/90 backdrop-blur-md border-b border-[#F0E8DC] h-14 flex items-center px-4">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 group"
            >
              <div className="w-7 h-7 bg-[#654633] rounded-lg flex items-center justify-center">
                <span className="text-[#FAF5EE] font-extrabold text-[10px]">FF</span>
              </div>
              <span className="font-bold text-[#2d1810] text-sm">FinFriend</span>
            </button>
          </div>
          <div className="lg:hidden h-14" />
          {children}
        </main>
      </div>
    </div>
  );
}
