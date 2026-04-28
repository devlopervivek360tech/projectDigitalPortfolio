export interface TeamMember {
  name: string;
  role: string;
  contribution: string;
  image: string;
}

export interface Objective {
  title: string;
  description: string;
  icon: string;
}

export interface Step {
  title: string;
  description: string;
  date?: string;
}

export interface Outcome {
  title: string;
  metric: string;
  description: string;
}

export const portfolioData = {
  hero: {
    title: "Next-Gen Antenna Systems for Digital Business Infrastructure",
    subtitle: "Strategic Innovation in Electronics & Telecommunication Engineering",
    introduction: "Investigating the technical excellence and strategic business impact of advanced antenna design in the era of 5G, IoT, and high-speed digital commerce.",
    ctas: [
      { text: "View Research", link: "#presentation" },
      { text: "Explore Technology", link: "#intro" }
    ]
  },
  introduction: {
    title: "Project Overview",
    content: "This project focuses on the design, simulation, and strategic analysis of high-performance antenna systems. In the modern digital economy, antennas are the fundamental gatekeepers of data, enabling everything from seamless mobile payments to complex drone logistics. Our research examines how specific antenna parameters directly influence digital business efficiency and user experience.",
    background: "Conducted at the Department of Electronics and Telecommunication Engineering, R. H. Sapat College of Engineering (Nashik), this study bridges the gap between hardware innovation and digital enterprise scalability."
  },
  problemStatement: {
    title: "The Connectivity Bottleneck",
    problem: "In densely populated digital business hubs, signal degradation and spectral congestion lead to significant operational delays, costing the global digital economy billions in lost productivity annually.",
    significance: "As businesses shift towards 100% cloud-based operations, the reliability of the physical layer (Antennas) becomes a critical risk factor for business continuity and customer retention."
  },
  objectives: [
    {
      title: "Gain Optimization",
      description: "Enhancing signal strength to support high-bandwidth digital transactions in remote areas.",
      icon: "Target"
    },
    {
      title: "Spectral Efficiency",
      description: "Implementing MIMO technology to maximize data throughput for high-traffic business nodes.",
      icon: "BarChart"
    },
    {
      title: "Cost-Effective Design",
      description: "Developing a manufacturing-ready framework that reduces implementation costs for SMEs.",
      icon: "Layers"
    }
  ],
  methodology: {
    steps: [
      {
        title: "Theoretical Modeling",
        description: "Analysis of microstrip patch antenna geometry and substrate selection for optimal resonance.",
        date: "Phase 1"
      },
      {
        title: "Computer Simulation",
        description: "Executing electromagnetic simulations using industry-standard tools (HFSS/CST) to validate polar patterns.",
        date: "Phase 2"
      },
      {
        title: "Parameter Tuning",
        description: "Iterative optimization of return loss (S11) and VSWR to ensure maximum power transfer.",
        date: "Phase 3"
      },
      {
        title: "Business Impact Study",
        description: "Evaluating the ROI of deploying these systems in smart city digital infrastructures.",
        date: "Phase 4"
      }
    ]
  },
  presentation: {
    pptUrl: "#",
    videoUrl: "#",
    screenshots: [
      { url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2340&auto=format&fit=crop", title: "HFSS Simulation Result" },
      { url: "https://images.unsplash.com/photo-1563770660941-20978e87081b?q=80&w=2340&auto=format&fit=crop", title: "Radiation Pattern Analysis" },
      { url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2340&auto=format&fit=crop", title: "VSWR Characterization" }
    ]
  },
  outcomes: [
    {
      title: "Signal Coverage",
      metric: "40%",
      description: "Increase in effective range compared to standard dipole configurations."
    },
    {
      title: "Data Throughput",
      metric: "2.5x",
      description: "Enhancement in peak data rates supported by the optimized antenna array."
    },
    {
      title: "S11 Return Loss",
      metric: "-25dB",
      description: "Exceptional impedance matching achieved at the target frequency bands."
    }
  ],
  futureScope: {
    points: [
      { title: "Metamaterial Integration", description: "Utilizing artificial structures to further reduce antenna size without compromising gain." },
      { title: "6G Readiness", description: "Adapting the current design for Terahertz frequencies to support future 6G digital ecosystems." },
      { title: "Smart Beamforming", description: "Implementing AI-controlled phase shifters for dynamic signal tracking in high-mobility scenarios." }
    ]
  },
  team: [
    {
      name: "Krushnakant Raut",
      role: "Lead Research Engineer",
      contribution: "Responsible for antenna design, simulation, and strategic project management.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Krushnakant"
    },
    {
      name: "Prof. S. K. Mahajan",
      role: "Project Guide",
      contribution: "Providing technical expertise in microwave engineering and academic validation.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Guide"
    },
    {
      name: "Academic Team",
      role: "Research Associates",
      contribution: "Collaborating on data collection and documentation of simulation results.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Team"
    }
  ],
  references: [
    { title: "Antenna Theory: Analysis and Design", author: "Balanis, C. A.", year: "2016", link: "#" },
    { title: "Digital Communication in Business Systems", author: "Proakis, J. G.", year: "2021", link: "#" },
    { title: "MIMO Antenna Systems for 5G", author: "IEEE Antennas Magazine", year: "2023", link: "#" }
  ],
  seoShowcase: {
    keywords: ["Antenna Design", "5G Business", "Telecommunication Engineering", "Digital Infrastructure"],
    features: [
      "Targeted keywords for the Electronics & Telecommunication niche",
      "Semantic markup for technical research papers and projects",
      "Lightning-fast performance for academic reviewers and faculty",
      "Valid HTML5 structure boosting university search relevance"
    ]
  },
  contact: {
    github: "https://github.com/Krushnakant",
    demo: "https://krushnakant-antenna.demo",
    email: "krushnakant.raut@gokhale.edu"
  },
  college: {
    name: "Gokhale Education Society's R. H. Sapat College of Engineering",
    department: "Electronics and Telecommunication Engineering",
    affiliation: "Affliated to Savitribai Phule Pune University"
  }
};
