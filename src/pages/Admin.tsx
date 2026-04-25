import { Layout } from "@/components/Layout";
import { pollOptions } from "@/data/festData";
import { useEventStatuses } from "@/hooks/useEventStatuses";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Settings, Users, CheckCircle2, BarChart3, X } from "lucide-react";
import { toast } from "sonner";

const Admin = () => {
  const liveItems = useEventStatuses();
  const [items, setItems] = useState(liveItems);
  // Keep table in sync with the auto-progressing live statuses every tick
  useEffect(() => {
    setItems(prev => {
      // Merge live status into any existing items by id; preserve user-added/edited fields
      const byId = new Map(prev.map(p => [p.id, p]));
      return liveItems.map(le => {
        const existing = byId.get(le.id);
        return existing ? { ...existing, status: le.status, progress: le.progress, secondsRemaining: le.secondsRemaining } : le;
      });
    });
  }, [liveItems]);

  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState({ name: "", time: "", date: "", location: "", category: "" });
  const [showForm, setShowForm] = useState(false);


  const totalParticipants = items.reduce((s, e) => s + e.participants, 0);
  const totalAttendance = Math.round(totalParticipants * 0.92);

  const remove = (id: string) => {
    setItems(prev => prev.filter(e => e.id !== id));
    toast.success("Event deleted");
  };

  const startEdit = (id: string) => {
    const e = items.find(x => x.id === id)!;
    setDraft({ name: e.name, time: e.time, date: e.date, location: e.location, category: e.category });
    setEditing(id);
    setShowForm(true);
  };

  const save = () => {
    if (!draft.name) return toast.error("Name required");
    if (editing) {
      setItems(prev => prev.map(e => (e.id === editing ? { ...e, ...draft } : e)));
      toast.success("Event updated");
    } else {
      setItems(prev => [{
        id: "n" + Date.now(),
        status: "upcoming" as const,
        participants: 0,
        order: (prev.reduce((m, e) => Math.max(m, e.order), 0) || 0) + 1,
        durationMinutes: 2,
        progress: 0,
        secondsRemaining: 0,
        guests: [],
        ...draft,
      }, ...prev]);
      toast.success("Event created");
    }
    setEditing(null);
    setShowForm(false);
    setDraft({ name: "", time: "", date: "", location: "", category: "" });
  };

  return (
    <Layout>
      <header className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Settings className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Admin <span className="gradient-text">Dashboard</span></h1>
            <p className="text-muted-foreground text-sm">Manage events, polls and attendance</p>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Stat icon={BarChart3} label="Events" value={items.length.toString()} grad="from-purple-500 to-fuchsia-500" />
        <Stat icon={Users} label="Participants" value={totalParticipants.toLocaleString()} grad="from-blue-500 to-indigo-500" />
        <Stat icon={CheckCircle2} label="Attendance" value={totalAttendance.toLocaleString()} grad="from-emerald-500 to-teal-500" />
        <Stat icon={BarChart3} label="Active Polls" value={pollOptions.length.toString()} grad="from-pink-500 to-rose-500" />
      </div>

      {/* Events CRUD */}
      <section className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">Manage Events</h2>
          <button
            onClick={() => { setEditing(null); setDraft({ name: "", time: "", date: "", location: "", category: "" }); setShowForm(true); }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elegant transition"
          >
            <Plus className="h-4 w-4" /> Add Event
          </button>
        </div>

        {showForm && (
          <div className="mb-5 p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 animate-scale-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">{editing ? "Edit Event" : "New Event"}</h3>
              <button onClick={() => setShowForm(false)} className="p-1 rounded hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {(["name", "category", "date", "time", "location"] as const).map(k => (
                <input
                  key={k}
                  placeholder={k.charAt(0).toUpperCase() + k.slice(1)}
                  value={(draft as any)[k]}
                  onChange={e => setDraft(d => ({ ...d, [k]: e.target.value }))}
                  className="px-4 py-2.5 rounded-xl bg-background/60 border border-white/30 dark:border-white/10 outline-none focus:ring-2 focus:ring-primary/40"
                />
              ))}
            </div>
            <button onClick={save} className="mt-4 px-5 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow">
              {editing ? "Save Changes" : "Create Event"}
            </button>
          </div>
        )}

        <div className="overflow-x-auto rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-white/20">
                <th className="py-3 px-3 font-semibold">Event</th>
                <th className="py-3 px-3 font-semibold hidden md:table-cell">When</th>
                <th className="py-3 px-3 font-semibold hidden lg:table-cell">Location</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(e => (
                <tr key={e.id} className="border-b border-white/10 hover:bg-white/20 dark:hover:bg-white/5 transition">
                  <td className="py-3 px-3">
                    <p className="font-semibold">{e.name}</p>
                    <p className="text-xs text-muted-foreground">{e.category}</p>
                  </td>
                  <td className="py-3 px-3 hidden md:table-cell text-muted-foreground">{e.date} · {e.time}</td>
                  <td className="py-3 px-3 hidden lg:table-cell text-muted-foreground">{e.location}</td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                      e.status === "live" ? "bg-destructive/15 text-destructive" :
                      e.status === "upcoming" ? "bg-secondary/15 text-secondary" : "bg-success/15 text-success"
                    }`}>{e.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => startEdit(e.id)} className="p-2 rounded-lg hover:bg-primary/10 text-primary" aria-label="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => remove(e.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive" aria-label="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Polls */}
      <section className="glass-strong rounded-3xl p-6 shadow-elegant mt-6 animate-slide-up">
        <h2 className="text-xl font-bold mb-4">Active Poll Options</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {pollOptions.map(p => (
            <div key={p.id} className="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 flex items-center justify-between">
              <div>
                <p className="font-semibold">{p.label}</p>
                <p className="text-xs text-muted-foreground">{p.votes} votes</p>
              </div>
              <button onClick={() => toast.success("Poll option toggled")} className={`h-3 w-12 rounded-full bg-gradient-to-r ${p.color}`} />
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

const Stat = ({ icon: Icon, label, value, grad }: { icon: any; label: string; value: string; grad: string }) => (
  <div className="glass-strong rounded-2xl p-5 hover-lift shadow-soft">
    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-glow mb-3`}>
      <Icon className="h-5 w-5 text-white" />
    </div>
    <p className="text-2xl font-extrabold">{value}</p>
    <p className="text-xs text-muted-foreground mt-1">{label}</p>
  </div>
);

export default Admin;
