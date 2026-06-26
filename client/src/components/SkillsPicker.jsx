import { useState } from "react";
import { X, Plus } from "lucide-react";

// value: string[], onChange: (string[]) => void
export default function SkillsPicker({ value = [], onChange, presets = [], accent = "plume", label = "Skills" }) {
  const [custom, setCustom] = useState("");
  const activeBg = accent === "marigold" ? "bg-marigold-500" : "bg-plume-600";

  const toggle = (s) => onChange(value.includes(s) ? value.filter((x) => x !== s) : [...value, s]);
  const addCustom = () => {
    const v = custom.trim();
    if (v && !value.some((x) => x.toLowerCase() === v.toLowerCase())) onChange([...value, v]);
    setCustom("");
  };
  // Selected items that aren't in the preset list (i.e. user-added)
  const customSelected = value.filter((v) => !presets.includes(v));

  return (
    <div>
      <h3 className="mb-3 font-display font-bold">{label}</h3>

      <div className="flex flex-wrap gap-2">
        {presets.map((s) => (
          <button key={s} type="button" onClick={() => toggle(s)}
            className={`rounded-full px-3.5 py-1.5 text-sm transition ${value.includes(s) ? `${activeBg} text-white` : "bg-plume-50 text-ink-mute dark:bg-white/5 dark:text-paper/70"}`}>
            {s}
          </button>
        ))}
      </div>

      {customSelected.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {customSelected.map((s) => (
            <span key={s} className={`flex items-center gap-1.5 rounded-full ${activeBg} px-3 py-1.5 text-sm text-white`}>
              {s}
              <button type="button" onClick={() => toggle(s)} className="opacity-80 hover:opacity-100"><X size={13} /></button>
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <input className="input" value={custom} placeholder="Apni skill likho aur add karo…"
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustom(); } }} />
        <button type="button" onClick={addCustom} className="btn-ghost px-3"><Plus size={16} /></button>
      </div>
    </div>
  );
}
