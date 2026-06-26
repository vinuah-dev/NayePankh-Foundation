import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Download, Award, Loader2 } from "lucide-react";
import { volunteerApi, aiApi } from "../../services/index.js";
import { isEventEnded } from "../../utils/eventStatus.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Loader from "../../components/Loader.jsx";
import Wings from "../../components/Wings.jsx";

// Builds and opens a printable certificate (save as PDF from the print dialog).
function openCertificate({ name, event, citation }) {
  const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const win = window.open("", "_blank");
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Certificate - ${event.title}</title>
  <style>
    @page { size: A4 landscape; margin: 0; }
    * { box-sizing: border-box; margin: 0; }
    body { font-family: Georgia, 'Times New Roman', serif; display: grid; place-items: center; min-height: 100vh; background: #e9ece8; }
    .cert { position: relative; width: 277mm; height: 190mm; padding: 18mm 22mm; background:
      radial-gradient(circle at top right, #ecfdf5 0%, #ffffff 45%), #fff;
      border: 3px solid #0f9d6b; outline: 1px solid #0f9d6b; outline-offset: 7px; box-shadow: 0 20px 60px rgba(0,0,0,.15); overflow: hidden; }
    .corner { position: absolute; width: 90px; height: 90px; border: 4px solid #f5a524; }
    .c1 { top: 14px; left: 14px; border-right: 0; border-bottom: 0; }
    .c2 { top: 14px; right: 14px; border-left: 0; border-bottom: 0; }
    .c3 { bottom: 14px; left: 14px; border-right: 0; border-top: 0; }
    .c4 { bottom: 14px; right: 14px; border-left: 0; border-top: 0; }
    .head { text-align: center; }
    .org { letter-spacing: 4px; text-transform: uppercase; font-size: 12px; color: #0a5e43; font-weight: bold; }
    h1 { font-size: 40px; color: #0f9d6b; margin: 10px 0 4px; }
    .sub { color: #3b4a44; font-size: 15px; }
    .name { text-align: center; font-size: 38px; color: #0a5e43; margin: 22px auto 6px; padding-bottom: 8px; border-bottom: 2px solid #f5a524; display: inline-block; }
    .center { text-align: center; }
    .cite { max-width: 200mm; margin: 16px auto 0; text-align: center; font-size: 16px; line-height: 1.7; color: #14201c; }
    .event { margin-top: 14px; text-align: center; font-size: 18px; color: #0c7a55; font-weight: bold; }
    .foot { position: absolute; bottom: 20mm; left: 22mm; right: 22mm; display: flex; justify-content: space-between; align-items: flex-end; }
    .sig { text-align: center; font-size: 13px; color: #3b4a44; }
    .sig .line { width: 150px; border-top: 1.5px solid #0a5e43; margin-bottom: 4px; }
    .seal { width: 84px; height: 84px; border-radius: 50%; background: linear-gradient(135deg,#0f9d6b,#f5a524); display: grid; place-items: center; color: #fff; font-size: 10px; text-align: center; font-weight: bold; line-height: 1.2; }
  </style></head>
  <body><div class="cert">
    <div class="corner c1"></div><div class="corner c2"></div><div class="corner c3"></div><div class="corner c4"></div>
    <div class="head">
      <div class="org">NayePankh Foundation</div>
      <h1>Certificate of Appreciation</h1>
      <div class="sub">This certificate is proudly presented to</div>
    </div>
    <div class="center"><div class="name">${name}</div></div>
    <p class="cite">${citation}</p>
    <div class="event">${event.title}${event.category ? " &middot; " + event.category : ""}</div>
    <div class="foot">
      <div class="sig"><div class="line"></div>Team NayePankh</div>
      <div class="seal">NAYE<br>PANKH</div>
      <div class="sig"><div class="line"></div>${date}</div>
    </div>
  </div>
  <script>window.onload = () => setTimeout(() => window.print(), 400);</script>
  </body></html>`);
  win.document.close();
}

export default function Certificates() {
  const { user } = useAuth();
  const [regs, setRegs] = useState(null);
  const [busy, setBusy] = useState(null);

  useEffect(() => { volunteerApi.myEvents().then((r) => setRegs(r.registrations)).catch(() => setRegs([])); }, []);
  if (!regs) return <Loader />;

  // A certificate is unlocked once the event has ended.
  const earned = regs.filter((r) => r.event && isEventEnded(r.event));

  const download = async (event) => {
    setBusy(event._id);
    try {
      const res = await aiApi.certificate({
        volunteerName: user?.name || "Volunteer",
        eventTitle: event.title,
        category: event.category,
        eventDescription: event.description,
      });
      openCertificate({ name: user?.name || "Volunteer", event, citation: res.citation });
    } catch (e) {
      toast.error(e.message);
    } finally { setBusy(null); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">Certificates</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">Completed events ke certificates yahaan milte hain — AI har certificate ka text event ke hisaab se likhta hai.</p>
      </div>

      {earned.length === 0 ? (
        <div className="card text-center">
          <Wings size={60} className="mx-auto text-plume-600 dark:text-plume-400" />
          <p className="mt-3 text-ink-mute dark:text-paper/60">Jab tumhare registered events complete (ya admin dwara end) ho jaayenge, unke certificates yahaan unlock ho jaayenge.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {earned.map((r) => (
            <div key={r._id} className="card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-plume-50 text-plume-600 dark:bg-white/5"><Award size={22} /></span>
                <div>
                  <p className="font-display font-bold">{r.event?.title}</p>
                  <p className="text-xs text-ink-mute dark:text-paper/60">{r.event?.category} · Certificate ready</p>
                </div>
              </div>
              <button onClick={() => download(r.event)} disabled={busy === r.event._id} className="btn-primary px-3">
                {busy === r.event._id ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
