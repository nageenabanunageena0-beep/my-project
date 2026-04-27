import { Layout } from "@/components/Layout";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { MessageSquare, Send, Trash2, Clock, User, CheckCircle2, Loader2 } from "lucide-react";

interface Complaint {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  status: "pending" | "resolved";
}

const Complaints = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showList, setShowList] = useState(false);

  // Load complaints from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("complaints");
    if (stored) {
      try {
        setComplaints(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load complaints:", e);
      }
    }
  }, []);

  // Save complaints to localStorage
  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    // Simulate sending to admin
    setTimeout(() => {
      const newComplaint: Complaint = {
        id: "C" + Date.now(),
        name,
        email,
        message,
        timestamp: new Date().toLocaleString(),
        status: "pending",
      };
      
      setComplaints(prev => [newComplaint, ...prev]);
      setLoading(false);
      setSuccess(true);
      toast.success("Complaint submitted! Admin has been notified.");
      
      // Reset form
      setName("");
      setEmail("");
      setMessage("");

      // Auto-hide success message
      setTimeout(() => setSuccess(false), 3000);
    }, 1200);
  };

  const deleteComplaint = (id: string) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
    toast.success("Complaint deleted");
  };

  const markResolved = (id: string) => {
    setComplaints(prev =>
      prev.map(c => (c.id === id ? { ...c, status: "resolved" } : c))
    );
    toast.success("Complaint marked as resolved");
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <MessageSquare className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold">
                Complaint <span className="gradient-text">Box</span>
              </h1>
              <p className="text-muted-foreground text-sm">
                Share your concerns - admins are notified immediately
              </p>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Submission Form */}
          <div className="lg:col-span-2">
            {success ? (
              <div className="glass-strong rounded-3xl p-10 text-center shadow-elegant animate-scale-in">
                <div className="h-20 w-20 mx-auto rounded-full bg-success/15 flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-success" />
                </div>
                <h2 className="text-2xl font-bold mt-4">Submitted! ✅</h2>
                <p className="text-muted-foreground mt-2">
                  Your complaint has been sent to the admin team.
                  We'll review it and take action shortly.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elegant transition"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-6 md:p-8 shadow-elegant space-y-5 animate-slide-up">
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <User className="h-4 w-4" /> Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 outline-none text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <User className="h-4 w-4" /> Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 outline-none text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> Your Complaint
                  </label>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Describe your concern in detail..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 outline-none text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-bold shadow-glow hover:shadow-elegant transition-all disabled:opacity-70 flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Submit Complaint
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Stats & Info */}
          <div className="space-y-4">
            <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
              <div className="text-center">
                <p className="text-4xl font-bold gradient-text">{complaints.length}</p>
                <p className="text-sm text-muted-foreground mt-1">Total Complaints</p>
              </div>
            </div>

            <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up" style={{ animationDelay: "100ms" }}>
              <div className="text-center">
                <p className="text-4xl font-bold text-success">
                  {complaints.filter(c => c.status === "resolved").length}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Resolved</p>
              </div>
            </div>

            <button
              onClick={() => setShowList(!showList)}
              className="w-full py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 font-semibold hover:bg-white/20 transition"
            >
              {showList ? "Hide" : "View"} All Complaints
            </button>
          </div>
        </div>

        {/* Complaints List */}
        {showList && complaints.length > 0 && (
          <div className="mt-8 animate-slide-up">
            <h2 className="text-2xl font-bold mb-4">Recent Complaints</h2>
            <div className="space-y-3">
              {complaints.map(complaint => (
                <div
                  key={complaint.id}
                  className="glass-strong rounded-2xl p-5 border border-white/20 hover:border-white/40 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground">{complaint.name}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            complaint.status === "resolved"
                              ? "bg-success/20 text-success"
                              : "bg-warning/20 text-warning"
                          }`}
                        >
                          {complaint.status === "resolved" ? "✓ Resolved" : "Pending"}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{complaint.email}</p>
                      <p className="text-sm text-foreground/80 mb-3">{complaint.message}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {complaint.timestamp}
                      </p>
                    </div>
                    {complaint.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => markResolved(complaint.id)}
                          className="p-2 rounded-lg bg-success/20 text-success hover:bg-success/30 transition"
                          title="Mark as resolved"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteComplaint(complaint.id)}
                          className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showList && complaints.length === 0 && (
          <div className="mt-8 text-center py-12">
            <MessageSquare className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground">No complaints yet. Stay positive! 😊</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Complaints;
