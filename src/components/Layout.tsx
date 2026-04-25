import { ReactNode } from "react";
import { Navbar } from "./Navbar";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated floating orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-secondary/25 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <Navbar />
      <main className="flex-1 container py-8 md:py-12">{children}</main>
      <footer className="container py-6 text-center text-sm text-muted-foreground">
        <p>© 2026 FestOS · Built for the modern festival experience</p>
      </footer>
    </div>
  );
};
