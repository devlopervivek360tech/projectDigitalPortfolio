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
    title: "Pentagonal Swastika-Shaped Dual-Band Antenna for RF Energy Harvesting",
    subtitle: "Strategic Innovation in Self-Powered IoT & Rectenna Systems",
    introduction: "A cutting-edge research project focused on harvesting ambient Wi-Fi energy (2.4/5.8 GHz) using a compact, high-gain microstrip antenna to power maintenance-free wireless sensor networks.",
    ctas: [
      { text: "Download Report", link: "/Krushna_Rectenna_final.pdf" },
      { text: "Explore Methodology", link: "#methodology" }
    ]
  },
  introduction: {
    title: "Project Overview",
    content: "This research presents the design and simulation of a compact dual-band microstrip antenna (80 × 80 mm²) optimized for RF energy harvesting. By integrating a pentagon-shaped radiating patch with a swastika-shaped slot and an inverted ‘T’ defected ground structure (DGS), the antenna achieves stable operation at the 2.4 GHz and 5.8 GHz ISM bands. This allows for efficient captured Wi-Fi signals widely available in urban environments.",
    background: "Conducted at the Department of Electronics and Telecommunication Engineering, GES’s R. H. Sapat College of Engineering (Nashik), this work contributes to the global need for sustainable, maintenance-free energy solutions for the multi-billion device IoT ecosystem."
  },
  problemStatement: {
    title: "The Energy Challenge in IoT",
    problem: " बिलियंस (Billions) of low-power electronic devices rely on electrochemical batteries, which present critical challenges: limited operational lifetime, environmental pollution, and impractical replacement in large-scale or inaccessible deployments.",
    significance: "Sustainable energy harvesting is no longer an optional enhancement but an essential enabling technology for maintenance-free and autonomous electronic systems in smart infrastructure."
  },
  objectives: [
    {
      title: "Dual-Band Harvesting",
      description: "Targeting the 2.4 GHz and 5.8 GHz ISM bands for simultaneous Wi-Fi energy collection.",
      icon: "Target"
    },
    {
      title: "Gain Enhancement",
      description: "Achieving significant peak gain (up to 15.16 dB) to improve power interception from weak ambient sources.",
      icon: "BarChart"
    },
    {
      title: "Low-Cost Scalability",
      description: "Utilizing a standard 1.6 mm FR-4 substrate for ease of fabrication and practical large-scale deployment.",
      icon: "Layers"
    }
  ],
  methodology: {
    steps: [
      {
        title: "Theoretical Framework",
        description: "Applying Balanis formulae for effective patch radius and dielectric constant characterization.",
        date: "Step 1"
      },
      {
        title: "Geometric Design",
        description: "Developing the 80x80 mm² pentagonal patch and etching the current-perturbing Swastika slot.",
        date: "Step 2"
      },
      {
        title: "Ground Plane Modification",
        description: "Engineering an inverted-T shaped DGS to suppress unwanted resonances and stabilize the dual-band response.",
        date: "Step 3"
      },
      {
        title: "Parametric Simulation",
        description: "Iterative analysis of S-parameters and radiation patterns to achieve peak impedance bandwidths.",
        date: "Step 4"
      }
    ]
  },
  presentation: {
    pptUrl: "/Krushna_Rectenna_final.pdf",
    videoUrl: "#",
    screenshots: [
      { url: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2340&auto=format&fit=crop", title: "Microstrip Patch Fabrication" },
      { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2340&auto=format&fit=crop", title: "Parametric Analysis (S11)" },
      { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2340&auto=format&fit=crop", title: "Radiation Pattern Plot" }
    ]
  },
  achievements: [
     {
       title: "Participation in Project Competition",
       org: "G-ESTRONICA (ESTA)",
       date: "16 April 2K25",
       description: "Awarded Certificate of Appreciation for outstanding participation in the technical project competition at R.H. Sapat College of Engineering."
     }
  ],
  outcomes: [
    {
      title: "Peak Gain (5.8 GHz)",
      metric: "15.16 dB",
      description: "Exceptional gain achievement at the higher band for efficient high-frequency harvesting."
    },
    {
      title: "Impedance Bandwidth",
      metric: "560 MHz",
      description: "Wide bandwidth at 2.4 GHz ensuring robustness against frequency variations."
    },
    {
      title: "Reflection Coeff.",
      metric: "-22.9 dB",
      description: "Deep S11 values confirming excellent impedance matching at both design frequencies."
    }
  ],
  futureScope: {
    points: [
      { title: "Wearable Integration", description: "Adapting the fractal-like geometry for flexible substrates in healthcare IoT." },
      { title: "6G Terahertz Synergy", description: "Scaling the swastika-slot perturbation model for future high-frequency connectivity." },
      { title: "AI-Rectifier Matching", description: "Using machine learning to dynamically optimize impedance matching for variable power levels." }
    ]
  },
  team: [
    {
      name: "Krushnakant R. Raut",
      role: "Lead Author & Researcher",
      contribution: "Antenna design, simulation modeling, and performance optimization.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Krushnakant"
    },
    {
      name: "Dhiraj S. Shelke",
      role: "Lead Researcher",
      contribution: "Data characterization and comparative analysis with existing rectennas.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dhiraj"
    }
  ],
  references: [
    { title: "Antenna Theory: Analysis and Design", author: "Balanis, C. A.", year: "2016", link: "#" },
    { title: "Dual Band Rectenna for EM Energy Harvesting", author: "Prasad, L. et al.", year: "2024", link: "#" },
    { title: "Compact Dual-Band Omnidirectional Rectenna", author: "Li, L. et al.", year: "2024", link: "#" }
  ],
  seoShowcase: {
    keywords: ["Rectenna", "RF Energy Harvesting", "Dual-Band Antenna", "IoT Powering", "ISM Band"],
    features: [
      "Technical meta-tag implementation for 'Rectenna' and 'IEEE' visibility",
      "Semantic HTML5 hierarchy optimized for academic search engines",
      "Lightning-fast load times for faculty and technical reviewer scrutiny",
      "Mobile-responsive structure for on-the-go academic presentation"
    ]
  },
  contact: {
    github: "https://github.com/KrushnakantRaut",
    demo: "https://rectenna-harvesting.demo",
    email: "rautkrushnakant002@gmail.com"
  },
  college: {
    name: "Gokhale Education Society's R. H. Sapat College of Engineering",
    department: "Electronics and Telecommunication Engineering",
    affiliation: "Affliated to Savitribai Phule Pune University"
  }
};
