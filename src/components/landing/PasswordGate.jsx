import { useState } from "react";
import { Lock, ArrowRight, AlertCircle } from "lucide-react";

const PASSWORD = "@SocialDrishtiProposal";
const STORAGE_KEY = "sd_landing_unlocked";

export default function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === "true"
  );
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value === PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, "true");
      setUnlocked(true);
    } else {
      setError(true);
      setValue("");
    }
  };

  if (unlocked) return children;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#FAFAFA]">
      <div className="w-full max-w-md px-6 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#0089C5]/10">
          <Lock className="h-7 w-7 text-[#0089C5]" />
        </div>

        <h1 className="font-heading text-2xl font-bold tracking-tight text-[#1D1D1F] mb-2">
          Restricted Access
        </h1>
        <p className="text-sm text-[#6E6E73] mb-8">
          This site is password protected. Please enter the password to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="password"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Enter password"
              autoFocus
              className={`w-full rounded-2xl border bg-white px-5 py-4 text-sm text-[#1D1D1F] outline-none transition-all placeholder:text-[#6E6E73]/60 focus:ring-2 focus:ring-[#0089C5]/20 ${
                error ? "border-red-400" : "border-[#D2D2D7]"
              }`}
            />
            {error && (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-red-500">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Incorrect password. Try again.</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary w-full justify-center"
          >
            Unlock
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
