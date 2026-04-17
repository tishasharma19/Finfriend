import { useLocation } from "wouter";
import { ArrowRight, BookOpen, TrendingUp, Star, Zap, Users, Globe, Award, MapPin, Shield } from "lucide-react";

const testimonials = [
  { name: "Tanishka M.", location: "Rajasthan", quote: "FinFriend helped me save my first ₹10,000 in 3 months!", level: "Independent", stars: 4.5 },
  { name: "Raashi B.", location: "Rajasthan", quote: "I finally understand how to budget with the 50/30/20 rule.", level: "Beginner", stars: 4.5 },
  { name: "Jyoti T.", location: "Rajasthan", quote: "The mock investing simulator gave me confidence to start real investing.", level: "Confident", stars: 5.0 },
];

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <>
      {[...Array(full)].map((_, i) => <span key={`f${i}`} className="text-[#FFB98D] text-sm">★</span>)}
      {half && <span key="h" className="text-sm" style={{ color: "#FFB98D", opacity: 0.5 }}>★</span>}
      {[...Array(empty)].map((_, i) => <span key={`e${i}`} className="text-sm" style={{ color: "#e0c0a0" }}>★</span>)}
    </>
  );
}

const features = [
  { icon: "🔥", title: "Daily Streaks", desc: "Stay motivated with daily learning goals and streak rewards", bg: "#FEDEE9" },
  { icon: "🪙", title: "Earn FinCoins", desc: "Get rewarded for every lesson and quiz you complete", bg: "#FFB98D33" },
  { icon: "📈", title: "Mock Investing", desc: "Practice with a risk-free simulated stock market", bg: "#EAEAF4" },
  { icon: "🏅", title: "Real Certificates", desc: "Earn certificates you can share on LinkedIn and résumés", bg: "#F8E5E5" },
  { icon: "🏦", title: "Find ATMs & Banks", desc: "Locate women-friendly and government banking services near you", bg: "#FEDEE9" },
  { icon: "📋", title: "Subsidy Checker", desc: "Discover government schemes you're eligible for", bg: "#EAEAF4" },
];

export default function Home() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-screen bg-[#F5EFE6] overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[#FAF5EE]/90 backdrop-blur-md border-b border-[#F0E8DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-[#654633] flex items-center justify-center group-hover:bg-[#533827] transition-colors">
              <span className="text-white font-bold text-xs">FF</span>
            </div>
            <span className="font-bold text-[#654633] text-lg tracking-tight">FinFriend</span>
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#a08070]">
            <button onClick={() => navigate("/testimonials")} className="hover:text-[#654633] font-medium transition-colors">Community</button>
            <button onClick={() => navigate("/advice")} className="hover:text-[#654633] font-medium transition-colors">Advice</button>
            <button onClick={() => navigate("/find-atm")} className="hover:text-[#654633] font-medium transition-colors">Find ATMs</button>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-[#654633] font-medium px-4 py-2 rounded-xl hover:bg-[#F8E5E5] transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="text-sm bg-[#654633] text-[#FAF5EE] font-semibold px-4 py-2 rounded-xl hover:bg-[#533827] transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FEDEE9] text-[#a05060] text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              <Zap className="w-3 h-3" /> Gamified Financial Learning
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#2d1810] leading-tight mb-5">
              Learn Money.<br />
              <span className="text-[#654633]">Build Your Future.</span>
            </h1>
            <p className="text-[#8a6a5a] text-base lg:text-lg mb-8 leading-relaxed max-w-lg">
              Master personal finance through lessons, quizzes, and real-world simulations — designed for beginners, built for everyone.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={() => navigate("/signup")}
                className="flex items-center gap-2 bg-[#654633] text-[#FAF5EE] font-semibold px-7 py-3.5 rounded-2xl hover:bg-[#533827] transition-all shadow-md text-sm"
              >
                Get Started for Free <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate("/testimonials")}
                className="flex items-center gap-2 bg-white border border-[#F8E5E5] text-[#654633] font-semibold px-7 py-3.5 rounded-2xl hover:bg-[#FAF5EE] transition-colors text-sm"
              >
                See How It Works
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#a08070]">
              <div className="flex items-center gap-1.5"><Users className="w-4 h-4" /> 50K+ Learners</div>
              <div className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> 12 Languages</div>
              <div className="flex items-center gap-1.5"><Star className="w-4 h-4 text-[#FFB98D] fill-[#FFB98D]" /> 4.9 Rating</div>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            {[
              { icon: "💰", title: "3 Full Lessons", sub: "Beginner to Investor", bg: "#FEDEE9" },
              { icon: "🎯", title: "Module Quizzes", sub: "Test after each module", bg: "#EAEAF4" },
              { icon: "📈", title: "Invest Safely", sub: "FinCoin simulator", bg: "#F8E5E5" },
              { icon: "🏆", title: "Earn Badges", sub: "Share your progress", bg: "#FFB98D33" },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[#F8E5E5] shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl mb-3 flex items-center justify-center text-2xl" style={{ backgroundColor: c.bg }}>
                  {c.icon}
                </div>
                <p className="font-bold text-[#2d1810] text-sm">{c.title}</p>
                <p className="text-[#a08070] text-xs mt-0.5">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-14">
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#2d1810] mb-2">Everything You Need</h2>
          <p className="text-[#a08070] text-sm">A complete financial literacy toolkit — all in one place</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#F8E5E5] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center text-xl" style={{ backgroundColor: f.bg }}>
                {f.icon}
              </div>
              <p className="font-bold text-[#2d1810] text-sm mb-1">{f.title}</p>
              <p className="text-[#a08070] text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-14">
        <h2 className="text-2xl font-bold text-[#2d1810] mb-6 text-center">What Our Learners Say</h2>
        <div className="grid lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#F8E5E5] shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#FEDEE9] flex items-center justify-center text-[#654633] font-bold text-sm flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-[#2d1810] text-sm">{t.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-[#a08070]">{t.location}</span>
                    <span className="text-[10px] bg-[#F8E5E5] text-[#654633] px-1.5 py-0.5 rounded-full font-medium">{t.level}</span>
                  </div>
                </div>
              </div>
              <p className="text-[#6a4a3a] text-sm italic leading-relaxed">"{t.quote}"</p>
              <div className="flex mt-2">{renderStars(t.stars)}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <button
            onClick={() => navigate("/testimonials")}
            className="text-sm text-[#654633] font-semibold underline hover:text-[#533827] transition-colors"
          >
            View All Stories →
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="bg-[#654633] rounded-3xl p-8 lg:p-12 text-center text-[#FAF5EE]">
          <h2 className="text-2xl lg:text-3xl font-bold mb-2">Start Your Journey Today</h2>
          <p className="text-[#d4b098] text-sm lg:text-base mb-6 max-w-lg mx-auto">Join thousands of learners building financial confidence — completely free.</p>
          <button
            onClick={() => navigate("/signup")}
            className="bg-[#FFB98D] text-[#3d2010] font-bold px-8 py-3.5 rounded-2xl hover:bg-[#ffa870] transition-colors text-sm"
          >
            Create Free Account →
          </button>
        </div>
      </section>

      <footer className="border-t border-[#F8E5E5] bg-[#FAF5EE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#654633] flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">FF</span>
            </div>
            <span className="font-bold text-[#654633] text-sm">FinFriend</span>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-sm text-[#a08070]">
            <button onClick={() => navigate("/testimonials")} className="hover:text-[#654633] cursor-pointer transition-colors">Community</button>
            <button onClick={() => navigate("/advice")} className="hover:text-[#654633] cursor-pointer transition-colors">Financial Advice</button>
            <span className="hover:text-[#654633] cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-[#654633] cursor-pointer transition-colors">Accessibility</span>
          </div>
          <p className="text-xs text-[#c0a090]">© 2026 FinFriend</p>
        </div>
      </footer>
    </div>
  );
}
