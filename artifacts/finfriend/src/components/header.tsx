import { Link } from "wouter";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#F5EFE6]/90 backdrop-blur-md border-b border-[#F0E8DC]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center">
        <Link href="/">
          <button className="flex items-center group">
            <img src="/logo.png" alt="FinFriend" className="h-24 w-auto" />
          </button>
        </Link>
      </div>
    </header>
  );
}
