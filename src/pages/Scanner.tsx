import { Layout } from "@/components/Layout";
import { useState } from "react";
import { ScanLine, CheckCircle2, AlertTriangle, Camera, RotateCw } from "lucide-react";

type ScanResult = { type: "success" | "warning" | null; message: string; id?: string };

const Scanner = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult>({ type: null, message: "" });
  const [scannedIds] = useState<Set<string>>(new Set(["FEST26-AB12CD"]));

  const simulateScan = () => {
    setScanning(true);
    setResult({ type: null, message: "" });
    setTimeout(() => {
      const id = "FEST26-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const already = Math.random() > 0.6;
      if (already) {
        setResult({ type: "warning", message: "Already Scanned", id: "FEST26-AB12CD" });
      } else {
        scannedIds.add(id);
        setResult({ type: "success", message: "Attendance Marked Successfully", id });
      }
      setScanning(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8 animate-fade-in">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-4">
            <ScanLine className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-extrabold">QR <span className="gradient-text">Scanner</span></h1>
          <p className="text-muted-foreground mt-2">Volunteer & admin attendance check-in</p>
        </header>

        <div className="glass-strong rounded-3xl p-6 shadow-elegant animate-slide-up">
          {/* Scanner viewport */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/80 flex items-center justify-center">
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
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-glow"
                     style={{ animation: "scanline 1.5s ease-in-out infinite" }} />
              )}
            </div>

            <p className="absolute bottom-4 inset-x-0 text-center text-xs text-white/70">
              {scanning ? "Scanning..." : "Position QR code within frame"}
            </p>
          </div>

          <button
            onClick={simulateScan}
            disabled={scanning}
            className="mt-5 w-full py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-bold shadow-glow hover:shadow-elegant transition disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {scanning ? <><RotateCw className="h-4 w-4 animate-spin" /> Scanning...</> : <><ScanLine className="h-4 w-4" /> Simulate Scan</>}
          </button>

          {result.type && (
            <div
              className={`mt-5 p-4 rounded-2xl border-2 flex items-start gap-3 animate-scale-in ${
                result.type === "success"
                  ? "bg-success/10 border-success/30 text-success"
                  : "bg-warning/10 border-warning/40 text-warning-foreground dark:text-warning"
              }`}
            >
              {result.type === "success" ? <CheckCircle2 className="h-6 w-6 shrink-0" /> : <AlertTriangle className="h-6 w-6 shrink-0" />}
              <div>
                <p className="font-bold">{result.message} {result.type === "success" ? "✅" : "⚠️"}</p>
                <p className="text-xs font-mono opacity-80 mt-0.5">ID: {result.id}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes scanline { 0%, 100% { top: 0; } 50% { top: calc(100% - 4px); } }`}</style>
    </Layout>
  );
};

export default Scanner;
