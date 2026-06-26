import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, CalendarCheck, Megaphone, Clock, ArrowRight, Quote, Sparkles, TrendingUp } from "lucide-react";
import { eventApi, campaignApi } from "../../services/index.js";
import Wings from "../../components/Wings.jsx";
import StatCard from "../../components/StatCard.jsx";
import EventCard from "../../components/EventCard.jsx";
import CampaignCard from "../../components/CampaignCard.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import FeatherField from "../../components/FeatherField.jsx";
import CountUp from "../../components/CountUp.jsx";
import { isEventActive } from "../../utils/eventStatus.js";

const impact = [
  { icon: Users, label: "Active volunteers", value: 1200, suffix: "+" },
  { icon: CalendarCheck, label: "Events conducted", value: 340 },
  { icon: Megaphone, label: "Campaigns run", value: 58 },
  { icon: Clock, label: "Volunteer hours", value: 26, suffix: "k" },
];

const testimonials = [
  { name: "Aarav", role: "Volunteer · Pune", text: "NayePankh gave me a way to turn weekends into real impact. The platform makes everything effortless." },
  { name: "Diya", role: "Volunteer · Nagpur", text: "From signing up to tracking my hours and badges — it finally feels organised and rewarding." },
  { name: "Rhea", role: "Coordinator", text: "Managing 200 volunteers used to mean ten spreadsheets. Now it's one dashboard and AI does the writing." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" } }),
};

export default function Home() {
  const [events, setEvents] = useState([]);
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    eventApi.list().then((r) => setEvents(r.events.filter(isEventActive).slice(0, 3))).catch(() => {});
    campaignApi.list().then((r) => setCampaigns(r.campaigns.slice(0, 2))).catch(() => {});
  }, []);

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-plume-300/30 blur-3xl dark:bg-plume-700/20" />
          <div className="absolute right-[-10rem] top-20 h-[26rem] w-[26rem] rounded-full bg-marigold-400/20 blur-3xl" />
        </div>

        <div className="container-x grid items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          {/* Left: thesis */}
          <div>
            <motion.div initial="hidden" animate="show" variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-plume-600/20 bg-plume-50/60 px-3 py-1.5 text-xs font-semibold text-plume-700 dark:border-white/10 dark:bg-white/5 dark:text-plume-300">
              <Sparkles size={13} /> AI-powered NGO platform
            </motion.div>

            <motion.h1 custom={1} initial="hidden" animate="show" variants={fadeUp}
              className="font-display text-[2.7rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Give changemakers<br /><span className="text-gradient">new wings.</span>
            </motion.h1>

            <motion.p custom={2} initial="hidden" animate="show" variants={fadeUp}
              className="mt-6 max-w-md text-lg leading-relaxed text-ink-mute dark:text-paper/70">
              One hub for volunteers, events and campaigns — so NayePankh spends less time on paperwork and more time creating impact.
            </motion.p>

            <motion.div custom={3} initial="hidden" animate="show" variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">Become a volunteer <ArrowRight size={16} /></Link>
              <Link to="/campaigns" className="btn-ghost">See our campaigns</Link>
            </motion.div>

            <motion.div custom={4} initial="hidden" animate="show" variants={fadeUp}
              className="mt-9 flex items-center gap-6 text-sm text-ink-mute dark:text-paper/60">
              <div>
                <p className="font-display text-xl font-bold text-ink dark:text-paper"><CountUp to={1200} suffix="+" /></p>
                <p>volunteers</p>
              </div>
              <div className="h-8 w-px bg-black/10 dark:bg-white/10" />
              <div>
                <p className="font-display text-xl font-bold text-ink dark:text-paper"><CountUp to={26} suffix="k" /></p>
                <p>hours given</p>
              </div>
              <div className="h-8 w-px bg-black/10 dark:bg-white/10" />
              <div>
                <p className="font-display text-xl font-bold text-ink dark:text-paper"><CountUp to={340} /></p>
                <p>events</p>
              </div>
            </motion.div>
          </div>

          {/* Right: signature visual */}
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.6 }}
            className="relative mx-auto w-full max-w-sm">
            <div className="relative grid place-items-center overflow-hidden rounded-[2.5rem] border border-plume-600/15 bg-gradient-to-br from-plume-50 via-white to-marigold-400/10 p-14 shadow-lift dark:border-white/10 dark:from-white/5 dark:via-transparent dark:to-white/0">
              <FeatherField />
              <span className="relative animate-floaty text-plume-600 dark:text-plume-400"><Wings size={210} /></span>
            </div>

            {/* floating glass impact card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="glass absolute -bottom-5 -left-5 flex items-center gap-3 p-4 shadow-lift">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-plume-600 text-white"><TrendingUp size={18} /></span>
              <div>
                <p className="font-display text-lg font-extrabold leading-none"><CountUp to={26000} suffix="+" /></p>
                <p className="text-xs text-ink-mute dark:text-paper/70">hours of impact</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- IMPACT BAND ---------- */}
      <section className="container-x py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((s, i) => <StatCard key={i} {...s} accent={i % 2 ? "marigold" : "plume"} />)}
        </div>
      </section>

      {/* ---------- ABOUT TEASER ---------- */}
      <section className="container-x py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading eyebrow="Who we are" title="A foundation built on lift, not charity"
              subtitle="NayePankh works across education, awareness, community development and youth empowerment — helping people rise on their own strength." />
            <Link to="/about" className="btn-ghost">Learn our story <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Education drives", "Awareness camps", "Community welfare", "Skill workshops"].map((t, i) => (
              <motion.div key={t} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="card text-sm font-medium">{t}</motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- EVENTS ---------- */}
      <section className="container-x py-10">
        <SectionHeading eyebrow="Get involved" title="Upcoming events" center />
        <div className="grid gap-5 md:grid-cols-3">
          {events.length ? events.map((e) => <EventCard key={e._id} event={e} />)
            : <p className="col-span-3 text-center text-ink-mute">Run the seed script to load demo events.</p>}
        </div>
        <div className="mt-8 text-center"><Link to="/events" className="btn-ghost">View all events</Link></div>
      </section>

      {/* ---------- CAMPAIGNS ---------- */}
      <section className="container-x py-10">
        <SectionHeading eyebrow="Active now" title="Featured campaigns" center />
        <div className="grid gap-5 md:grid-cols-2">
          {campaigns.map((c) => <CampaignCard key={c._id} campaign={c} />)}
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="container-x py-16">
        <SectionHeading eyebrow="Voices" title="What our community says" center />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} className="card">
              <Quote className="text-marigold-500" size={26} />
              <p className="mt-3 text-sm text-ink-mute dark:text-paper/75">{t.text}</p>
              <p className="mt-4 font-display text-sm font-bold">{t.name}</p>
              <p className="text-xs text-ink-mute dark:text-paper/50">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container-x pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-plume-600 px-8 py-14 text-center text-white">
          <FeatherField />
          <Wings size={60} className="relative mx-auto mb-4 opacity-90" />
          <h2 className="relative font-display text-3xl font-extrabold">Ready to spread your wings?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/80">Join hundreds of volunteers creating measurable change across Maharashtra and beyond.</p>
          <Link to="/register" className="btn relative mt-6 bg-white text-plume-700 hover:bg-plume-50">Start volunteering <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
