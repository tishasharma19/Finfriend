import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { MapPin, Navigation, Search, Clock, Accessibility } from "lucide-react";

const mockLocations = [
  { id: 1, name: "State Bank of India", type: "Bank + ATM", distance: "0.3 km", address: "12 Market Road, Sector 5", hours: "9AM–5PM", atm: true, women: true, govt: true },
  { id: 2, name: "HDFC Bank ATM", type: "ATM", distance: "0.6 km", address: "City Mall, Ground Floor", hours: "24 hours", atm: true, women: false, govt: false },
  { id: 3, name: "Post Office Savings", type: "Government", distance: "1.1 km", address: "GPO Building, Central Ave", hours: "10AM–4PM", atm: false, women: false, govt: true },
  { id: 4, name: "Punjab National Bank", type: "Bank + ATM", distance: "1.4 km", address: "45 Civil Lines", hours: "9:30AM–4PM", atm: true, women: true, govt: false },
  { id: 5, name: "ICICI Bank", type: "Bank + ATM", distance: "2.0 km", address: "Plaza Tower, 3rd St", hours: "9AM–6PM", atm: true, women: false, govt: false },
];

type Filter = "All" | "ATM" | "Banks" | "Women-Friendly" | "Government";

export default function FindATM() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [locationGranted, setLocationGranted] = useState(false);
  const [showList, setShowList] = useState(true);

  const filtered = mockLocations.filter((loc) => {
    const matchSearch = loc.name.toLowerCase().includes(search.toLowerCase()) || loc.address.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "All" ||
      (filter === "ATM" && loc.atm) ||
      (filter === "Banks" && loc.type.includes("Bank")) ||
      (filter === "Women-Friendly" && loc.women) ||
      (filter === "Government" && loc.govt);
    return matchSearch && matchFilter;
  });

  const filters: Filter[] = ["All", "ATM", "Banks", "Women-Friendly", "Government"];

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-[#2d1810] mb-1">Find Banks & ATMs</h1>
        <p className="text-sm text-[#a08070] mb-5">Locate financial services near you</p>

        {!locationGranted ? (
          <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-6 mb-5 text-center">
            <div className="w-14 h-14 bg-[#FEDEE9] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-7 h-7 text-[#c04060]" />
            </div>
            <p className="font-bold text-[#2d1810] mb-1">Enable Location Access</p>
            <p className="text-sm text-[#a08070] mb-4">Find ATMs and banks closest to you</p>
            <button
              onClick={() => setLocationGranted(true)}
              className="bg-[#654633] text-[#FAF5EE] font-semibold px-6 py-2.5 rounded-xl text-sm hover:bg-[#533827] transition-colors"
            >
              Allow Location Access
            </button>
          </div>
        ) : (
          <div className="bg-[#EAEAF4] rounded-2xl h-40 mb-4 flex items-center justify-center relative overflow-hidden border border-[#d8d8f0]">
            <div className="text-center">
              <div className="w-10 h-10 bg-[#654633] rounded-full flex items-center justify-center mx-auto mb-2">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-medium text-[#654633]">Map View</p>
              <p className="text-xs text-[#a0a0c0]">Showing {filtered.length} locations nearby</p>
            </div>
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-[#FFB98D] border-2 border-[#654633]"
                style={{ top: `${20 + i * 15}%`, left: `${15 + i * 20}%` }}
              />
            ))}
          </div>
        )}

        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#c0a090]" />
          <input
            type="text"
            placeholder="Search by name or area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] placeholder-[#c0a090] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                filter === f
                  ? "bg-[#654633] text-[#FAF5EE]"
                  : "bg-white border border-[#F8E5E5] text-[#a08070] hover:bg-[#FAF5EE]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((loc) => (
            <div key={loc.id} className="bg-white rounded-2xl p-4 border border-[#F8E5E5] shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ backgroundColor: loc.type === "ATM" ? "#FEDEE9" : loc.govt ? "#EAEAF4" : "#F8E5E5" }}>
                    {loc.type === "ATM" ? "🏧" : loc.govt ? "🏛️" : "🏦"}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#2d1810]">{loc.name}</p>
                    <p className="text-xs text-[#a08070]">{loc.address}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-[10px] text-[#a08070]">
                        <Clock className="w-3 h-3" /> {loc.hours}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#a08070]">
                        <Navigation className="w-3 h-3" /> {loc.distance}
                      </div>
                    </div>
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {loc.atm && <span className="text-[10px] bg-[#FEDEE9] text-[#a04060] px-2 py-0.5 rounded-full font-medium">ATM</span>}
                      {loc.women && <span className="text-[10px] bg-[#EAEAF4] text-[#6060a0] px-2 py-0.5 rounded-full font-medium">Women-Friendly</span>}
                      {loc.govt && <span className="text-[10px] bg-[#F8E5E5] text-[#654633] px-2 py-0.5 rounded-full font-medium">Govt. Scheme</span>}
                    </div>
                  </div>
                </div>
                <button className="bg-[#654633] text-[#FAF5EE] text-xs font-semibold px-3 py-1.5 rounded-xl hover:bg-[#533827] transition-colors flex-shrink-0">
                  Directions
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-10 text-[#a08070]">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-[#c0a090]" />
              <p className="text-sm">No locations found matching your search.</p>
            </div>
          )}
        </div>
      </div>
      <Navbar />
    </div>
  );
}
