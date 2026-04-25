import { Layout } from "@/components/Layout";
import { useEventStatuses, type LiveEvent } from "@/hooks/useEventStatuses";
import {
  Mic2,
  UserCheck,
  UserMinus,
  Hourglass,
  MapPin,
  Clock,
  Users,
  Map,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const formatRemaining = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
};

/**
 * Compute the real-time guest stage status across the whole festival:
 * - onStage: guests of the currently live event
 * - upNext:  guests of the next upcoming event
 * - arriving: guests of all later upcoming events
 * - departed: guests of all completed events
 */
const useGuestPipeline = (events: LiveEvent[]) => {
  const ordered = [...events].sort((a, b) => a.order - b.order);
  const live = ordered.find((e) => e.status === "live") ?? null;
  const upcoming = ordered.filter((e) => e.status === "upcoming");
  const upNext = upcoming[0] ?? null;
  const arrivingEvents = upcoming.slice(1);
  const completed = ordered.filter((e) => e.status === "completed");

  return {
    live,
    upNext,
    arrivingEvents,
    completed,
    onStage: live ? live.guests.map((g) => ({ ...g, event: live })) : [],
    upNextGuests: upNext ? upNext.guests.map((g) => ({ ...g, event: upNext })) : [],
    arriving: arrivingEvents.flatMap((ev) => ev.guests.map((g) => ({ ...g, event: ev }))),
    departed: completed.flatMap((ev) => ev.guests.map((g) => ({ ...g, event: ev }))),
  };
};

const StatTile = ({
  icon: Icon,
  label,
  value,
  grad,
  pulse = false,
}: {
  icon: any;
  label: string;
  value: number | string;
  grad: string;
  pulse?: boolean;
}) => (
  <div className="glass-strong rounded-2xl p-5 hover-lift shadow-soft">
    <div className="flex items-center gap-3">
      <div className={`relative h-11 w-11 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-glow`}>
        <Icon className="h-5 w-5 text-white" />
        {pulse && <span className="absolute -top-1 -right-1 live-dot" />}
      </div>
      <div>
        <p className="text-2xl font-extrabold leading-none">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{label}</p>
      </div>
    </div>
  </div>
);

const GuestRow = ({
  name,
  role,
  eventName,
  meta,
}: {
  name: string;
  role: string;
  eventName: string;
  meta?: string;
}) => (
  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10">
    <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
      {name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")}
    </div>
    <div className="min-w-0 flex-1">
      <p className="font-semibold text-sm truncate">{name}</p>
      <p className="text-xs text-muted-foreground truncate">
        {role} · {eventName}
      </p>
    </div>
    {meta && <span className="text-[10px] text-muted-foreground font-medium shrink-0">{meta}</span>}
  </div>
);

const Blueprint = () => {
  const events = useEventStatuses();
  const { live, upNext, arrivingEvents, completed, onStage, upNextGuests, arriving, departed } =
    useGuestPipeline(events);
  const ordered = [...events].sort((a, b) => a.order - b.order);

  return (
    <Layout>
      {/* Header */}
      <header className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Map className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">
              Festival <span className="gradient-text">Blueprint</span>
            </h1>
            <p className="text-muted-foreground text-sm">
              A real-time map of the fest — who's on stage, who's arriving, and who's already performed.
            </p>
          </div>
        </div>
      </header>

      {/* Top stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatTile icon={Mic2} label="On Stage Now" value={onStage.length} grad="from-pink-500 to-rose-500" pulse={onStage.length > 0} />
        <StatTile icon={Hourglass} label="Up Next" value={upNextGuests.length} grad="from-amber-500 to-orange-500" />
        <StatTile icon={UserCheck} label="Arriving" value={arriving.length} grad="from-blue-500 to-indigo-500" />
        <StatTile icon={UserMinus} label="Departed" value={departed.length} grad="from-emerald-500 to-teal-500" />
      </section>

      {/* On-stage spotlight */}
      <section className="glass-strong rounded-3xl p-6 md:p-8 shadow-elegant mb-8 animate-slide-up relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border bg-destructive/15 text-destructive border-destructive/30">
              <span className="live-dot" /> ON STAGE
            </span>
            {live && (
              <span className="text-xs text-muted-foreground">
                Ends in {formatRemaining(live.secondsRemaining)}
              </span>
            )}
          </div>

          {live ? (
            <>
              <h2 className="text-2xl md:text-3xl font-extrabold">{live.name}</h2>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {live.date} · {live.time}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {live.location}</span>
                <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {live.participants} attending</span>
              </p>

              <div className="mt-4 h-2 w-full rounded-full bg-white/30 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-primary transition-all duration-1000 ease-linear"
                  style={{ width: `${Math.min(100, live.progress * 100)}%` }}
                />
              </div>

              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {onStage.map((g) => (
                  <GuestRow key={g.id} name={g.name} role={g.role} eventName={g.event.name} meta="LIVE" />
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">No event is live right now. Check the schedule below.</p>
          )}
        </div>
      </section>

      {/* Up Next */}
      <section className="glass-strong rounded-3xl p-6 shadow-elegant mb-8 animate-slide-up">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-glow">
            <Hourglass className="h-4 w-4 text-white" />
          </div>
          <h2 className="text-xl font-bold">Up Next</h2>
          {upNext && (
            <span className="text-xs text-muted-foreground">
              {upNext.name} · {upNext.date} · {upNext.time}
            </span>
          )}
        </div>
        {upNext ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {upNextGuests.map((g) => (
              <GuestRow key={g.id} name={g.name} role={g.role} eventName={g.event.name} meta="Backstage" />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">No upcoming event scheduled.</p>
        )}
      </section>

      {/* Pipeline: arriving + departed */}
      <section className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-glow">
              <UserCheck className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold">Arriving Soon</h2>
            <span className="text-xs text-muted-foreground">({arriving.length})</span>
          </div>
          {arriving.length === 0 ? (
            <p className="text-muted-foreground text-sm">No more guests scheduled to arrive.</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {arriving.map((g) => (
                <GuestRow
                  key={g.id}
                  name={g.name}
                  role={g.role}
                  eventName={g.event.name}
                  meta={`${g.event.date} · ${g.event.time}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-glow">
              <UserMinus className="h-4 w-4 text-white" />
            </div>
            <h2 className="text-xl font-bold">Already Performed</h2>
            <span className="text-xs text-muted-foreground">({departed.length})</span>
          </div>
          {departed.length === 0 ? (
            <p className="text-muted-foreground text-sm">No guests have completed their performance yet.</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {departed.map((g) => (
                <GuestRow key={g.id} name={g.name} role={g.role} eventName={g.event.name} meta="Departed" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full schedule blueprint */}
      <section className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Map className="h-4 w-4 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold">Full Festival Blueprint</h2>
          <span className="text-xs text-muted-foreground">
            ({completed.length} done · {live ? 1 : 0} live · {arrivingEvents.length + (upNext ? 1 : 0)} to go)
          </span>
        </div>

        <ol className="relative border-l-2 border-white/30 dark:border-white/10 ml-3 space-y-5">
          {ordered.map((ev) => {
            const isLive = ev.status === "live";
            const isDone = ev.status === "completed";
            const dotColor = isLive
              ? "bg-destructive shadow-glow"
              : isDone
              ? "bg-success"
              : "bg-secondary";
            return (
              <li key={ev.id} className="pl-6 relative">
                <span className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-background ${dotColor}`}>
                  {isLive && <span className="absolute inset-0 rounded-full bg-destructive animate-ping opacity-60" />}
                </span>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      #{ev.order} · {ev.category}
                    </p>
                    <h3 className="font-bold">{ev.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {ev.date} · {ev.time}</span>
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {ev.participants}</span>
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      isLive
                        ? "bg-destructive/15 text-destructive border-destructive/30"
                        : isDone
                        ? "bg-success/15 text-success border-success/30"
                        : "bg-secondary/15 text-secondary border-secondary/30"
                    }`}
                  >
                    {isLive && <span className="live-dot" />}
                    {isLive ? "LIVE" : isDone ? "Completed" : "Upcoming"}
                  </span>
                </div>

                {ev.guests.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ev.guests.map((g) => (
                      <span
                        key={g.id}
                        className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10"
                      >
                        {isDone ? <CheckCircle2 className="h-3 w-3 text-success" /> : isLive ? <Mic2 className="h-3 w-3 text-destructive" /> : <ChevronRight className="h-3 w-3 text-secondary" />}
                        <span className="font-medium">{g.name}</span>
                        <span className="text-muted-foreground">· {g.role}</span>
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </Layout>
  );
};

export default Blueprint;
