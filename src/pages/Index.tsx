import { Layout } from "@/components/Layout";
import { type EventStatus } from "@/data/festData";
import { sampleRegistrations } from "@/data/festData";
import { useEventStatuses, type LiveEvent } from "@/hooks/useEventStatuses";
import { useFestMode } from "@/contexts/FestModeContext";
import { Calendar, MapPin, Users, Clock, TrendingUp, Ticket, Vote, CheckCircle2, Radio, CalendarClock, Music, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";

const statusStyles: Record<EventStatus, { badge: string; ring: string; label: string }> = {
  live: { badge: "bg-destructive/15 text-destructive border-destructive/30", ring: "ring-destructive/40", label: "LIVE" },
  upcoming: { badge: "bg-secondary/15 text-secondary border-secondary/30", ring: "ring-secondary/40", label: "Upcoming" },
  completed: { badge: "bg-success/15 text-success border-success/30", ring: "ring-success/40", label: "Completed" },
};

const stats = [
  { label: "Total Events", value: "24", icon: Calendar, gradient: "from-purple-500 to-fuchsia-500" },
  { label: "Registrations", value: "3,820", icon: Ticket, gradient: "from-blue-500 to-indigo-500" },
  { label: "Live Polls", value: "6", icon: Vote, gradient: "from-pink-500 to-rose-500" },
  { label: "Attendance", value: "92%", icon: CheckCircle2, gradient: "from-emerald-500 to-teal-500" },
];

const formatRemaining = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
};

const EventCard = ({ event, index, showRegister }: { event: LiveEvent; index: number; showRegister: boolean }) => {
  const s = statusStyles[event.status];
  return (
    <article
      className="glass-strong rounded-2xl p-5 hover-lift animate-slide-up shadow-soft"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{event.category}</p>
          <h3 className="text-lg font-bold mt-1">{event.name}</h3>
        </div>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${s.badge}`}>
          {event.status === "live" && <span className="live-dot" />}
          {s.label}
        </span>
      </div>

      <div className="space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> {event.date} · {event.time}</p>
        <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {event.location}</p>
        <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> {event.participants} participants</p>
      </div>

      {event.status === "live" && (
        <div className="mt-4">
          <div className="h-1.5 w-full rounded-full bg-white/30 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-primary transition-all duration-1000 ease-linear"
              style={{ width: `${Math.min(100, event.progress * 100)}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground font-medium">
            Ends in {formatRemaining(event.secondsRemaining)}
          </p>
        </div>
      )}

      {showRegister && event.status !== "completed" && (
        <Link
          to="/register"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow hover:shadow-elegant transition-all"
        >
          Register
        </Link>
      )}
    </article>
  );
};

const RegistrationCard = ({ reg, index }: { reg: typeof sampleRegistrations[0]; index: number }) => (
  <article
    className="glass-strong rounded-2xl p-5 hover-lift animate-slide-up shadow-soft"
    style={{ animationDelay: `${index * 60}ms` }}
  >
    <div className="flex items-start justify-between gap-3 mb-4">
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          {reg.eventType === "song" ? "🎵 Song" : "💃 Dance"}
        </p>
        <h3 className="text-lg font-bold mt-1">{reg.title}</h3>
      </div>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-success/15 text-success border border-success/30">
        <UserCheck className="h-3 w-3" />
        Registered
      </span>
    </div>

    <div className="space-y-2 text-sm text-muted-foreground">
      <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> <span className="font-medium text-foreground">{reg.studentName}</span></p>
      <p className="flex items-center gap-2"><UserCheck className="h-3.5 w-3.5" /> <span className="font-medium text-foreground">{reg.guidername}</span></p>
    </div>
  </article>
);

const Section = ({ title, icon: Icon, items, showRegister }: { title: string; icon: any; items: LiveEvent[]; showRegister: boolean }) => (
  <section className="mt-10">
    <div className="flex items-center gap-3 mb-4">
      <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
        <Icon className="h-4 w-4 text-primary-foreground" />
      </div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <span className="text-sm text-muted-foreground">({items.length})</span>
    </div>
    {items.length === 0 ? (
      <p className="text-muted-foreground glass rounded-xl p-6">No events here yet.</p>
    ) : (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((e, i) => <EventCard key={e.id} event={e} index={i} showRegister={showRegister} />)}
      </div>
    )}
  </section>
);

const PreFestSection = () => (
  <>
    <section className="mt-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
          <Users className="h-4 w-4 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold">Student Registrations</h2>
        <span className="text-sm text-muted-foreground">({sampleRegistrations.length})</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sampleRegistrations.map((reg, i) => <RegistrationCard key={reg.id} reg={reg} index={i} />)}
      </div>
    </section>

    <section className="mt-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
          <Music className="h-4 w-4 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold">Event Categories</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Songs", count: sampleRegistrations.filter(r => r.eventType === "song").length, icon: "🎵" },
          { title: "Dances", count: sampleRegistrations.filter(r => r.eventType === "dance").length, icon: "💃" },
          { title: "Total Participants", count: sampleRegistrations.length, icon: "👥" },
        ].map((cat, i) => (
          <div
            key={cat.title}
            className="glass-strong rounded-2xl p-5 hover-lift animate-scale-in shadow-soft"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl">{cat.icon}</div>
              <div>
                <p className="text-sm text-muted-foreground">{cat.title}</p>
                <p className="text-2xl font-bold">{cat.count}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);

const Index = () => {
  const events = useEventStatuses();
  const { isLive: liveMode, isPreFest } = useFestMode();
  const live = events.filter(e => e.status === "live");
  const upcoming = events.filter(e => e.status === "upcoming");
  const completed = events.filter(e => e.status === "completed");

  return (
    <Layout>
      {/* Hero */}
      <section className="glass-strong rounded-3xl p-8 md:p-12 shadow-elegant overflow-hidden relative animate-fade-in">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="relative">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur ${
            liveMode ? "bg-destructive/15 text-destructive" : "bg-secondary/15 text-secondary"
          }`}>
            {liveMode ? (<><span className="live-dot" /> Fest is LIVE now</>) : (<><CalendarClock className="h-3.5 w-3.5" /> Pre-Fest · Registration open</>)}
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
            {liveMode ? <>Live at <span className="gradient-text">Fest 2026</span></> : <>Welcome to <span className="gradient-text">Fest 2026</span></>}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
            {liveMode
              ? "Track every performance in real time — see who's on stage, who's up next, and what just wrapped up."
              : "Reserve your spot for two days of cultural events. Browse the line-up and register before the fest kicks off."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {isPreFest && (
              <Link to="/register" className="px-5 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elegant transition-all">
                Register for an event
              </Link>
            )}
            {liveMode && (
              <Link to="/blueprint" className="px-5 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elegant transition-all inline-flex items-center gap-2">
                <Radio className="h-4 w-4" /> Open Live Blueprint
              </Link>
            )}
            <Link to="/poll" className="px-5 py-3 rounded-xl glass-strong font-semibold hover:scale-105 transition-transform">
              {liveMode ? "Vote in live poll →" : "Preview live poll →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="glass-strong rounded-2xl p-5 hover-lift animate-scale-in shadow-soft"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-glow mb-3`}>
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <p className="text-2xl md:text-3xl font-extrabold">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-success" /> {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* Pre-Fest or Live Mode Content */}
      {isPreFest ? (
        <PreFestSection />
      ) : (
        <>
          {liveMode && <Section title="Ongoing Events" icon={TrendingUp} items={live} showRegister={false} />}
          <Section title="Upcoming Events" icon={Calendar} items={upcoming} showRegister={isPreFest} />
          {liveMode && <Section title="Completed" icon={CheckCircle2} items={completed} showRegister={false} />}
        </>
      )}
    </Layout>
  );
};

export default Index;
