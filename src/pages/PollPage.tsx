import { Layout } from "@/components/Layout";
import { pollOptions as initial } from "@/data/festData";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BarChart3, Sparkles, Trophy } from "lucide-react";

const PollPage = () => {
  const [options, setOptions] = useState(initial);
  const [voted, setVoted] = useState<string | null>(null);

  // Simulate real-time vote updates
  useEffect(() => {
    const t = setInterval(() => {
      setOptions(prev => {
        const idx = Math.floor(Math.random() * prev.length);
        return prev.map((o, i) => (i === idx ? { ...o, votes: o.votes + Math.floor(Math.random() * 3) + 1 } : o));
      });
    }, 1800);
    return () => clearInterval(t);
  }, []);

  const total = options.reduce((s, o) => s + o.votes, 0);
  const leader = options.reduce((a, b) => (a.votes > b.votes ? a : b));

  const vote = (id: string) => {
    if (voted) {
      toast.error("You've already voted!");
      return;
    }
    setOptions(prev => prev.map(o => (o.id === id ? { ...o, votes: o.votes + 1 } : o)));
    setVoted(id);
    toast.success("Vote submitted! 🎉");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center animate-fade-in">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-4">
            <BarChart3 className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-extrabold">Live <span className="gradient-text">Poll</span></h1>
          <p className="text-muted-foreground mt-2 flex items-center justify-center gap-2">
            <span className="live-dot" /> {total.toLocaleString()} votes counted in real-time
          </p>
        </header>

        <div className="glass-strong rounded-3xl p-6 md:p-8 shadow-elegant animate-slide-up">
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" /> Which event is the best?
          </h2>

          <div className="mt-6 space-y-4">
            {options.map((o, i) => {
              const pct = total ? (o.votes / total) * 100 : 0;
              const isLeader = o.id === leader.id;
              const isVoted = voted === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => vote(o.id)}
                  disabled={!!voted}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:cursor-default animate-slide-up ${
                    isVoted ? "border-primary bg-primary/5" : "border-white/30 dark:border-white/10 hover:border-primary/40"
                  }`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold flex items-center gap-2">
                      {isLeader && <Trophy className="h-4 w-4 text-warning" />}
                      {o.label}
                      {isVoted && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary">Your vote</span>}
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums">{o.votes} · {pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted/60 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${o.color} transition-all duration-700 ease-out`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {voted && (
            <p className="mt-6 text-center text-sm text-muted-foreground animate-fade-in">
              Thanks for voting! Results update live as more votes come in.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PollPage;
