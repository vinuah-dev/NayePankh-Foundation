import { Target, Eye, Compass } from "lucide-react";
import SectionHeading from "../../components/SectionHeading.jsx";
import Wings from "../../components/Wings.jsx";

const pillars = [
  { icon: Target, title: "Mission", text: "To empower underserved communities through education, awareness and sustainable volunteer-led action." },
  { icon: Eye, title: "Vision", text: "A society where every individual has the wings — skills, support and opportunity — to rise." },
  { icon: Compass, title: "Objectives", text: "Bridge resource gaps, build youth leadership, and digitise grassroots impact at scale." },
];

const team = [
  { name: "Founder & Director", role: "Strategy & Partnerships" },
  { name: "Programs Lead", role: "Education & Awareness" },
  { name: "Volunteer Head", role: "Community & Engagement" },
  { name: "Tech Lead", role: "Digital & AI" },
];

export default function About() {
  return (
    <div className="container-x py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="About NayePankh" title="Impact that helps people fly on their own"
            subtitle="We don't just hand out support — we build capability. NayePankh Foundation runs programs in education, awareness, community development and youth empowerment." />
        </div>
        <div className="grid place-items-center rounded-3xl bg-plume-50 p-12 text-plume-600 dark:bg-white/5 dark:text-plume-400">
          <Wings size={180} className="animate-floaty" />
        </div>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="card">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-plume-600 text-white"><p.icon size={22} /></div>
            <h3 className="mt-4 font-display text-xl font-bold">{p.title}</h3>
            <p className="mt-2 text-sm text-ink-mute dark:text-paper/70">{p.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <SectionHeading eyebrow="Our people" title="The team behind the wings" center />
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="card text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-plume-500 to-marigold-400 text-white"><Wings size={28} /></div>
              <h4 className="mt-3 font-display font-bold">{m.name}</h4>
              <p className="text-sm text-ink-mute dark:text-paper/60">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
