import { Link, useLocation } from "wouter";
import { Home, BookOpen, TrendingUp, MapPin, Award, User } from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/learning-hub", icon: BookOpen, label: "Learn" },
  { href: "/simulator", icon: TrendingUp, label: "Simulate" },
  { href: "/find-atm", icon: MapPin, label: "Find ATM" },
  { href: "/badges", icon: Award, label: "Badges" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#F8E5E5] bg-[#FAF5EE] backdrop-blur-sm">
      <div className="flex items-center justify-around px-2 py-2 max-w-xl mx-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = location === href || (href === "/learning-hub" && location.startsWith("/lesson"));
          return (
            <Link key={href} href={href}>
              <button
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                  isActive
                    ? "text-[#654633]"
                    : "text-[#a08070]"
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-all ${isActive ? "bg-[#FFB98D]/30" : ""}`}>
                  <Icon className={`w-5 h-5 ${isActive ? "text-[#654633]" : "text-[#c0a090]"}`} strokeWidth={isActive ? 2.5 : 1.8} />
                </div>
                <span className={`text-[10px] font-medium ${isActive ? "text-[#654633]" : "text-[#b09080]"}`}>{label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
