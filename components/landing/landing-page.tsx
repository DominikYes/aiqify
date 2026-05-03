'use client';

import { motion } from 'framer-motion';
import { Brain, Briefcase, CheckCircle2, FolderKanban, LayoutTemplate, Library, MessageSquare, Rocket, Search, ShieldCheck, Sparkles, Target } from 'lucide-react';

const links = ['Home', 'Features', 'Course', 'Vault', 'Pricing', 'About'];
const features = [
  ['Full Course', 'Structured lessons that teach positioning, offers, outreach, and delivery.', Library],
  ['AI Mentor', 'Ask for strategy, daily priorities, and execution guidance instantly.', Brain],
  ['Components Vault', 'Premium sections and UI blocks ready for commercial projects.', LayoutTemplate],
  ['Template Library', 'Reusable website templates built for speed and conversion.', FolderKanban],
  ['Prompt Library', 'Proven prompts for copy, positioning, sales, and systems.', MessageSquare],
  ['Daily Uploads', 'Fresh resources and updates to keep your edge moving forward.', Sparkles],
  ['Action Tasks', 'Focused checklists that turn learning into measurable outcomes.', Target],
  ['Progress Tracking', 'Visual milestones to keep you consistent and accountable.', CheckCircle2]
];

const fadeIn = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function LandingPage() {
  return (
    <main className="bg-luxe min-h-screen">
      <div className="fixed inset-0 grid-gloss opacity-20 pointer-events-none" />
      <div className="relative">
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="text-2xl font-semibold tracking-tight">aiqify</div>
            <div className="hidden items-center gap-7 text-sm text-white/80 lg:flex">{links.map((l)=><a key={l} href="#" className="transition hover:text-crimson">{l}</a>)}</div>
            <div className="flex items-center gap-3"><button className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-white/40">Login</button><button className="rounded-full bg-crimson px-5 py-2 text-sm font-medium shadow-glow">Get Started</button></div>
          </div>
        </nav>

        <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-20 lg:grid-cols-2">
          <motion.div variants={fadeIn} initial="hidden" animate="show" transition={{ duration: .6 }}>
            <p className="mb-5 inline-block rounded-full border border-crimson/40 bg-crimson/10 px-4 py-2 text-xs uppercase tracking-[.2em] text-crimson">Intelligent Execution for Digital Growth</p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">Learn How to Sell Websites and Build a Digital Income System</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">Aiqify gives you the course, AI guidance, premium templates, components, and action systems to help you learn faster and grow with structure.</p>
            <div className="mt-8 flex gap-4"><button className="rounded-full bg-crimson px-6 py-3 font-semibold">Get Started</button><button className="rounded-full border border-white/25 px-6 py-3">Explore Platform</button></div>
            <div className="mt-8 space-y-2 text-sm text-white/70"><p>✓ Build your offer with clarity</p><p>✓ Launch faster with templates and systems</p><p>✓ Follow a guided roadmap to paid delivery</p></div>
          </motion.div>
          <motion.div variants={fadeIn} initial="hidden" animate="show" transition={{ duration: .8 }} className="rounded-3xl border border-white/15 bg-black/35 p-6 shadow-glow">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-black to-crimson/30 p-5">
              <div className="mb-4 flex items-center justify-between text-white/80"><span>Platform Overview</span><ShieldCheck size={18} /></div>
              <div className="grid gap-4 md:grid-cols-2">
                {['Course', 'AI Coach', 'Templates', 'Components', 'Daily Drops'].map((item) => <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4">{item}</div>)}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 text-center"><p className="text-4xl font-semibold leading-tight text-white/90">Aiqify is an intelligent learning and execution platform built to help ambitious people learn how to sell websites, build offers, and grow online with better systems.</p></section>

        <Section title="What you get"><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{features.map(([title, desc, Icon]) => <Card key={title as string} title={title as string} desc={desc as string} icon={Icon as any} />)}</div></Section>

        <Section title="Platform Preview"><div className="rounded-3xl border border-white/10 bg-black/35 p-8"><div className="h-64 rounded-2xl bg-gradient-to-br from-black via-[#1b0a11] to-crimson/40 p-6 md:h-96"><div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-5">{['Course','AI Coach','Templates','Components','Daily Drops'].map((t)=><div key={t} className="rounded-xl bg-black/50 p-3 text-center">{t}</div>)}</div></div></div></Section>

        <Section title="Course Modules"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">{['Foundations','Website Building','Selling Services','Delivery System','Scaling & Systems'].map((m,i)=><div key={m} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-crimson">Module {i+1}</div><h3 className="mt-2 font-semibold">{m}</h3><p className="mt-2 text-sm text-white/70">Step-by-step lessons to build confidence and capability.</p><span className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs">{8+i} lessons</span></div>)}</div><div className="mt-8"><button className="rounded-full bg-crimson px-6 py-3">View Full Curriculum</button></div></Section>

        <Section title="Your AI Mentor for Action, Strategy, and Growth"><div className="grid gap-6 lg:grid-cols-2"><div><p className="text-white/70">Ask: what should I do today, help me get clients, review my offer, and improve my portfolio. Get practical next actions instantly.</p></div><div className="rounded-2xl border border-white/10 bg-black/40 p-5"><p className="text-sm text-white/60">AI Mentor</p><div className="mt-4 space-y-3">{['What should I do today?','Help me get clients','Review my offer','Improve my portfolio'].map(q=><div key={q} className="rounded-xl bg-white/5 p-3">{q}</div>)}</div></div></div></Section>

        <Section title="Daily Components & Templates Vault"><div className="rounded-2xl border border-white/10 bg-black/35 p-6"><div className="mb-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white/60"><Search size={16}/> Search components...</div><div className="grid gap-4 md:grid-cols-3">{['Hero sections','Pricing sections','Portfolio blocks','Navbars','Dashboards','Landing pages'].map(n=><div key={n} className="rounded-xl border border-white/10 bg-white/5 p-4"><div className="mb-2 inline-block rounded-full bg-crimson/20 px-2 py-1 text-xs text-crimson">New today</div><div>{n}</div></div>)}</div></div></Section>

        <Section title="Success Roadmap"><div className="grid gap-4 md:grid-cols-5">{['Learn','Build','Package','Reach Out','Deliver'].map((s)=><div key={s} className="rounded-xl border border-white/10 bg-white/5 p-4"><Rocket className="mb-3 text-crimson" size={18}/><h4>{s}</h4></div>)}</div></Section>
        <Section title="Testimonials"><div className="grid gap-4 md:grid-cols-3">{['Aiqify gave me a clearer workflow and helped me stop guessing.','I built confidence with structured action tasks and daily momentum.','My website delivery speed improved because everything is templated.'].map((t,i)=><div key={i} className="rounded-xl border border-white/10 bg-white/5 p-5"><p className="text-white/75">“{t}”</p><p className="mt-4 text-sm text-white/50">User {i+1}, Freelancer</p></div>)}</div></Section>

        <Section title="FAQ"><div className="space-y-3">{['Who is Aiqify for?','Is this beginner friendly?','What will I learn?','Do I get templates and components?','How often is new content added?','Is there an AI mentor?','Can I use this to sell websites?','Do I need coding experience?'].map(q=><details key={q} className="rounded-xl border border-white/10 bg-white/5 p-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="pt-2 text-sm text-white/65">Yes—Aiqify is designed to guide you from learning to execution with clear next steps.</p></details>)}</div></Section>

        <section className="mx-auto max-w-7xl px-6 pb-10"><div className="rounded-3xl border border-crimson/30 bg-gradient-to-r from-black via-[#220914] to-crimson/40 p-10 text-center"><h2 className="text-3xl font-bold">Ready to Learn, Build, and Sell Smarter?</h2><div className="mt-6 flex justify-center gap-4"><button className="rounded-full bg-crimson px-6 py-3">Get Started</button><button className="rounded-full border border-white/25 px-6 py-3">Contact Us</button></div></div></section>

        <footer className="border-t border-white/10 bg-black/50"><div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3"><div><div className="text-2xl font-semibold">aiqify</div><p className="mt-2 text-sm text-white/60">Premium execution-first learning platform for digital growth.</p></div><div className="text-sm text-white/70">{links.map(l=><div key={l} className="py-1">{l}</div>)}</div><div className="text-sm text-white/70">X · Instagram · LinkedIn</div></div><p className="pb-6 text-center text-xs text-white/40">© {new Date().getFullYear()} Aiqify. All rights reserved.</p></footer>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mx-auto max-w-7xl px-6 py-10"><h2 className="mb-6 text-3xl font-semibold">{title}</h2>{children}</section>;
}

function Card({ title, desc, icon: Icon }: { title: string; desc: string; icon: any }) {
  return <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-crimson/40"><Icon className="mb-3 text-crimson" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-white/70">{desc}</p></div>;
}
