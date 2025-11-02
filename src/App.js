import React from "react";

/**
 * Khoula Hospital — SPSS for Data Analysis (Workshop)
 * Date: Monday, 3 November 2025
 * Location: Khoula Hospital, Muscat · Room 5, Oman
 *
 * Workshop ends at 2:30 PM.
 */

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6 tracking-tight text-blue-900">{title}</h2>
      <div className="space-y-4 text-slate-800 leading-relaxed">{children}</div>
    </section>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-xs md:text-sm ring-1 ring-inset ring-blue-300 bg-white shadow-sm mr-2 mb-2">
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl shadow-sm ring-1 ring-blue-200 bg-white ${className}`}>{children}</div>;
}

function Button({ children, href }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-2xl px-4 py-2 bg-blue-700 text-white hover:bg-blue-800 shadow-sm active:scale-[.99] inline-block">
      {children}
    </a>
  );
}

function Timetable() {
  const items = [
    { time: "08:30 – 09:00", title: "Registration & Setup", notes: "Install/launch SPSS, load sample datasets" },
    { time: "09:00 – 09:15", title: "Welcome & Objectives", notes: "Workshop flow, outcomes, housekeeping" },
    { time: "09:15 – 10:00", title: "SPSS Basics", notes: "Interface, Data View vs Variable View, labels, missing data" },
    { time: "10:00 – 10:15", title: "Coffee Break", notes: "—" },
    { time: "10:15 – 11:00", title: "Data Import & Cleaning", notes: "CSV/Excel import, variable types, recoding, filtering" },
    { time: "11:00 – 11:45", title: "Descriptive Statistics & Graphs", notes: "Frequencies, Explore; Bar, Histogram, Boxplot" },
    { time: "11:45 – 12:30", title: "Comparing Groups", notes: "t-tests (independent/paired), One-way ANOVA" },
    { time: "12:30 – 12:45", title: "Break", notes: "—" },
    { time: "12:45 – 13:15", title: "Non-Parametric Tests", notes: "Mann–Whitney, Wilcoxon, Kruskal–Wallis" },
    { time: "13:15 – 13:45", title: "Correlation & Regression", notes: "Pearson/Spearman, Simple Linear Regression" },
    { time: "13:45 – 14:30", title: "Wrap-up, Q&A & Certificates", notes: "Evaluation and next steps" },
  ];

  return (
    <Card className="overflow-hidden">
      <div className="divide-y divide-blue-100">
        {items.map((it, idx) => (
          <div key={idx} className="grid md:grid-cols-[160px_1fr] gap-4 p-4 hover:bg-blue-50">
            <div className="font-mono text-sm text-blue-700">{it.time}</div>
            <div>
              <div className="font-medium text-blue-900">{it.title}</div>
              <div className="text-slate-700 text-sm mt-1">{it.notes}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-blue-50 text-slate-900">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-blue-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <div className="font-semibold text-lg text-blue-900">SPSS for Data Analysis — Workshop</div>
            <div className="text-sm text-slate-600">Khoula Hospital, Muscat · Room 5 · Mon, 3 Nov 2025</div>
          </div>
          <nav className="hidden md:flex gap-3 text-sm">
            {[ ["Info", "info"], ["Timetable", "timetable"], ["Materials", "materials"], ["Registration", "registration"], ["Evaluation", "evaluation"] ].map(([label, id]) => (
              <a key={id} href={`#${id}`} className="px-3 py-1 rounded-xl hover:bg-blue-50 text-blue-800">{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Hands-On SPSS for Healthcare Data</h1>
        <p className="text-slate-800 mb-6">
          Practical workshop guiding clinicians, biomedical scientists, and students in performing statistical analyses using IBM SPSS Statistics on real hospital datasets.
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          <Pill>Mon, 3 Nov 2025</Pill>
          <Pill>08:30 – 14:30 (Asia/Muscat)</Pill>
          <Pill>Khoula Hospital, Muscat · Room 5</Pill>
        </div>
        <div className="flex gap-3">
          <Button href="https://forms.gle/J8c7k8YcyFVkUBX58">Register Now</Button>
          <a href="#timetable" className="rounded-2xl px-4 py-2 ring-1 ring-blue-300 text-blue-800 hover:bg-blue-50 shadow-sm active:scale-[.99] inline-block">View Timetable</a>
        </div>
      </section>

      <Section id="info" title="About the Workshop">
        <p>
          This half-day workshop introduces SPSS for practical healthcare data analysis. Participants will learn to import datasets,
          manage variables, perform statistical tests, and visualize results — suitable for clinicians, researchers, and students aiming to apply data analysis in real-world hospital contexts.
        </p>
      </Section>

      <Section id="timetable" title="Timetable (08:30–14:30)">
        <Timetable />
      </Section>

      <Section id="materials" title="Materials">
        <p>Workshop slides, SPSS datasets, and additional resources will be shared with all participants on the day of the event.</p>
      </Section>

      <Section id="registration" title="Registration">
        <Card className="p-6 text-center">
          <p className="mb-4">Please register to confirm your participation. Seats are limited.</p>
          <Button href="https://forms.gle/J8c7k8YcyFVkUBX58">Open Registration Form</Button>
        </Card>
      </Section>

      <Section id="evaluation" title="Workshop Evaluation">
        <Card className="p-6 text-center">
          <p className="mb-4">We value your feedback! Please complete the short evaluation form after the workshop.</p>
          <Button href="https://forms.gle/J8c7k8YcyFVkUBX58">Open Evaluation Form</Button>
        </Card>
      </Section>

      <footer className="border-t border-blue-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-700">
          <p>© {new Date().getFullYear()} SPSS Workshop · Khoula Hospital, Muscat · Room 5</p>
          <p>For inquiries: <strong>Mr. Nabras Al-Mahrami</strong> · <a className="underline text-blue-700" href="mailto:nabras.almahrami@ochs.edu.om">nabras.almahrami@ochs.edu.om</a></p>
        </div>
      </footer>
    </div>
  );
}
