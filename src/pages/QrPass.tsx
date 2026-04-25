import { Layout } from "@/components/Layout";
import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, RefreshCw, Sparkles, User } from "lucide-react";
import { toast } from "sonner";

const QrPass = () => {
  const [userId] = useState("FEST26-" + Math.random().toString(36).slice(2, 8).toUpperCase());
  const [name] = useState("Aarav Sharma");
  const [event] = useState("Battle of Bands · Main Stage");
  const wrapRef = useRef<HTMLDivElement>(null);

  const download = () => {
    const canvas = wrapRef.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `${userId}-festpass.png`;
    a.click();
    toast.success("QR Pass downloaded!");
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto">
        <header className="text-center mb-6 animate-fade-in">
          <h1 className="text-4xl font-extrabold">Your <span className="gradient-text">QR Pass</span></h1>
          <p className="text-muted-foreground mt-2">Show this at entry — scanned in 1 second.</p>
        </header>

        <div className="relative animate-scale-in">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-primary opacity-50 blur-xl" />
          <div className="relative glass-strong rounded-3xl p-6 shadow-elegant">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold tracking-widest uppercase">Fest 2026</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/15 text-success font-bold">VALID</span>
            </div>

            <div ref={wrapRef} className="mx-auto w-fit p-4 rounded-2xl bg-white shadow-soft">
              <QRCodeCanvas
                value={JSON.stringify({ userId, name, event })}
                size={256}
                level="H"
                fgColor="#1a1033"
                bgColor="#ffffff"
              />
            </div>

            <div className="mt-5 text-center space-y-1">
              <p className="font-mono text-sm text-muted-foreground">ID: {userId}</p>
              <p className="text-lg font-bold flex items-center justify-center gap-2">
                <User className="h-4 w-4" /> {name}
              </p>
              <p className="text-sm text-muted-foreground">{event}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex items-center justify-center gap-2 py-3 rounded-xl glass-strong font-semibold hover:scale-[1.02] transition"
              >
                <RefreshCw className="h-4 w-4" /> Refresh
              </button>
              <button
                onClick={download}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elegant transition"
              >
                <Download className="h-4 w-4" /> Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default QrPass;
