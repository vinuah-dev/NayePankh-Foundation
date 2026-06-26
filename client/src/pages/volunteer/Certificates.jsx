import { useEffect, useState } from "react";
import { Download, Award } from "lucide-react";
import { volunteerApi } from "../../services/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Loader from "../../components/Loader.jsx";
import Wings from "../../components/Wings.jsx";

export default function Certificates() {
  const { user } = useAuth();
  const [regs, setRegs] = useState(null);
  useEffect(() => { volunteerApi.myEvents().then((r) => setRegs(r.registrations)).catch(() => setRegs([])); }, []);
  if (!regs) return <Loader />;

  const earned = regs.filter((r) => r.status === "attended");

  const download = (eventTitle) => {
    const win = window.open("", "_blank");
    win.document.write(`
      <html><head><title>Certificate</title>
      <style>
        body{font-family:Georgia,serif;display:grid;place-items:center;height:100vh;margin:0;background:#f7f5ef}
        .cert{width:760px;padding:60px;border:8px solid #0f9d6b;text-align:center;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.1)}
        h1{color:#0f9d6b;font-size:42px;margin:10px 0}
        .name{font-size:32px;margin:24px 0;border-bottom:2px solid #f5a524;display:inline-block;padding:0 30px 8px}
        p{color:#3b4a44;font-size:18px}
        .foot{margin-top:40px;color:#0f9d6b;font-weight:bold}
      </style></head>
      <body><div class="cert">
        <p style="letter-spacing:3px;text-transform:uppercase;font-size:13px">NayePankh Foundation</p>
        <h1>Certificate of Appreciation</h1>
        <p>This is proudly presented to</p>
        <div class="name">${user?.name}</div>
        <p>for valuable contribution at<br/><strong>${eventTitle}</strong></p>
        <div class="foot">Team NayePankh · ${new Date().toLocaleDateString("en-IN")}</div>
      </div><script>window.print()</script></body></html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-extrabold">Certificates</h1>
      {earned.length === 0 ? (
        <div className="card text-center">
          <Wings size={60} className="mx-auto text-plume-600 dark:text-plume-400" />
          <p className="mt-3 text-ink-mute dark:text-paper/60">Attend events to unlock downloadable certificates of appreciation.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {earned.map((r) => (
            <div key={r._id} className="card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-plume-50 text-plume-600 dark:bg-white/5"><Award size={22} /></span>
                <div>
                  <p className="font-display font-bold">{r.event?.title}</p>
                  <p className="text-xs text-ink-mute dark:text-paper/60">Certificate of Appreciation</p>
                </div>
              </div>
              <button onClick={() => download(r.event?.title)} className="btn-primary px-3"><Download size={16} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
