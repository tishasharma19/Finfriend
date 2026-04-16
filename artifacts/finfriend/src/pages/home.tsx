import { Link } from "wouter";
import { ArrowRight, BookOpen, TrendingUp, Star, Zap, Users, Globe } from "lucide-react";

const testimonials = [
  { name: "Priya M.", location: "Mumbai", quote: "FinFriend helped me save my first ₹10,000 in 3 months!", level: "Independent" },
  { name: "Aisha K.", location: "Nairobi", quote: "I finally understand how to budget with the 50/30/20 rule.", level: "Beginner" },
  { name: "Fatima R.", location: "Dubai", quote: "The mock investing simulator gave me confidence to start real investing.", level: "Confident" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5EFE6] overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[#FAF5EE]/90 backdrop-blur-sm border-b border-[#F8E5E5] px-5 py-3 flex items-center justify-between max-w-2xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#654633] flex items-center justify-center">
            <span className="text-white font-bold text-sm">FF</span>
          </div>
          <span className="font-bold text-[#654633] text-lg">FinFriend</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <button className="text-sm text-[#654633] font-medium px-4 py-1.5 rounded-xl hover:bg-[#F8E5E5] transition-colors">
              Log In
            </button>
          </Link>
          <Link href="/signup">
            <button className="text-sm bg-[#654633] text-[#FAF5EE] font-semibold px-4 py-1.5 rounded-xl hover:bg-[#533827] transition-colors">
              Get Started
            </button>
          </Link>
        </div>
      </header>

      <section className="max-w-2xl mx-auto px-5 pt-12 pb-10 text-center">
        <div className="inline-flex items-center gap-2 bg-[#FEDEE9] text-[#a05060] text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
          <Zap className="w-3 h-3" /> Gamified Financial Learning
        </div>
        <h1 className="text-4xl font-extrabold text-[#2d1810] leading-tight mb-4">
          Learn Money.<br />
          <span className="text-[#654633]">Build Your Future.</span>
        </h1>
        <p className="text-[#8a6a5a] text-base mb-8 leading-relaxed">
          Master personal finance through lessons, quizzes, and real-world simulations — designed for beginners, built for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link href="/signup">
            <button className="flex items-center justify-center gap-2 bg-[#654633] text-[#FAF5EE] font-semibold px-7 py-3.5 rounded-2xl hover:bg-[#533827] transition-all shadow-md text-sm">
              Get Started for Free <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/testimonials">
            <button className="flex items-center justify-center gap-2 bg-white border border-[#F8E5E5] text-[#654633] font-semibold px-7 py-3.5 rounded-2xl hover:bg-[#FAF5EE] transition-colors text-sm">
              See How It Works
            </button>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 text-sm text-[#a08070]">
          <div className="flex items-center gap-1.5"><Users className="w-4 h-4" /> 50K+ Learners</div>
          <div className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> 12 Languages</div>
          <div className="flex items-center gap-1.5"><Star className="w-4 h-4" /> 4.9 Rating</div>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-5 pb-10">
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "🔥", title: "Daily Streaks", desc: "Stay motivated with daily learning goals", bg: "#FEDEE9" },
            { icon: "🪙", title: "Earn FinCoins", desc: "Get rewarded for every lesson completed", bg: "#FFB98D33" },
            { icon: "📈", title: "Mock Investing", desc: "Practice with simulated stock market", bg: "#EAEAF4" },
            { icon: "🏅", title: "Real Badges", desc: "Earn certificates you can share on LinkedIn", bg: "#F8E5E5" },
          ].map((f, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm">
              <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center text-xl" style={{ backgroundColor: f.bg }}>
                {f.icon}
              </div>
              <p className="font-bold text-[#2d1810] text-sm mb-1">{f.title}</p>
              <p className="text-[#a08070] text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-5 pb-10">
        <h2 className="text-xl font-bold text-[#2d1810] mb-4 text-center">What Our Learners Say</h2>
        <div className="space-y-3">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FEDEE9] flex items-center justify-center text-[#654633] font-bold text-sm flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-[#2d1810] text-sm">{t.name}</p>
                    <span className="text-xs text-[#a08070]">{t.location}</span>
                    <span className="text-xs bg-[#F8E5E5] text-[#654633] px-2 py-0.5 rounded-full font-medium">{t.level}</span>
                  </div>
                  <p className="text-[#6a4a3a] text-sm italic">"{t.quote}"</p>
                  <div className="flex mt-1">{"★★★★★".split("").map((s, si) => <span key={si} className="text-[#FFB98D] text-xs">{s}</span>)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link href="/testimonials">
            <button className="text-sm text-[#654633] font-semibold underline">View All Stories →</button>
          </Link>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-5 pb-16">
        <div className="bg-[#654633] rounded-3xl p-7 text-center text-[#FAF5EE]">
          <h2 className="text-2xl font-bold mb-2">Start Your Journey Today</h2>
          <p className="text-[#d4b098] text-sm mb-5">Join thousands of learners building financial confidence.</p>
          <Link href="/signup">
            <button className="bg-[#FFB98D] text-[#3d2010] font-bold px-8 py-3 rounded-2xl hover:bg-[#ffa870] transition-colors text-sm">
              Create Free Account
            </button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#F8E5E5] bg-[#FAF5EE] px-5 py-6 max-w-2xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 text-sm text-[#a08070] mb-3">
          <Link href="/"><span className="hover:text-[#654633] cursor-pointer">About</span></Link>
          <Link href="/testimonials"><span className="hover:text-[#654633] cursor-pointer">Community</span></Link>
          <Link href="/advice"><span className="hover:text-[#654633] cursor-pointer">Financial Advice</span></Link>
          <span className="hover:text-[#654633] cursor-pointer">Privacy Policy</span>
          <span className="hover:text-[#654633] cursor-pointer">Accessibility</span>
        </div>
        <p className="text-center text-xs text-[#c0a090]">© 2026 FinFriend. Empowering financial literacy worldwide.</p>
      </footer>
    </div>
  );
}
