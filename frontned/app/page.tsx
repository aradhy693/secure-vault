const metrics = [
  { label: "Active Projects", value: "128" },
  { label: "Critical Findings", value: "34" },
  { label: "Security Hotspots", value: "219" },
  { label: "OWASP Top 10 Coverage", value: "96%" },
];

const featureCards = [
  {
    title: "Repo Onboarding",
    description:
      "Connect GitHub or upload a repo to trigger a SonarQube scan in minutes.",
  },
  {
    title: "SAST Insights",
    description:
      "Identify vulnerabilities, code smells, and security hotspots for MERN apps.",
  },
  {
    title: "OWASP Mapping",
    description:
      "Map findings to OWASP Top 10 to prioritize remediation and compliance.",
  },
  {
    title: "Actionable Reports",
    description:
      "Download branded PDF reports for audits, stakeholders, or CI/CD gates.",
  },
];

const pipelineSteps = [
  {
    step: "1",
    title: "Connect",
    description: "Authorize GitHub or upload code from your local machine.",
  },
  {
    step: "2",
    title: "Scan",
    description:
      "Trigger SonarQube and watch the pipeline run through SAST checks.",
  },
  {
    step: "3",
    title: "Visualize",
    description:
      "Track severity trends, OWASP categories, and remediation progress.",
  },
  {
    step: "4",
    title: "Secure",
    description:
      "Export reports or sync results into your CI/CD workflows.",
  },
];

const owaspCategories = [
  "A01: Broken Access Control",
  "A02: Cryptographic Failures",
  "A03: Injection",
  "A04: Insecure Design",
  "A05: Security Misconfiguration",
  "A06: Vulnerable Components",
];

export default function Home() {
  return (
    <div className="bg-slate-950 text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-lg font-semibold text-emerald-300">
            SV
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Secure Vault
            </p>
            <p className="text-xs text-slate-400">
              Secure Code Analysis Dashboard
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a className="hover:text-white" href="#features">
            Features
          </a>
          <a className="hover:text-white" href="#pipeline">
            Pipeline
          </a>
          <a className="hover:text-white" href="#reports">
            Reports
          </a>
          <a className="hover:text-white" href="#security">
            OWASP
          </a>
        </nav>
        <button className="rounded-full border border-emerald-400/50 px-4 py-2 text-sm font-medium text-emerald-200 transition hover:border-emerald-300 hover:text-white">
          Request Demo
        </button>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-10">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">
              MERN Security Platform
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Secure Code Analysis Dashboard for MERN Apps
            </h1>
            <p className="text-base text-slate-300 sm:text-lg">
              Connect your GitHub repository, trigger SonarQube scans, and monitor
              vulnerabilities, code smells, and OWASP Top 10 risks in one
              security cockpit.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">
                Connect GitHub
              </button>
              <button className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500">
                Upload Repository
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-xs text-slate-400">
              <span>Static Application Security Testing (SAST)</span>
              <span>CI/CD Ready</span>
              <span>Secure Coding Playbooks</span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Live Scan Status</p>
                <p className="text-xl font-semibold">MERN-Shopify</p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                Running
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Severity Breakdown</span>
                <span>Last 24 hours</span>
              </div>
              <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-3/12 bg-red-400" />
                <div className="h-full w-4/12 bg-amber-400" />
                <div className="h-full w-5/12 bg-emerald-400" />
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>Critical</span>
                <span>High</span>
                <span>Medium</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-8">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Core Features
            </p>
            <h2 className="text-3xl font-semibold">
              Everything you need for secure MERN delivery
            </h2>
            <p className="text-sm text-slate-400">
              Automate SAST scans, visualize risk trends, and align findings with
              OWASP Top 10.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featureCards.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="pipeline" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-lg font-semibold">Scan Pipeline</h3>
            <p className="mt-2 text-sm text-slate-400">
              Trigger SonarQube analysis on every push or manual upload.
            </p>
            <div className="mt-6 space-y-4">
              {pipelineSteps.map((step) => (
                <div
                  key={step.step}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-950/50 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 text-sm font-semibold text-emerald-300">
                    {step.step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="reports" className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-300">Downloadable Reports</p>
                <h3 className="text-2xl font-semibold">
                  Share-ready security summaries
                </h3>
              </div>
              <button className="rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950">
                Export PDF
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-500">
                  Vulnerabilities
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">78</p>
                <p className="text-xs text-slate-500">23 resolved this week</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-500">
                  Code Smells
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">142</p>
                <p className="text-xs text-slate-500">
                  Down 12% in sprint 14
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-dashed border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              Report sections include severity charts, OWASP mapping, hotspots,
              and recommended secure coding practices.
            </div>
          </div>
        </section>

        <section
          id="security"
          className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/40 p-8 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              OWASP Top 10
            </p>
            <h3 className="mt-3 text-2xl font-semibold">
              Prioritize the highest-impact risks
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Map findings directly to OWASP categories to align with security
              policies and compliance mandates.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300">
              {owaspCategories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-slate-700 px-3 py-1"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
            <p className="text-sm font-semibold">CI/CD Security</p>
            <p className="mt-2 text-xs text-slate-400">
              Gate deployments with policy-based thresholds and auto-create
              remediation tickets.
            </p>
            <div className="mt-4 space-y-3 text-xs text-slate-300">
              <div className="flex items-center justify-between rounded-xl border border-slate-800 px-3 py-2">
                <span>Quality Gate</span>
                <span className="text-emerald-300">Pass</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-800 px-3 py-2">
                <span>Pipeline Status</span>
                <span className="text-amber-300">Requires Review</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-800 px-3 py-2">
                <span>Latest Scan</span>
                <span className="text-slate-400">3h ago</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
