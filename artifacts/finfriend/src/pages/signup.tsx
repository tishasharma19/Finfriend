import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/auth";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function SignUp() {
  const { signup } = useAuth();
  const [, navigate] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "", confirmPassword: "", language: "English", country: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.username.trim()) e.username = "Username is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    signup({ name: form.name, username: form.username, email: form.email, password: form.password });
    navigate("/onboarding");
  };

  const field = (key: keyof typeof form, label: string, type = "text", placeholder = "") => (
    <div>
      <label className="block text-sm font-semibold text-[#3d2010] mb-1.5">{label}</label>
      <input
        type={key === "password" || key === "confirmPassword" ? (showPassword ? "text" : "password") : type}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className="w-full px-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] placeholder-[#c0a090] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm"
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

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
          <h1 className="text-2xl font-bold text-[#2d1810]">Create Account</h1>
          <p className="text-[#a08070] text-sm mt-1">Start your financial journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#F8E5E5] shadow-sm p-6 space-y-4">
          {field("name", "Full Name", "text", "Your full name")}
          {field("username", "Username", "text", "Choose a username")}
          {field("email", "Email Address", "email", "you@example.com")}

          <div>
            <label className="block text-sm font-semibold text-[#3d2010] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] placeholder-[#c0a090] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm pr-10"
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-3 text-[#c0a090]">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {field("confirmPassword", "Confirm Password", "password", "Repeat password")}

          <div>
            <label className="block text-sm font-semibold text-[#3d2010] mb-1.5">Preferred Language</label>
            <select
              value={form.language}
              onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-[#F8E5E5] bg-white text-[#2d1810] focus:outline-none focus:ring-2 focus:ring-[#654633]/30 text-sm"
            >
              {["English", "Hindi", "Tamil", "Bengali", "Spanish", "French", "Swahili", "Arabic"].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="w-full bg-[#654633] text-[#FAF5EE] font-semibold py-3.5 rounded-xl hover:bg-[#533827] transition-colors text-sm mt-2">
            Create Account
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
          Already have an account?{" "}
          <Link href="/login">
            <span className="text-[#654633] font-semibold cursor-pointer hover:underline">Log In</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
