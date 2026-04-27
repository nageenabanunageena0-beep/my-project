import { Layout } from "@/components/Layout";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ScanLine, CheckCircle2, AlertTriangle, Camera, RotateCw, User, Mail, Loader2, Trash2, Download } from "lucide-react";

interface AttendanceRecord {
  id: string;
  name: string;
  email: string;
  scanTime: string;
  status: "present" | "duplicate";
}

const Attendance = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "warning" | null;
    message: string;
    id?: string;
  }>({ type: null, message: "" });
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [manualName, setManualName] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [manualLoading, setManualLoading] = useState(false);

  // Load attendance from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("attendance");
    if (stored) {
      try {
        setAttendanceList(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load attendance:", e);
      }
    }
  }, []);

  // Save attendance to localStorage
  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendanceList));
  }, [attendanceList]);

  const simulateScan = () => {
    setScanning(true);
    setResult({ type: null, message: "" });
    
    setTimeout(() => {
      const id = "FEST26-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const alreadyScanned = Math.random() > 0.7;
      
      if (alreadyScanned) {
        // Generate a dummy record for warning
        const dummyRecord = attendanceList[0];
        setResult({
          type: "warning",
          message: "Already Scanned",
          id: dummyRecord?.id || id,
        });
        toast.warning("This QR code has already been scanned!");
      } else {
        const newRecord: AttendanceRecord = {
          id,
          name: `Student ${Math.floor(Math.random() * 1000)}`,
          email: `student${Math.floor(Math.random() * 1000)}@university.edu`,
          scanTime: new Date().toLocaleString(),
          status: "present",
        };
        
        setAttendanceList(prev => [newRecord, ...prev]);
        setResult({
          type: "success",
          message: "Attendance Marked Successfully",
          id: newRecord.id,
        });
        toast.success("Attendance marked! ✅");
      }
      setScanning(false);
    }, 1500);
  };

  const markManualAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualEmail) {
      toast.error("Please fill all fields");
      return;
    }

    setManualLoading(true);
    setTimeout(() => {
      const newRecord: AttendanceRecord = {
        id: "M" + Date.now(),
        name: manualName,
        email: manualEmail,
        scanTime: new Date().toLocaleString(),
        status: "present",
      };
      
      setAttendanceList(prev => [newRecord, ...prev]);
      setManualLoading(false);
      setShowForm(false);
      toast.success("Attendance marked manually!");
      setManualName("");
      setManualEmail("");
    }, 1000);
  };

  const removeAttendance = (id: string) => {
    setAttendanceList(prev => prev.filter(a => a.id !== id));
    toast.success("Record removed");
  };

  const exportAttendance = () => {
    const csv = [
      ["ID", "Name", "Email", "Scan Time", "Status"],
      ...attendanceList.map(a => [a.id, a.name, a.email, a.scanTime, a.status])
    ]
      .map(row => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Attendance exported!");
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <ScanLine className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold">
                Attendance <span className="gradient-text">Tracker</span>
              </h1>
              <p className="text-muted-foreground text-sm">
                Scan QR codes or manually mark attendance
              </p>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* QR Scanner */}
          <div className="lg:col-span-2">
            <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
              <h2 className="text-xl font-bold mb-4">QR Code Scanner</h2>
              
              {/* Scanner viewport */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/80 flex items-center justify-center mb-5">
                {/* Mock camera feed */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-pink-900/40" />
                <Camera className="h-20 w-20 text-white/30" />

                {/* Scanning frame */}
                <div className="absolute inset-12 border-2 border-white/40 rounded-2xl">
                  <span className="absolute -top-1 -left-1 h-8 w-8 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
                  <span className="absolute -top-1 -right-1 h-8 w-8 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
                  <span className="absolute -bottom-1 -left-1 h-8 w-8 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
                  <span className="absolute -bottom-1 -right-1 h-8 w-8 border-b-4 border-r-4 border-primary rounded-br-2xl" />
                  {scanning && (
                    <div
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-glow"
                      style={{ animation: "scanline 1.5s ease-in-out infinite" }}
                    />
                  )}
                </div>

                <p className="absolute bottom-4 inset-x-0 text-center text-xs text-white/70">
                  {scanning ? "Scanning..." : "Position QR code within frame"}
                </p>
              </div>

              <button
                onClick={simulateScan}
                disabled={scanning}
                className="w-full py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-bold shadow-glow hover:shadow-elegant transition disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {scanning ? (
                  <>
                    <RotateCw className="h-4 w-4 animate-spin" /> Scanning...
                  </>
                ) : (
                  <>
                    <ScanLine className="h-4 w-4" /> Simulate Scan
                  </>
                )}
              </button>

              {result.type && (
                <div
                  className={`mt-5 p-4 rounded-2xl border-2 flex items-start gap-3 animate-scale-in ${
                    result.type === "success"
                      ? "bg-success/10 border-success/30 text-success"
                      : "bg-warning/10 border-warning/40 text-warning-foreground dark:text-warning"
                  }`}
                >
                  {result.type === "success" ? (
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 shrink-0" />
                  )}
                  <div>
                    <p className="font-bold">
                      {result.message} {result.type === "success" ? "✅" : "⚠️"}
                    </p>
                    <p className="text-xs font-mono opacity-80 mt-0.5">ID: {result.id}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats & Manual Entry */}
          <div className="space-y-4">
            <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
              <div className="text-center">
                <p className="text-4xl font-bold gradient-text">{attendanceList.length}</p>
                <p className="text-sm text-muted-foreground mt-1">Present</p>
              </div>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 font-semibold hover:bg-white/20 transition"
            >
              {showForm ? "Cancel" : "Manual Entry"}
            </button>

            {showForm && (
              <form onSubmit={markManualAttendance} className="glass-strong rounded-2xl p-4 shadow-elegant space-y-3 animate-scale-in">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Name</label>
                  <input
                    type="text"
                    value={manualName}
                    onChange={e => setManualName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 outline-none text-sm focus:border-primary/50 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Email</label>
                  <input
                    type="email"
                    value={manualEmail}
                    onChange={e => setManualEmail(e.target.value)}
                    placeholder="email@university.edu"
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 outline-none text-sm focus:border-primary/50 transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={manualLoading}
                  className="w-full py-2 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-glow hover:shadow-elegant transition disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {manualLoading ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" /> Adding...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3 w-3" /> Mark Present
                    </>
                  )}
                </button>
              </form>
            )}

            <button
              onClick={exportAttendance}
              disabled={attendanceList.length === 0}
              className="w-full py-3 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 font-semibold hover:bg-white/20 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
          </div>
        </div>

        {/* Attendance List */}
        {attendanceList.length > 0 && (
          <div className="animate-slide-up">
            <h2 className="text-2xl font-bold mb-4">Attendance Records</h2>
            <div className="glass-strong rounded-3xl shadow-elegant overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/10 dark:bg-white/5 border-b border-white/20">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-foreground">ID</th>
                      <th className="px-4 py-3 text-left font-semibold text-foreground">Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-foreground">Email</th>
                      <th className="px-4 py-3 text-left font-semibold text-foreground">Scan Time</th>
                      <th className="px-4 py-3 text-center font-semibold text-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {attendanceList.map((record, idx) => (
                      <tr key={record.id} className="hover:bg-white/5 transition">
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{record.id}</td>
                        <td className="px-4 py-3 text-foreground font-medium">{record.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{record.email}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{record.scanTime}</td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => removeAttendance(record.id)}
                            className="p-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition inline-flex"
                            title="Delete record"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes scanline { 0%, 100% { top: 0; } 50% { top: calc(100% - 4px); } }`}</style>
    </Layout>
  );
};

export default Attendance;
