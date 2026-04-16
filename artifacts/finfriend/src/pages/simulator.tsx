import { useState } from "react";
import { useAuth } from "@/context/auth";
import { Navbar } from "@/components/navbar";
import { TrendingUp, TrendingDown, Coins, AlertCircle, CheckCircle } from "lucide-react";

const mockAssets = [
  { id: "tech", name: "TechGrowth Fund", type: "Mutual Fund", price: 245, change: +3.2, icon: "💻", locked: false },
  { id: "bank", name: "SafeBank Stock", type: "Stock", price: 120, change: -1.5, icon: "🏦", locked: false },
  { id: "gold", name: "Gold ETF", type: "Fixed Deposit", price: 89, change: +0.8, icon: "🥇", locked: false },
  { id: "realty", name: "Real Estate Trust", type: "Real Estate", price: 500, change: +5.1, icon: "🏠", locked: true },
];

const scenarios = [
  {
    id: "raise",
    title: "You got a raise!",
    desc: "You received a 20% salary increase. What will you do?",
    icon: "💼",
    bg: "#FEDEE9",
    options: [
      { text: "Save 50% in emergency fund", outcome: "Smart! Your safety net grows stronger.", positive: true, coins: 50 },
      { text: "Splurge on lifestyle upgrades", outcome: "Short-term joy, but your future self may struggle.", positive: false, coins: -20 },
      { text: "Invest the extra in index funds", outcome: "Excellent! Compound interest will work for you.", positive: true, coins: 75 },
    ],
  },
  {
    id: "crash",
    title: "Market crashed 30%!",
    desc: "Your investments dropped significantly. What do you do?",
    icon: "📉",
    bg: "#F8E5E5",
    options: [
      { text: "Panic sell everything", outcome: "You locked in losses. Markets recover over time.", positive: false, coins: -30 },
      { text: "Hold and stay calm", outcome: "Wise! Historical markets always recover over the long term.", positive: true, coins: 60 },
      { text: "Buy more at lower prices", outcome: "Bold move! If you can hold, this could pay off well.", positive: true, coins: 80 },
    ],
  },
  {
    id: "emergency",
    title: "Medical emergency!",
    desc: "You need ₹50,000 immediately for a medical procedure.",
    icon: "🏥",
    bg: "#EAEAF4",
    options: [
      { text: "Use emergency fund", outcome: "Perfect! This is exactly what it's for. You're prepared.", positive: true, coins: 70 },
      { text: "Take a high-interest loan", outcome: "High cost. Always try to have an emergency fund.", positive: false, coins: -40 },
      { text: "Sell investments at a loss", outcome: "Not ideal, but better than debt. Build that fund!", positive: false, coins: -10 },
    ],
  },
];

export default function Simulator() {
  const { user, addFinCoins } = useAuth();
  const [portfolio, setPortfolio] = useState<Record<string, number>>({});
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [scenarioResult, setScenarioResult] = useState<Record<string, { text: string; positive: boolean } | null>>({});

  if (!user) return null;

  const totalInvested = Object.entries(portfolio).reduce((sum, [id, qty]) => {
    const asset = mockAssets.find((a) => a.id === id);
    return sum + (asset ? asset.price * qty : 0);
  }, 0);

  const handleBuy = (assetId: string, price: number) => {
    if (user.finCoins < price) return;
    addFinCoins(-price);
    setPortfolio((p) => ({ ...p, [assetId]: (p[assetId] || 0) + 1 }));
  };

  const handleSell = (assetId: string, price: number) => {
    if (!portfolio[assetId]) return;
    addFinCoins(price);
    setPortfolio((p) => ({ ...p, [assetId]: Math.max(0, (p[assetId] || 0) - 1) }));
  };

  const handleScenarioChoice = (scenarioId: string, option: { text: string; outcome: string; positive: boolean; coins: number }) => {
    setScenarioResult((r) => ({ ...r, [scenarioId]: { text: option.outcome, positive: option.positive } }));
    addFinCoins(option.coins);
    setActiveScenario(null);
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-[#2d1810] mb-1">Investment Simulator</h1>
        <p className="text-sm text-[#a08070] mb-5">Practice investing with FinCoins — no real money at risk</p>

        <div className="flex gap-3 mb-5">
          <div className="flex-1 bg-[#654633] rounded-2xl p-4 text-[#FAF5EE]">
            <div className="flex items-center gap-2 mb-1">
              <Coins className="w-4 h-4 text-[#FFB98D]" />
              <span className="text-xs text-[#d4b098]">Available</span>
            </div>
            <p className="text-2xl font-extrabold">🪙 {user.finCoins}</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 border border-[#F8E5E5]">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-[#654633]" />
              <span className="text-xs text-[#a08070]">Portfolio</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2d1810]">🪙 {totalInvested}</p>
          </div>
        </div>

        <h2 className="text-sm font-bold text-[#2d1810] mb-3">Simulated Assets</h2>
        <div className="space-y-3 mb-6">
          {mockAssets.map((asset) => (
            <div key={asset.id} className={`bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm ${asset.locked ? "opacity-60" : ""}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5EE] flex items-center justify-center text-xl">
                    {asset.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#2d1810]">{asset.name}</p>
                      {asset.locked && <span className="text-xs bg-[#F8E5E5] text-[#a08070] px-2 py-0.5 rounded-full">🔒 Locked</span>}
                    </div>
                    <p className="text-xs text-[#a08070]">{asset.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#2d1810]">🪙 {asset.price}</p>
                  <div className={`flex items-center gap-1 text-xs font-medium ${asset.change >= 0 ? "text-green-600" : "text-red-500"}`}>
                    {asset.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {asset.change > 0 ? "+" : ""}{asset.change}%
                  </div>
                </div>
              </div>
              {!asset.locked && (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#FAF5EE]">
                  <span className="text-xs text-[#a08070]">Owned: <strong className="text-[#654633]">{portfolio[asset.id] || 0}</strong></span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSell(asset.id, asset.price)}
                      disabled={!portfolio[asset.id]}
                      className="px-3 py-1.5 rounded-lg border border-[#F8E5E5] text-xs font-semibold text-[#654633] hover:bg-[#FAF5EE] disabled:opacity-40 transition-colors"
                    >
                      Sell
                    </button>
                    <button
                      onClick={() => handleBuy(asset.id, asset.price)}
                      disabled={user.finCoins < asset.price}
                      className="px-3 py-1.5 rounded-lg bg-[#654633] text-[#FAF5EE] text-xs font-semibold hover:bg-[#533827] disabled:opacity-40 transition-colors"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-sm font-bold text-[#2d1810] mb-3">Scenario Challenges</h2>
        <div className="space-y-3">
          {scenarios.map((sc) => (
            <div key={sc.id} className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm overflow-hidden">
              <div className="p-4" style={{ backgroundColor: sc.bg + "80" }}>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl">{sc.icon}</span>
                  <div>
                    <p className="font-bold text-[#2d1810] text-sm">{sc.title}</p>
                    <p className="text-xs text-[#a08070]">{sc.desc}</p>
                  </div>
                </div>
              </div>

              {scenarioResult[sc.id] ? (
                <div className={`p-4 flex items-start gap-2 ${scenarioResult[sc.id]?.positive ? "bg-green-50" : "bg-red-50"}`}>
                  {scenarioResult[sc.id]?.positive
                    ? <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    : <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  }
                  <p className="text-sm text-[#3d2010]">{scenarioResult[sc.id]?.text}</p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {activeScenario === sc.id ? (
                    <>
                      {sc.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleScenarioChoice(sc.id, opt)}
                          className="w-full text-left p-3 rounded-xl border-2 border-[#F8E5E5] hover:border-[#654633] hover:bg-[#FAF5EE] text-sm font-medium text-[#3d2010] transition-all"
                        >
                          {opt.text}
                        </button>
                      ))}
                    </>
                  ) : (
                    <button
                      onClick={() => setActiveScenario(sc.id)}
                      className="w-full bg-[#FAF5EE] border border-[#F8E5E5] text-[#654633] font-semibold text-sm py-2.5 rounded-xl hover:bg-[#F8E5E5] transition-colors"
                    >
                      Start Challenge
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Navbar />
    </div>
  );
}
