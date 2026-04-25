import { Layout } from "@/components/Layout";
import { events } from "@/data/festData";
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Mail, User, CalendarPlus } from "lucide-react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState(events[0].id);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast.success(`Registered for ${events.find(ev => ev.id === eventId)?.name}!`);
    }, 1200);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center animate-fade-in">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-4">
            <CalendarPlus className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-extrabold">Event <span className="gradient-text">Registration</span></h1>
          <p className="text-muted-foreground mt-2">Reserve your spot in seconds.</p>
        </header>

        {success ? (
          <div className="glass-strong rounded-3xl p-10 text-center shadow-elegant animate-scale-in">
            <div className="h-20 w-20 mx-auto rounded-full bg-success/15 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold mt-4">You're in! 🎉</h2>
            <p className="text-muted-foreground mt-2">
              A confirmation has been sent to <span className="font-semibold text-foreground">{email}</span>.
              Head to the QR Pass page to grab your entry code.
            </p>
            <div className="mt-6 flex gap-3 justify-center">
              <button
                onClick={() => { setSuccess(false); setName(""); setEmail(""); }}
                className="px-5 py-2.5 rounded-xl glass-strong font-semibold"
              >
                Register another
              </button>
              <a href="/qr-pass" className="px-5 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow">
                Get QR Pass →
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-6 md:p-8 shadow-elegant space-y-5 animate-slide-up">
            <Field label="Full Name" icon={User}>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </Field>
            <Field label="Email Address" icon={Mail}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </Field>
            <Field label="Select Event" icon={CalendarPlus}>
              <select
                value={eventId}
                onChange={e => setEventId(e.target.value)}
                className="w-full bg-transparent outline-none text-foreground"
              >
                {events.filter(e => e.status !== "completed").map(e => (
                  <option key={e.id} value={e.id} className="bg-background">{e.name} — {e.date}</option>
                ))}
              </select>
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-bold shadow-glow hover:shadow-elegant transition-all disabled:opacity-70 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Registering...</> : "Confirm Registration"}
            </button>
          </form>
        )}
      </div>
    </Layout>
  );
};

const Field = ({ label, icon: Icon, children }: { label: string; icon: any; children: React.ReactNode }) => (
  <label className="block">
    <span className="text-sm font-semibold text-foreground/80">{label}</span>
    <div className="mt-1.5 flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 focus-within:ring-2 focus-within:ring-primary/40 transition">
      <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
      {children}
    </div>
  </label>
);

export default Register;
