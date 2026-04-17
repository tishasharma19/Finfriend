import { useState } from "react";
import { useLocation } from "wouter";
import { Star, ArrowLeft, Send } from "lucide-react";

const testimonialData = [
  { name: "Priya Mehta", location: "Rajasthan", quote: "I was completely clueless about money. FinFriend taught me to save ₹15,000 in just 4 months. The gamification keeps me coming back!", level: "Independent", age: "22–25", stars: 4.5 },
  { name: "Swati B.", location: "Rajasthan", quote: "The budget module changed my life. I finally stopped living paycheck to paycheck after learning the 50/30/20 rule.", level: "Beginner", age: "26–35", stars: 4.0 },
  { name: "Fatima Al-Rashid", location: "Rajasthan", quote: "As a housewife, I always depended on my husband for finances. FinFriend gave me the confidence to understand and manage our money.", level: "Confident", age: "36+", stars: 5.0 },
  { name: "Sunita Rao", location: "Rajasthan", quote: "The investment simulator let me practice risk-free. Now I've made my first real SIP investment!", level: "Investor", age: "26–35", stars: 4.5 },
  { name: "Prerna S.", location: "Rajasthan", quote: "Learning about emergency funds was eye-opening. I've now built a 2-month cushion for my family.", level: "Beginner", age: "18–25", stars: 3.5 },
  { name: "Teena K.", location: "Rajasthan", quote: "Earning badges made learning fun. My daughter and I do the lessons together — it's become a family activity!", level: "Independent", age: "36+", stars: 4.0 },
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

const levelColors: Record<string, string> = {
  Beginner: "#FEDEE9",
  Independent: "#EAEAF4",
  Confident: "#FFB98D33",
  Investor: "#F8E5E5",
};

export default function Testimonials() {
  const [, navigate] = useLocation();
  const [filterLevel, setFilterLevel] = useState("All");
  const [filterAge, setFilterAge] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [storyForm, setStoryForm] = useState({ name: "", location: "", story: "", consent: false });

  const levels = ["All", "Beginner", "Independent", "Confident", "Investor"];
  const ages = ["All", "Under 18", "18–25", "26–35", "36+"];

  const filtered = testimonialData.filter((t) => {
    const matchLevel = filterLevel === "All" || t.level === filterLevel;
    const matchAge = filterAge === "All" || t.age === filterAge;
    return matchLevel && matchAge;
  });

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-10">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-sm text-[#a08070] hover:text-[#654633] mb-5 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <h1 className="text-2xl font-bold text-[#2d1810] mb-1">Community Stories</h1>
        <p className="text-sm text-[#a08070] mb-5">Real stories from real learners around the world</p>

        <div className="mb-4">
          <p className="text-xs font-semibold text-[#3d2010] mb-2">Filter by Level</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {levels.map((l) => (
              <button key={l} onClick={() => setFilterLevel(l)}
                className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                  filterLevel === l ? "bg-[#654633] text-[#FAF5EE]" : "bg-white border border-[#F8E5E5] text-[#a08070] hover:bg-[#FAF5EE]"
                }`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <p className="text-xs font-semibold text-[#3d2010] mb-2">Filter by Age</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {ages.map((a) => (
              <button key={a} onClick={() => setFilterAge(a)}
                className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                  filterAge === a ? "bg-[#FFB98D] text-[#3d2010]" : "bg-white border border-[#F8E5E5] text-[#a08070] hover:bg-[#FAF5EE]"
                }`}>{a}</button>
            ))}
          </div>
        </div>

        <div className="space-y-4 mb-7">
          {filtered.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#F8E5E5] shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-[#654633] text-base flex-shrink-0"
                  style={{ backgroundColor: levelColors[t.level] }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-[#2d1810] text-sm">{t.name}</p>
                  <p className="text-xs text-[#a08070]">{t.location} · Age {t.age}</p>
                </div>
                <span className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: levelColors[t.level], color: "#654633" }}>
                  {t.level}
                </span>
              </div>
              <p className="text-sm text-[#6a4a3a] italic leading-relaxed mb-3">"{t.quote}"</p>
              <div className="flex">{renderStars(t.stars)}</div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-10 text-[#a08070]">
              <p className="text-sm">No stories found for selected filters.</p>
            </div>
          )}
        </div>

        {!showForm && !submitted && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-[#654633] text-[#FAF5EE] font-semibold py-3.5 rounded-2xl hover:bg-[#533827] transition-colors text-sm flex items-center justify-center gap-2 mb-6"
          >
            <Send className="w-4 h-4" /> Share Your Story
          </button>
        )}

        {showForm && !submitted && (
          <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-6">
            <h2 className="font-bold text-[#2d1810] mb-4">Share Your Story</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#3d2010] mb-1.5">Your Name</label>
                <input type="text" value={storyForm.name} onChange={(e) => setStoryForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-[#FAF5EE] text-[#2d1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#654633]/30"
                  placeholder="Your name" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3d2010] mb-1.5">Location</label>
                <input type="text" value={storyForm.location} onChange={(e) => setStoryForm((f) => ({ ...f, location: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-[#FAF5EE] text-[#2d1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#654633]/30"
                  placeholder="City, Country" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3d2010] mb-1.5">Your Story</label>
                <textarea value={storyForm.story} onChange={(e) => setStoryForm((f) => ({ ...f, story: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-[#FAF5EE] text-[#2d1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#654633]/30 resize-none"
                  placeholder="How did FinFriend help you?" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={storyForm.consent} onChange={(e) => setStoryForm((f) => ({ ...f, consent: e.target.checked }))}
                  className="rounded border-[#F8E5E5]" />
                <span className="text-xs text-[#a08070]">I consent to my story being published on FinFriend</span>
              </label>
              <div className="flex gap-2">
                <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl border border-[#F8E5E5] text-sm text-[#a08070] hover:bg-[#FAF5EE] transition-colors">Cancel</button>
                <button onClick={() => { if (storyForm.consent && storyForm.story) setSubmitted(true); }}
                  className="flex-1 py-2.5 rounded-xl bg-[#654633] text-[#FAF5EE] font-semibold text-sm hover:bg-[#533827] transition-colors">
                  Submit Story
                </button>
              </div>
            </div>
          </div>
        )}

        {submitted && (
          <div className="bg-[#FEDEE9] rounded-2xl p-5 text-center mb-6 border border-[#f0c0cc]">
            <p className="text-2xl mb-2">🎉</p>
            <p className="font-bold text-[#a03050] mb-1">Thank you for sharing!</p>
            <p className="text-sm text-[#c06070]">Your story will be reviewed and published soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
