import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Settings, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

const CATEGORIES = [
  "সব",
  "রাজনীতি",
  "খেলাধুলা",
  "বিনোদন",
  "আন্তর্জাতিক",
  "প্রযুক্তি",
  "ব্যবসা",
];

interface HeaderProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function Header({
  activeCategory,
  onCategoryChange,
}: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const qc = useQueryClient();
  const { data: isAdmin } = useIsAdmin();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      qc.clear();
    } else {
      try {
        await login();
      } catch (e: any) {
        if (e?.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const today = new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-white border-b border-border sticky top-0 z-40 shadow-sm">
      {/* Top bar */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-2 text-xs text-muted-foreground bengali-sans">
          <span>{today}</span>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-1 text-news-red hover:underline font-medium"
                data-ocid="header.admin_link"
              >
                <Settings className="h-3 w-3" />
                <span>অ্যাডমিন</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleAuth}
              disabled={isLoggingIn}
              className="flex items-center gap-1 hover:text-news-red transition-colors"
              data-ocid="header.auth_button"
            >
              {isAuthenticated ? (
                <LogOut className="h-3 w-3" />
              ) : (
                <LogIn className="h-3 w-3" />
              )}
              <span>
                {isLoggingIn
                  ? "লগইন হচ্ছে..."
                  : isAuthenticated
                    ? "লগআউট"
                    : "লগইন"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Logo */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex flex-col" data-ocid="header.logo_link">
          <span className="text-3xl font-bold text-news-red bengali-serif leading-tight tracking-tight">
            বাংলা নিউজ
          </span>
          <span className="text-xs text-muted-foreground bengali-sans">
            সত্যের সন্ধানে নিরলস
          </span>
        </Link>
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          data-ocid="header.menu_toggle"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Category Nav */}
      <div className={`bg-news-red ${menuOpen ? "block" : "hidden md:block"}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-0 overflow-x-auto flex-wrap md:flex-nowrap">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => {
                  onCategoryChange(cat);
                  navigate({ to: "/" });
                  setMenuOpen(false);
                }}
                className={`px-4 py-2.5 text-sm bengali-sans font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? "bg-white text-news-red"
                    : "text-white hover:bg-red-700"
                }`}
                data-ocid="header.tab"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
