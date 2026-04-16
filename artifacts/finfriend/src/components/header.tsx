import { Link } from "wouter";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#F5EFE6]/90 backdrop-blur-md border-b border-[#F0E8DC]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center">
        <Link href="/">
          <button className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#654633] rounded-xl flex items-center justify-center group-hover:bg-[#533827] transition-colors">
              <span className="text-[#FAF5EE] font-extrabold text-xs tracking-tight">FF</span>
            </div>
            <span className="font-bold text-[#2d1810] text-base tracking-tight group-hover:text-[#654633] transition-colors">
              FinFriend
            </span>
          </button>
        </Link>
      </div>
    </header>
  );
}
