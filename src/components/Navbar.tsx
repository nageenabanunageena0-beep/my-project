import { NavLink, useLocation } from "react-router-dom";
import { Home, CalendarPlus, BarChart3, QrCode, ScanLine, Settings, Sparkles, Moon, Sun, Menu, X, Map, Radio, CalendarClock, MessageSquare, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useFestMode } from "@/contexts/FestModeContext";
import { cn } from "@/lib/utils";

const allLinks = [
  { to: "/", label: "Home", icon: Home, modes: ["pre-fest", "live"] as const },
  { to: "/blueprint", label: "Blueprint", icon: Map, modes: ["pre-fest", "live"] as const },
  { to: "/register", label: "Register", icon: CalendarPlus, modes: ["pre-fest"] as const },
  { to: "/poll", label: "Live Poll", icon: BarChart3, modes: ["pre-fest", "live"] as const },
  { to: "/qr-pass", label: "QR Pass", icon: QrCode, modes: ["pre-fest", "live"] as const },
  { to: "/scan", label: "Scan", icon: ScanLine, modes: ["live"] as const },
  { to: "/attendance", label: "Attendance", icon: CheckCircle2, modes: ["pre-fest", "live"] as const },
  { to: "/complaints", label: "Complaints", icon: MessageSquare, modes: ["pre-fest", "live"] as const },
  { to: "/admin", label: "Admin", icon: Settings, modes: ["pre-fest", "live"] as const },
];

export const Navbar = () => {
  const { theme, toggle } = useTheme();
  const { mode, toggle: toggleMode, isLive } = useFestMode();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = allLinks.filter((l) => (l.modes as readonly string[]).includes(mode));

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-white/20">
        <div className="container flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="relative h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold text-lg gradient-text">FestOS</span>
              <span className="text-[10px] text-muted-foreground -mt-1">Fest 2026</span>
            </div>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                    isActive
                      ? "bg-gradient-primary text-primary-foreground shadow-glow"
                      : "text-foreground/70 hover:text-foreground hover:bg-white/30 dark:hover:bg-white/10"
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleMode}
              aria-label="Toggle fest mode"
              title={isLive ? "Live Mode — switch to Pre-Fest" : "Pre-Fest — switch to Live Mode"}
              className={cn(
                "hidden sm:inline-flex items-center gap-2 h-10 px-3 rounded-full glass-strong text-xs font-bold transition-all hover:scale-105",
                isLive ? "text-destructive" : "text-secondary"
              )}
            >
              {isLive ? (
                <>
                  <span className="live-dot" />
                  LIVE MODE
                </>
              ) : (
                <>
                  <CalendarClock className="h-3.5 w-3.5" />
                  PRE-FEST
                </>
              )}
            </button>
            <button
              onClick={toggleMode}
              aria-label="Toggle fest mode"
              className="sm:hidden h-10 w-10 rounded-full glass-strong flex items-center justify-center"
            >
              {isLive ? <Radio className="h-4 w-4 text-destructive" /> : <CalendarClock className="h-4 w-4 text-secondary" />}
            </button>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="h-10 w-10 rounded-full glass-strong flex items-center justify-center hover:scale-110 transition-transform"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-warning" />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="lg:hidden h-10 w-10 rounded-full glass-strong flex items-center justify-center"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-white/20 px-4 py-3 grid grid-cols-2 gap-2 animate-fade-in">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium",
                    isActive ? "bg-gradient-primary text-primary-foreground" : "bg-white/30 dark:bg-white/5"
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};
