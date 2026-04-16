import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const [, navigate] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    const success = login(form.email, form.password);
    if (success) navigate("/dashboard");
    else setError("Account not found. Try signing up.");
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link href="/">
          <button className="flex items-center gap-2 text-sm text-[#a08070] hover:text-[#654633] mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </Link>
        <div className="text-center mb-7">
          <div className="w-12 h-12 bg-[#654633] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-bold text-lg">FF</span>
          </div>
          <h1 className="text-2xl font-bold text-[#2d1810]">Welcome Back</h1>
          <p className="text-[#a08070] text-sm mt-1">Log in to continue learning</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#F8E5E5] shadow-sm p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">{error}</div>
          )}

          <div>
            <label className="block text-sm font-semibold text-[#3d2010] mb-1.5">Email or Username</label>
            <input
              type="text"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] placeholder-[#c0a090] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-semibold text-[#3d2010]">Password</label>
              <span className="text-xs text-[#654633] cursor-pointer hover:underline font-medium">Forgot Password?</span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] placeholder-[#c0a090] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm pr-10"
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-3 text-[#c0a090]">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button type="submit" className="w-full bg-[#654633] text-[#FAF5EE] font-semibold py-3.5 rounded-xl hover:bg-[#533827] transition-colors text-sm">
            Log In
          </button>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-[#F8E5E5]" />
            <span className="text-xs text-[#c0a090]">or</span>
            <div className="flex-1 h-px bg-[#F8E5E5]" />
          </div>

          <button type="button" className="w-full border border-[#F8E5E5] bg-white text-[#3d2010] font-medium py-3 rounded-xl hover:bg-[#FAF5EE] transition-colors text-sm flex items-center justify-center gap-2">
            <span className="text-lg">G</span> Continue with Google
          </button>
        </form>

        <p className="text-center text-sm text-[#a08070] mt-5">
          Don't have an account?{" "}
          <Link href="/signup">
            <span className="text-[#654633] font-semibold cursor-pointer hover:underline">Sign Up</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
