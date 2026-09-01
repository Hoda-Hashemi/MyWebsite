export type Focus = {
  index: string;
  title: string;
  gloss: string;
  description: string;
  icon: "waves" | "globe" | "cpu" | "bot";
};

export const focusAreas: Focus[] = [
  {
    index: "01",
    title: "TRSWE / QGSW Dynamics",
    gloss: "thermal rotating shallow water",
    description:
      "Particle-in-cell modeling of thermal rotating shallow-water flow on the sphere, building on QG vortex-in-cell methods for particle-carried potential vorticity and elliptic inversion.",
    icon: "waves",
  },
  {
    index: "02",
    title: "MITgcm Systems",
    gloss: "ocean general circulation",
    description:
      "Reproducible simulation workflows for atmosphere–ocean dynamics: build systems, verification experiments, and diagnostics.",
    icon: "globe",
  },
  {
    index: "03",
    title: "CUDA / HPC",
    gloss: "GPU computing",
    description:
      "Kernels shaped around memory locality and measured throughput — reductions, stencils, coarsening, occupancy optimization.",
    icon: "cpu",
  },
  {
    index: "04",
    title: "LLM Tooling",
    gloss: "scientific interfaces",
    description:
      "Retrieval-augmented agents that read model documentation, modify code, and launch simulations from natural language.",
    icon: "bot",
  },
];

export type Product = {
  index: string;
  name: string;
  status: "in-development" | "shipped" | "research";
  tagline: string;
  description: string;
  tags: string[];
  href?: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    index: "P-01",
    name: "LLM APA",
    status: "in-development",
    tagline: "Arabic LLMs — bridging graphemes and phonemes with an agentic pipeline.",
    description:
      "Developing large language model methods for Arabic that bridge the gap between graphemes and phonemes, coupled with an agentic system that orchestrates the pipeline. In active development since July 2026 with Zahraa Hashemi.",
    tags: ["LLM", "Arabic NLP", "Agents"],
    featured: true,
  },
  {
    index: "P-03",
    name: "MITgcm Verification Dashboard",
    status: "research",
    tagline: "Published simulation results for spherical shallow-water tests.",
    description:
      "An HTML dashboard from the MITgcm repository with Williamson test cases, CFL audits, conservation checks, and initialization-run diagnostics.",
    tags: ["MITgcm", "Williamson tests", "HTML results"],
    href: "https://hoda-hashemi.github.io/MITgcm/",
  },
  {
    index: "P-04",
    name: "Agentic MITgcm Interface",
    status: "research",
    tagline: "Natural language in, ocean simulations out.",
    description:
      "A solo LLM/RAG project from April-May 2025 that queries MITgcm documentation, edits model code, and executes simulations through conversational commands.",
    tags: ["RAG", "Python", "MITgcm"],
    href: "https://github.com/Hoda-Hashemi",
  },
  {
    index: "P-05",
    name: "PIC-TRSWE Solver",
    status: "research",
    tagline: "Particle-in-cell dynamics on the sphere.",
    description:
      "Thesis work on a selective particle-in-cell formulation for the thermal rotating shallow-water equations over spherical geometry.",
    tags: ["Julia", "Numerical methods", "GFD"],
    href: "https://github.com/Hoda-Hashemi",
  },
  {
    index: "P-06",
    name: "CUDA Needleman–Wunsch",
    status: "shipped",
    tagline: "Sequence alignment at GPU speed.",
    description:
      "Parallel Needleman–Wunsch on CUDA and the Octopus HPC cluster: reduction trees, stencils, thread coarsening, occupancy tuning.",
    tags: ["CUDA", "C++", "HPC"],
    href: "https://github.com/Hoda-Hashemi",
  },
];

export type Article = {
  index: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
  kind: "notes" | "lecture";
};

export const articles: Article[] = [
  {
    index: "A-01",
    title: "Navier–Stokes from First Principles",
    description:
      "Conservation of mass and momentum, stress tensors, and incompressibility — the full derivation, term by term.",
    href: "/notes/NS.html",
    tags: ["Fluid dynamics", "Derivation"],
    kind: "lecture",
  },
  {
    index: "A-02",
    title: "The Shallow-Water Equations",
    description:
      "From Navier–Stokes to shallow water: hydrostatic balance, scaling arguments, and the kinematic boundary condition.",
    href: "/notes/SW.html",
    tags: ["GFD", "Derivation"],
    kind: "lecture",
  },
  {
    index: "A-03",
    title: "Quasi-Geostrophic Shallow Water",
    description:
      "Rossby numbers, geostrophic balance, and potential vorticity — deriving the QGSW model used across my research.",
    href: "/notes/QSW.html",
    tags: ["QGSW", "Derivation"],
    kind: "lecture",
  },
  {
    index: "A-04",
    title: "QGSW on the Sphere",
    description:
      "Spherical coordinates, unit vectors, and the primitive equations — extending QGSW to global geometry.",
    href: "/notes/SphericalQSW.html",
    tags: ["QGSW", "Spherical geometry"],
    kind: "lecture",
  },
  {
    index: "A-05",
    title: "Installing MITgcm",
    description:
      "A practical walkthrough of dependencies, build configuration, and first runs of the MIT General Circulation Model.",
    href: "/notes/InstallingMITGCM.html",
    tags: ["MITgcm", "Guide"],
    kind: "notes",
  },
  {
    index: "A-06",
    title: "Understanding MITgcm",
    description:
      "Model anatomy: packages, verification experiments, and how the source tree maps to the physics.",
    href: "/notes/UnderstandingMITGCM.html",
    tags: ["MITgcm", "Guide"],
    kind: "notes",
  },
  {
    index: "A-07",
    title: "MITgcm Verification Dashboard",
    description:
      "Published HTML results for Williamson shallow-water tests, CFL checks, conservation diagnostics, and initialization runs.",
    href: "https://hoda-hashemi.github.io/MITgcm/",
    tags: ["MITgcm", "Results", "Williamson tests"],
    kind: "notes",
  },
];

export const education = [
  {
    period: "Aug 2023 - Aug 2026",
    degree: "M.Sc. Computational Science",
    school: "American University of Beirut",
    note: "Optimization techniques, discrete models for differential equations, GPU computing, statistical learning, finite elements, and vortex methods.",
  },
  {
    period: "Aug 2019 - May 2023",
    degree: "B.Sc. Theoretical Physics · Minor in Pure Mathematics",
    school: "American University of Beirut",
    note: "Analysis, differential equations, algebra, manifolds, probability, numerical computing.",
  },
  {
    period: "Aug 2021 - Jan 2022",
    degree: "Exchange Program",
    school: "Pitzer College, Claremont CA",
    note: "Statistical physics, French, and R programming.",
  },
];

export const experience = [
  {
    period: "Jul 2026 - Current",
    role: "Arabic LLMs: Graphemes, Phonemes, and Agentic Systems",
    org: "American University of Beirut",
    note: "Developing Arabic LLM methods that bridge graphemes and phonemes, with an agentic system that orchestrates the pipeline.",
  },
  {
    period: "Aug 2025 - Aug 2026",
    role: "Graduate Research Assistant",
    org: "Microflows and Microscale Heat Transfer Laboratory, AUB",
    note: "Analyzing vorticity dynamics, energy transfer, and potential-vorticity conservation in QGSW models with numerical and grid-free methods.",
  },
  {
    period: "Aug 2024 - Aug 2026",
    role: "MITgcm Simulations of Atmosphere–Ocean Dynamics",
    org: "M.Sc. research",
    note: "Using MITgcm to reproduce and analyze atmosphere-ocean dynamics cases, including published Williamson shallow-water verification results.",
  },
  {
    period: "May 2024 - Aug 2026",
    role: "Particle-in-Cell TRSWE on the Sphere",
    org: "M.Sc. thesis work",
    note: "Selective PIC formulation for thermal rotating shallow-water equations on the sphere, extending earlier QG vortex-in-cell work with particle-carried PV and elliptic inversion.",
  },
];

export const projects = [
  {
    period: "Jul 2026 - Current",
    name: "Arabic LLMs: Grapheme-Phoneme Agentic Systems",
    note: "Large language model methods for Arabic grapheme-phoneme bridging with an agentic orchestration pipeline.",
  },
  {
    period: "Apr 2025 - May 2025",
    name: "Agentic System for MITgcm",
    note: "LLM/RAG interface for querying documentation, modifying code, and executing simulations in natural language.",
  },
  {
    period: "Aug 2024 - Aug 2026",
    name: "MITgcm Williamson Verification Dashboard",
    note: "Published HTML results for Williamson shallow-water tests, CFL checks, conservation diagnostics, and initialization runs.",
  },
  {
    period: "Mar 2024 - May 2024",
    name: "Needleman–Wunsch on CUDA",
    note: "Parallel implementation on CUDA + Octopus HPC with reduction trees, stencils, coarsening, occupancy optimization.",
  },
  {
    period: "Aug 2024 - Dec 2024",
    name: "2D Crack Propagation with ABAQUS/XFEM",
    note: "Wellbore-cement crack propagation using XFEM, J-integrals, 2D shell modeling, and Julia scripts.",
  },
  {
    period: "Nov 2023 - Dec 2023",
    name: "Diffusion–Convection PDE on a T-Membrane",
    note: "Finite-element and Galerkin analysis in FreeFem and MATLAB with numerical–analytical comparison.",
  },
  {
    period: "Feb 2023 - May 2023",
    name: "Inference of Nonlinear Dynamical Systems",
    note: "Data assimilation for the Van der Pol oscillator via adjoint-based BFGS and Bayesian optimization.",
  },
];

export const skills = [
  { group: "AI / ML", items: ["LLMs", "RAG", "Agentic systems", "Prompt engineering", "PyTorch", "scikit-learn", "Hugging Face"] },
  { group: "Languages", items: ["Python", "Julia", "Fortran", "C/C++", "MATLAB", "R"] },
  { group: "HPC", items: ["CUDA", "Slurm", "GPU computing", "Profiling"] },
  { group: "Scientific", items: ["NumPy", "SciPy", "pandas", "Matplotlib", "MITgcm", "FreeFem++", "FEM", "Vortex methods", "Data assimilation"] },
  { group: "Tooling", items: ["Git", "LaTeX", "Linux"] },
];
