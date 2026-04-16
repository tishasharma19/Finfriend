import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { BookOpen, ExternalLink, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

const articles = [
  { id: 1, title: "How to Build a 3-Month Emergency Fund", topic: "Savings", author: "Certified Financial Advisor", time: "5 min read", bg: "#FEDEE9" },
  { id: 2, title: "Understanding Your Credit Report", topic: "Debt", author: "Money Coach", time: "7 min read", bg: "#EAEAF4" },
  { id: 3, title: "Tax Basics Every Young Adult Should Know", topic: "Tax", author: "Tax Consultant", time: "8 min read", bg: "#F8E5E5" },
  { id: 4, title: "Starting to Invest: Where to Begin", topic: "Investing", author: "Investment Advisor", time: "6 min read", bg: "#FFB98D33" },
  { id: 5, title: "Debt Avalanche vs Snowball Method", topic: "Debt", author: "Certified Financial Advisor", time: "4 min read", bg: "#FEDEE9" },
];

const subsidyQuestions = [
  { label: "Country / State", type: "select", options: ["India", "Nigeria", "Kenya", "UAE", "UK", "USA"] },
  { label: "Income Range", type: "select", options: ["Below ₹1L", "₹1L–₹3L", "₹3L–₹6L", "₹6L–₹10L", "Above ₹10L"] },
  { label: "Household Size", type: "select", options: ["1 person", "2–3 people", "4–5 people", "6+ people"] },
  { label: "Employment Status", type: "select", options: ["Employed", "Self-Employed", "Unemployed", "Student"] },
];

const mockSchemes = [
  { name: "Pradhan Mantri Jan Dhan Yojana", desc: "Free bank account with ₹10,000 overdraft facility", link: "#" },
  { name: "Atal Pension Yojana", desc: "Government-backed pension scheme for unorganized sector workers", link: "#" },
  { name: "PM Kisan Samman Nidhi", desc: "₹6,000/year direct income support for eligible farmers", link: "#" },
];

const topicColors: Record<string, string> = {
  Savings: "#FEDEE9",
  Debt: "#EAEAF4",
  Tax: "#F8E5E5",
  Investing: "#FFB98D33",
};

export default function Advice() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [subsidyForm, setSubsidyForm] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  const filters = ["All", "Savings", "Debt", "Tax", "Investing"];
  const filtered = articles.filter((a) => activeFilter === "All" || a.topic === activeFilter);

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-[#2d1810] mb-1">Financial Advice Hub</h1>
        <p className="text-sm text-[#a08070] mb-5">Curated guidance from certified advisors</p>

        <div className="bg-[#FAF5EE] border border-[#F8E5E5] rounded-xl p-3 text-xs text-[#a08070] mb-5 flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-[#654633] flex-shrink-0 mt-0.5" />
          <span>Content is for educational purposes only and does not constitute personalised financial advice.</span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                activeFilter === f ? "bg-[#654633] text-[#FAF5EE]" : "bg-white border border-[#F8E5E5] text-[#a08070] hover:bg-[#FAF5EE]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3 mb-7">
          {filtered.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: article.bg }}>
                      <BookOpen className="w-4 h-4 text-[#654633]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2d1810]">{article.title}</p>
                      <p className="text-xs text-[#a08070] mt-0.5">{article.author} · {article.time}</p>
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: topicColors[article.topic], color: "#654633" }}
                  >
                    {article.topic}
                  </span>
                </div>
                <button
                  onClick={() => setExpandedArticle(expandedArticle === article.id ? null : article.id)}
                  className="flex items-center gap-1.5 mt-3 text-xs text-[#654633] font-semibold hover:underline"
                >
                  {expandedArticle === article.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  {expandedArticle === article.id ? "Hide" : "Read article"}
                </button>
              </div>
              {expandedArticle === article.id && (
                <div className="px-4 pb-4 border-t border-[#FAF5EE]">
                  <p className="text-sm text-[#6a4a3a] leading-relaxed pt-3">
                    This is a summary of key concepts covered in this article. Financial literacy starts with understanding the basics and gradually building on each concept. Certified advisors recommend starting with your personal situation before applying any general advice to ensure the best outcomes for your unique circumstances.
                  </p>
                  <button className="flex items-center gap-1.5 mt-3 text-xs text-[#654633] font-semibold bg-[#FAF5EE] px-3 py-1.5 rounded-lg hover:bg-[#F8E5E5] transition-colors">
                    <ExternalLink className="w-3 h-3" /> Read Full Article
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-5">
          <h2 className="text-sm font-bold text-[#2d1810] mb-1">Government Subsidy Checker</h2>
          <p className="text-xs text-[#a08070] mb-4">Find schemes you may be eligible for</p>

          <div className="space-y-3">
            {subsidyQuestions.map((q, i) => (
              <div key={i}>
                <label className="block text-xs font-semibold text-[#3d2010] mb-1.5">{q.label}</label>
                <select
                  value={subsidyForm[q.label] || ""}
                  onChange={(e) => setSubsidyForm((f) => ({ ...f, [q.label]: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#F8E5E5] bg-[#FAF5EE] text-[#2d1810] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm"
                >
                  <option value="">Select...</option>
                  {q.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowResults(true)}
            className="w-full mt-4 bg-[#654633] text-[#FAF5EE] font-semibold py-3 rounded-xl hover:bg-[#533827] transition-colors text-sm"
          >
            Check Eligibility
          </button>

          {showResults && (
            <div className="mt-4 space-y-3">
              <p className="text-xs font-bold text-[#2d1810]">Schemes you may qualify for:</p>
              {mockSchemes.map((s, i) => (
                <div key={i} className="p-3 bg-[#FAF5EE] rounded-xl border border-[#F8E5E5]">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#654633] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#2d1810]">{s.name}</p>
                      <p className="text-[11px] text-[#a08070]">{s.desc}</p>
                      <button className="text-[11px] text-[#654633] font-semibold underline mt-0.5">Learn more →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Navbar />
    </div>
  );
}
