import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { 
  Github, Linkedin, Instagram, Mail, Phone, Download, ExternalLink, Sun, Moon, 
  Filter, ChevronRight, Sparkles, Code2, LineChart, BriefcaseBusiness, GraduationCap, Award, UserRound
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RTooltip } from "recharts";

// ——————————————————————————
// CONFIG – Edit these to update your details
// ——————————————————————————
const PROFILE = {
  name: "Gangarapu Ganesh",
  nickname: "Bujji",
  title: "Data Analyst · Business Analyst · Front‑End Developer",
  location: "Hyderabad, India",
  email: "gangarapuganesh225@gmail.com",
  phone: "+91 95507 51672",
  socials: {
    linkedin: "https://www.linkedin.com/in/gangarapu-ganesh-16a7021b8",
    github: "https://github.com/", // ← add your username
    instagram: "https://www.instagram.com/its_ganesh_naidu_531/",
  },
  summary:
    "Data‑driven professional with 2+ years at First American India (Data Labs). Skilled in Python, SQL, Power BI, Excel, and modern web development. Passionate about clean dashboards, automation, and storytelling with data.",
  highlights: [
    "2 yrs – First American India (Data Labs)",
    "MCA, 2025 · B.Sc (Math), 2022",
    "Cloud & Big Data Internship – Handwritten Digit Prediction",
  ],
};

const SKILLS = [
  { name: "Python", value: 85 },
  { name: "SQL", value: 88 },
  { name: "Power BI", value: 90 },
  { name: "Excel", value: 92 },
  { name: "HTML/CSS/JS", value: 84 },
  { name: "Django", value: 70 },
  { name: "MySQL", value: 82 },
  { name: "VBA", value: 78 },
];

const CERTS = [
  { name: "Excel Data Analysis", year: "2024" },
  { name: "SQL Essential", year: "2024" },
];

const EXPERIENCE = [
  {
    role: "Associate – Data Labs",
    company: "First American India",
    period: "2023 – Present",
    details: [
      "Provide tax certificates and verify property/tax status with high accuracy",
      "Built QA checks & SOPs; supported peers to resolve edge‑case orders",
      "Automation & research for improving throughput and data quality",
    ],
  },
  {
    role: "Cloud & Big Data Intern",
    company: "(Academic)",
    period: "2024",
    details: [
      "Project: Handwritten Digit Prediction – ML classification pipeline",
    ],
  },
];

const EDUCATION = [
  { degree: "MCA", school: "Vaagdevi Engineering College", year: "2025" },
  { degree: "B.Sc (Math)", school: "Sphoorthy Degree & PG College", year: "2022" },
];

const PROJECTS = [
  {
    title: "Heart Disease Analysis Dashboard",
    type: "Power BI",
    description:
      "Interactive clinical KPIs, cohort filters, and risk segmentation for decision support.",
    stack: ["Power BI", "DAX", "Data Modeling"],
    link: "#",
  },
  {
    title: "India Exports Analysis Dashboard",
    type: "Power BI",
    description:
      "Country‑wise trends, YoY deltas, and top commodities with bookmark‑driven storytelling.",
    stack: ["Power BI", "Power Query", "DAX"],
    link: "#",
  },
  {
    title: "Resource Utilization Dashboard",
    type: "Power BI",
    description:
      "Team capacity, utilization heatmaps, and SLA tracking with alerts.",
    stack: ["Power BI", "Power Query", "DAX"],
    link: "#",
  },
  {
    title: "Tax Directory Webpage",
    type: "Web",
    description:
      "Single‑page app (HTML/CSS/JS) to navigate tax directories and details efficiently.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Wedding Invitation Webpage",
    type: "Web",
    description:
      "Romantic interactive invite with gallery, background music, and QR save‑the‑date.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Smart Leave Tracker (VBA)",
    type: "Automation",
    description:
      "Excel UserForm, monthly caps, alerts, and process‑based controls with color logic.",
    stack: ["Excel", "VBA"],
    link: "#",
  },
  {
    title: "Real‑Time Chat & Finance Tracker (Planned)",
    type: "Web",
    description:
      "Django + MySQL app combining chat with personal finance features.",
    stack: ["Python", "Django", "MySQL"],
    link: "#",
  },
];

// colors for pie slices (will inherit from current theme if using CSS vars)
const PIE_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--secondary))",
  "hsl(var(--muted))",
  "hsl(var(--accent))",
  "hsl(var(--destructive))",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
];

function SkillPie() {
  const data = SKILLS.map((s) => ({ name: s.name, value: s.value }));
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={110}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <RTooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function Header({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/80 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">GG · Portfolio</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="#projects" className="text-sm hover:underline">Projects</a>
          <a href="#experience" className="text-sm hover:underline">Experience</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4" />
            <Switch checked={dark} onCheckedChange={setDark} />
            <Moon className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6 items-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Badge className="mb-3 rounded-2xl">Open to Opportunities</Badge>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">{PROFILE.name}</h1>
        <p className="text-muted-foreground mt-2 text-lg">{PROFILE.title}</p>
        <p className="mt-4 text-base leading-relaxed">{PROFILE.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {PROFILE.highlights.map((h) => (
            <Badge key={h} variant="secondary" className="rounded-2xl">{h}</Badge>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#projects"><Code2 className="mr-2 h-4 w-4" /> Explore Projects</a>
          </Button>
          <Button variant="outline" asChild>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
            </a>
          </Button>
        </div>
        <div className="mt-3 text-xs text-muted-foreground">aka “{PROFILE.nickname}” · Prepared by Ganesh</div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <Card className="rounded-2xl">
          <CardHeader className="pb-1">
            <CardTitle className="flex items-center gap-2"><UserRound className="h-5 w-5"/> About</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="opacity-70">Location</div>
              <div>{PROFILE.location}</div>
              <div className="opacity-70">Email</div>
              <div className="truncate"><a className="underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></div>
              <div className="opacity-70">Phone</div>
              <div><a className="underline" href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}>{PROFILE.phone}</a></div>
            </div>
            <div className="flex gap-3 pt-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-xl border">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>LinkedIn</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-xl border"><Github className="h-5 w-5"/></a>
              <a href={PROFILE.socials.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-xl border"><Instagram className="h-5 w-5"/></a>
              <Button variant="outline" className="ml-auto" asChild>
                <a href="#" onClick={(e)=>{e.preventDefault(); alert('Attach your PDF resume file to this button.');}}>
                  <Download className="mr-2 h-4 w-4"/> Download Resume
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LineChart className="h-5 w-5"/> Skill Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillPie />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Core Stack</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SKILLS.map((s) => (
              <div key={s.name} className="p-3 rounded-xl border">
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.value}%</div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 py-10">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BriefcaseBusiness className="h-5 w-5"/> Experience</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {EXPERIENCE.map((job) => (
            <div key={job.role} className="grid md:grid-cols-4 gap-3">
              <div className="text-sm text-muted-foreground">{job.period}</div>
              <div className="md:col-span-3">
                <div className="font-semibold">{job.role} · {job.company}</div>
                <ul className="list-disc ml-5 mt-2 text-sm space-y-1">
                  {job.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

function EducationCerts() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><GraduationCap className="h-5 w-5"/> Education</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="p-3 rounded-xl border">
              <div className="font-medium">{e.degree}</div>
              <div className="text-sm text-muted-foreground">{e.school} · {e.year}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5"/> Certifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {CERTS.map((c) => (
            <div key={c.name} className="p-3 rounded-xl border flex items-center justify-between">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-sm text-muted-foreground">Year: {c.year}</div>
              </div>
              <Badge variant="secondary">Verified</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const types = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.map(p => p.type)))], []);
  const filtered = useMemo(() => filter === "All" ? PROJECTS : PROJECTS.filter(p => p.type === filter), [filter]);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2"><Code2 className="h-5 w-5"/> Projects</h2>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4"/>
          <Tabs value={filter} onValueChange={(v)=>setFilter(v)}>
            <TabsList className="rounded-2xl">
              {types.map(t => (
                <TabsTrigger key={t} value={t} className="rounded-2xl">{t}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {filtered.map((p) => (
          <Card key={p.title} className="rounded-2xl group">
            <CardHeader>
              <CardTitle className="text-base">{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => <Badge key={s} variant="secondary" className="rounded-2xl">{s}</Badge>)}
              </div>
              <div className="mt-4">
                <Button asChild variant="outline" size="sm">
                  <a href={p.link} onClick={(e)=>{if(p.link==="#"){e.preventDefault(); alert('Add your project demo/GitHub link here.');}}}>
                    View <ExternalLink className="ml-2 h-3 w-3"/>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [loading, setLoading] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      alert("Thanks! This demo form can be connected to EmailJS, Formspree, or a serverless function.");
    }, 900);
  };
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-10">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5"/> Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4"/> {PROFILE.email}</div>
              <div className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4"/> {PROFILE.phone}</div>
              <div className="flex items-center gap-2 text-sm"><Linkedin className="h-4 w-4"/> <a className="underline" href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
              <div className="flex items-center gap-2 text-sm"><Instagram className="h-4 w-4"/> <a className="underline" href={PROFILE.socials.instagram} target="_blank" rel="noreferrer">Instagram</a></div>
            </div>

            <form onSubmit={onSubmit} className="md:col-span-2 grid grid-cols-1 gap-3">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" placeholder="Enter your name" required />
              </div>
              <div>
                <Label htmlFor="email">Your Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" required />
              </div>
              <div>
                <Label htmlFor="msg">Message</Label>
                <Textarea id="msg" placeholder="Write your message" rows={4} required />
              </div>
              <div className="flex items-center gap-3">
                <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</Button>
                <Button variant="outline" asChild>
                  <a href="mailto:gangarapuganesh225@gmail.com">Quick Email</a>
                </Button>
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
      <div className="text-xs text-muted-foreground mt-3">© {new Date().getFullYear()} {PROFILE.name}. Built with ♥ by {PROFILE.nickname}.</div>
    </section>
  );
}

export default function GaneshPortfolio() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground transition-colors">
        <Header dark={dark} setDark={setDark as any} />
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <EducationCerts />
        <Contact />
        <footer className="py-10"/>
      </div>
    </div>
  );
}
