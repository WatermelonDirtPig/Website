// Personal content for Zack Ning. Edit site-content.js, then run: quarto render
// Descriptions are grounded in the three local project repositories.
window.SITE_CONTENT = {
  name: "Zack Ning",
  role: "AI SYSTEMS / CYBERSECURITY / RF SENSING",
  intro: "I’m Zack Ning. I explore intelligent systems, security telemetry, and the signals hiding in complex environments.",
  aboutLead: "How do we know a system is working—and what evidence would change our minds?",
  bio: "My research spans combinatorial interaction testing, agentic AI orchestration, and passive RF sensing. Across these projects, I’m interested in turning complex behavior into something we can inspect, test, and understand.",
  interests: ["Agentic AI", "Combinatorial testing", "Security telemetry", "Passive radar", "Micro-Doppler", "Reproducible experiments"],
  contactMessage: "Working on AI agents, security research, or signal processing? Let’s compare notes.",
  email: "", // Add your public contact email, or leave blank.
  links: [], // Example: { label: "GitHub", url: "https://github.com/YOUR_USERNAME" }
  projects: [
    {
      title: "CIT Research", category: "CYBERSECURITY / MACHINE LEARNING", year: "RESEARCH", art: "network", demo: false,
      summary: "Better interaction coverage. Better questions for security telemetry.",
      description: "Can combinatorial interaction testing help select more informative security telemetry under a fixed budget? This project explores interaction coverage, constrained scenario modeling, and machine learning for relationships between security events. The work includes an Enterprise ATT&CK catalog, conditional dependency analysis, a typed event-graph prototype, and a review of recorded telemetry sources. Current prototypes include synthetic evaluations; improved performance on real telemetry remains a research question.",
      tags: ["Combinatorial interaction testing", "ATT&CK", "Event graphs", "Telemetry"], url: "", source: ""
    },
    {
      title: "Agentic AI Harness", category: "AI SYSTEMS / ORCHESTRATION", year: "RESEARCH", art: "grid", demo: false,
      summary: "Scoped work, traceable evidence, independently checked outcomes.",
      description: "An experimental runtime for coordinating AI workers around a shared goal. The system decomposes tasks, schedules dependency-ready work, transfers selected accepted context, and records evidence and artifacts. Host controls enforce execution boundaries, semantic review evaluates transitions, and a separate outcome checker assesses the result. The research asks how decomposition, context selection, review, and verification affect reliability and cost. Existing demonstrations do not establish that more agents or review gates always improve results.",
      tags: ["Multi-agent systems", "Task decomposition", "Provenance", "Independent verification"], url: "", source: ""
    },
    {
      title: "SOCOM Ignite", category: "RF SENSING / SIGNAL PROCESSING", year: "RESEARCH", art: "signal", demo: false,
      summary: "Exploring the micro-Doppler signatures of drones and birds.",
      description: "Passive RF sensing research connecting target motion to observable signals. The project includes synthetic complex-I/Q datasets, an interactive 3D kinematics lab, and MATLAB passive-radar experiments. Rotor and wing motion are projected through bistatic geometry to study micro-Doppler, clutter cancellation, and detection thresholds. Simulated signals and diagnostic visualizations support reproducible experiments; field detection range and drone-versus-bird classification performance have not been established by these simulations.",
      tags: ["Passive radar", "Micro-Doppler", "Synthetic I/Q", "3D kinematics"], url: "", source: ""
    }
  ],
  // Positions are percentages. Edges are pairs of node IDs.
  nodes: [
    { id: "research", label: "My research", category: "THREE CONNECTED DIRECTIONS", x: 48, y: 48, description: "Combinatorial testing, AI orchestration, and RF sensing meet around a shared question: what can we infer from evidence, and how can we test it?" },
    { id: "cit", label: "CIT", category: "COVERAGE / SECURITY", x: 23, y: 25, description: "Selecting informative combinations of behaviors and telemetry. The open question is whether better modeled interaction coverage translates into better generalization." },
    { id: "harness", label: "Agentic harness", category: "COORDINATION / VERIFICATION", x: 73, y: 27, description: "Coordinating AI workers while keeping assignments, accepted claims, tool evidence, and outcome checks distinct and inspectable." },
    { id: "rf", label: "SOCOM Ignite", category: "MOTION / SIGNALS", x: 22, y: 70, description: "Studying how drone rotors and bird wings produce micro-Doppler structure in simulated passive RF observations." },
    { id: "ml", label: "Machine learning", category: "PATTERNS / GENERALIZATION", x: 72, y: 71, description: "A connecting research interest: learning from observations while separating training evidence, held-out evaluation, and claims about real environments." },
    { id: "evidence", label: "Evidence", category: "REPRODUCIBILITY / VALIDATION", x: 48, y: 88, description: "The common thread: preserve provenance, make experiments reproducible, and distinguish a promising demonstration from a validated result." },
    { id: "systems", label: "Systems", category: "PARTS / INTERACTIONS", x: 48, y: 10, description: "The relationships matter: interactions between security behaviors, dependencies among AI workers, and the geometry connecting motion to signals." }
  ],
  edges: [["research", "cit"], ["research", "harness"], ["research", "rf"], ["research", "ml"], ["research", "evidence"], ["research", "systems"], ["cit", "ml"], ["cit", "systems"], ["harness", "systems"], ["harness", "evidence"], ["rf", "evidence"], ["rf", "ml"]]
};
