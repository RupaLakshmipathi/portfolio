import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin, GraduationCap, BrainCircuit, Code2, BriefcaseBusiness, Award, ExternalLink, FileText, Phone, Terminal, Database, Layers3 } from "lucide-react";
import { profile, skills, experience, projects, education, certifications } from "./data";

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

function Heading({ kicker, title, detail }) {
  return <div className="mb-10 max-w-2xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[.28em] text-violet-300">{kicker}</p><h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>{detail && <p className="mt-4 leading-7 text-zinc-400">{detail}</p>}</div>;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
  return <div className="min-h-screen overflow-hidden bg-ink text-zinc-200">
    <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,.14),_transparent_48%)]" />
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight text-white"><span className="text-violet-300">{"<"}</span> Rupa Sri <span className="text-violet-300">{" />"}</span></a>
        <div className="hidden items-center gap-6 md:flex">{links.map(x => <a key={x} href={`#${x.toLowerCase()}`} className="text-xs text-zinc-400 transition hover:text-white">{x}</a>)}<a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-full border border-violet-400/40 px-4 py-2 text-xs text-violet-200 hover:bg-violet-400/10">Resume ↗</a></div>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="border-t border-white/5 bg-panel px-6 py-3 md:hidden">{links.map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-zinc-300">{x}</a>)}</div>}
    </header>

    <main className="relative z-10">
      <section id="home" className="wrap grid min-h-[calc(100vh-4rem)] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial="hidden" animate="visible" variants={reveal}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-3 py-1.5 text-xs text-violet-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Computer Science & Engineering</div>
          <p className="mb-4 text-sm tracking-wide text-zinc-400">HELLO, I'M</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-6xl lg:text-7xl">Lakshmipathi <span className="gradient">Rupa Sri</span></h1>
          <h2 className="mt-6 text-xl font-medium text-zinc-300 sm:text-2xl">{profile.role}</h2>
          <p className="mt-5 max-w-xl leading-8 text-zinc-400">{profile.summary}</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#projects" className="rounded-full bg-violet-300 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-violet-200">Explore projects <ArrowUpRight className="ml-2 inline h-4 w-4"/></a><a href="#contact" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5">Contact me</a></div>
          <div className="mt-10 flex flex-wrap items-center gap-5 text-zinc-500"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin/></a><a href={profile.leetcode} target="_blank" rel="noreferrer" className="text-xs font-bold hover:text-white">LeetCode</a><span className="flex items-center gap-1 text-xs"><MapPin size={14}/>{profile.location}</span></div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7}} className="relative mx-auto w-full max-w-[410px]">
          <div className="absolute -inset-5 rounded-[2rem] bg-violet-500/10 blur-3xl"/>
          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-950 p-3 shadow-glow">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-zinc-900">
              <img src={profile.photo} alt="Lakshmipathi Rupa Sri" className="h-full w-full object-cover" onError={e => { e.currentTarget.style.display="none"; e.currentTarget.nextSibling.style.display="flex"; }}/>
              <div className="absolute inset-0 hidden flex-col items-center justify-center bg-violet-950/30 text-center"><div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-violet-300/30 bg-violet-400/10 text-3xl font-semibold text-violet-200">RS</div><p className="text-sm text-zinc-300">Add your profile photo</p><p className="mt-1 text-xs text-zinc-500">public/profile.jpg</p></div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-20"><p className="text-xs uppercase tracking-[.22em] text-violet-200">Learn • Build • Grow</p><p className="mt-2 text-lg font-semibold text-white">Software meets intelligent ideas.</p></div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-7 hidden items-center gap-3 rounded-2xl border border-white/10 bg-panel px-4 py-3 shadow-xl sm:flex"><div className="rounded-xl bg-violet-400/10 p-2 text-violet-300"><BrainCircuit size={19}/></div><div><p className="text-xs text-zinc-500">Academic score</p><p className="text-sm font-medium text-white">9.67 / 10 CGPA</p></div></div>
        </motion.div>
      </section>

      <section id="about" className="wrap space-section"><Heading kicker="About me" title="Curious about technology. Focused on building." detail="I am pursuing a B.Tech in Computer Science and Engineering at Vishnu Institute of Technology. My interests span software development, problem solving, and machine learning. I enjoy learning new tools and applying them to practical projects."/>
        <div className="grid gap-4 md:grid-cols-3">{[{icon:<Code2/>,title:"Software development",desc:"Practicing programming fundamentals, data structures, algorithms, and web technologies."},{icon:<BrainCircuit/>,title:"Machine learning",desc:"Exploring classification, regression, decision trees, logistic regression, and NLP."},{icon:<Layers3/>,title:"Building end-to-end",desc:"Working across user interfaces, backend services, databases, and project documentation."}].map(a=><div key={a.title} className="card p-6"><div className="mb-5 inline-flex rounded-xl bg-violet-400/10 p-3 text-violet-300">{a.icon}</div><h3 className="font-semibold text-white">{a.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{a.desc}</p></div>)}</div>
      </section>

      <section id="skills" className="wrap space-section"><Heading kicker="Technical toolkit" title="Skills & technologies" detail="Technologies and concepts listed in my current resume."/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(s=><div key={s.title} className="card p-6"><h3 className="mb-5 flex items-center gap-2 font-semibold text-white"><Terminal size={17} className="text-violet-300"/>{s.title}</h3><div className="flex flex-wrap gap-2">{s.items.map(i=><span key={i} className="rounded-lg border border-white/[.07] bg-white/[.035] px-3 py-2 text-xs text-zinc-300">{i}</span>)}</div></div>)}</div>
      </section>

      <section id="experience" className="wrap space-section"><Heading kicker="Professional experience" title="Experience"/>
        <article className="card p-7 sm:p-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="flex gap-4"><div className="rounded-2xl bg-violet-400/10 p-3 text-violet-300"><BriefcaseBusiness size={23}/></div><div><h3 className="text-xl font-semibold text-white">{experience.role}</h3><p className="mt-1 text-violet-200">{experience.company} <span className="text-zinc-500">· {experience.type}</span></p></div></div><span className="w-fit rounded-full border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400">{experience.period}</span></div><ul className="mt-7 space-y-3">{experience.bullets.map((b,i)=><li key={i} className="flex gap-3 text-sm leading-7 text-zinc-400"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300"/>{b}</li>)}</ul></article>
      </section>

      <section id="projects" className="wrap space-section"><Heading kicker="Selected work" title="Projects" detail="Projects included in my resume, highlighting full-stack development and applied machine learning."/>
        <div className="grid gap-5 lg:grid-cols-2">{projects.map(p=><motion.article whileHover={{y:-4}} key={p.name} className="overflow-hidden rounded-3xl border border-white/[.08] bg-panel"><div className={`relative h-36 bg-gradient-to-br ${p.visual} p-6`}><span className="absolute right-6 top-4 text-5xl font-semibold text-white/10">{p.number}</span><div className="flex h-full items-end"><div><p className="text-xs uppercase tracking-[.18em] text-violet-200">{p.subtitle}</p><h3 className="mt-2 text-2xl font-semibold text-white">{p.name}</h3></div></div></div><div className="p-6"><p className="min-h-[105px] text-sm leading-7 text-zinc-400">{p.description}</p><div className="mt-5 flex flex-wrap gap-2">{p.stack.map(t=><span key={t} className="rounded-full border border-zinc-700 px-3 py-1 text-[11px] text-zinc-300">{t}</span>)}</div>{(p.github || p.demo) && <div className="mt-6 flex gap-5 border-t border-white/[.06] pt-5">{p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white hover:text-violet-300"><Github size={16}/>GitHub ↗</a>}{p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ExternalLink size={15}/>Live demo ↗</a>}</div>}</div></motion.article>)}</div>
      </section>

      <section id="education" className="wrap space-section"><Heading kicker="Academic background" title="Education"/>
        <div className="card flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between"><div className="flex gap-4"><div className="rounded-2xl bg-violet-400/10 p-3 text-violet-300"><GraduationCap size={25}/></div><div><h3 className="text-xl font-semibold text-white">{education.degree}</h3><p className="mt-1 text-zinc-300">{education.branch}</p><p className="mt-2 text-sm text-zinc-400">{education.institute}</p><p className="mt-1 text-xs text-zinc-500">{education.period}</p></div></div><div className="rounded-xl border border-violet-400/20 bg-violet-400/5 px-5 py-3"><p className="text-xs text-zinc-500">Academic performance</p><p className="mt-1 text-xl font-semibold text-violet-200">{education.cgpa}</p></div></div>
      </section>

      <section id="certifications" className="wrap space-section"><Heading kicker="Continuous learning" title="Certifications"/>
        <div className="grid gap-3 sm:grid-cols-2">{certifications.map(c=><div key={c} className="card flex items-start gap-3 p-5"><div className="rounded-xl bg-violet-400/10 p-2 text-violet-300"><Award size={18}/></div><p className="text-sm leading-6 text-zinc-300">{c}</p></div>)}</div>
      </section>

      <section id="contact" className="wrap space-section pb-20"><div className="relative overflow-hidden rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-500/10 via-panel to-panel p-8 sm:p-12"><div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"/><div className="relative max-w-2xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[.28em] text-violet-300">Contact</p><h2 className="text-3xl font-semibold text-white sm:text-4xl">Let's connect.</h2><p className="mt-4 leading-7 text-zinc-400">For opportunities, collaboration, or a conversation about software development and AI, feel free to reach out.</p><div className="mt-8 flex flex-wrap gap-3"><a href={`mailto:${profile.email}`} className="rounded-full bg-violet-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-violet-200"><Mail className="mr-2 inline" size={16}/>Email me</a><a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-full border border-zinc-700 px-5 py-3 text-sm text-white hover:bg-white/5"><FileText className="mr-2 inline" size={16}/>View resume</a></div><div className="mt-7 flex flex-wrap gap-5 text-xs text-zinc-400"><span><Phone className="mr-1 inline" size={13}/>{profile.phone}</span><span><Mail className="mr-1 inline" size={13}/>{profile.email}</span><a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn ↗</a></div></div></div></section>
    </main>
    <footer className="wrap border-t border-white/[.06] py-7 text-center text-xs text-zinc-600">© {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.</footer>
  </div>;
}