export type SemesterStatus = "completed" | "in-progress" | "upcoming";

export interface CourseItem {
  code: string;
  title: string;
  credits: number;
  hasLab?: boolean;
}

export interface SemesterEntry {
  number: number; // 1 to 8
  year: 1 | 2 | 3 | 4;
  label: string; // e.g. "Semester 01"
  term: string; // e.g. "Spring 2025"
  title: string;
  status: SemesterStatus;
  credits: number;
  labHours: number;
  gpa?: string;
  summary: string;
  reflection: string;
  courses: CourseItem[];
  labHighlights: string[];
  equipmentUnlocked: string[];
}

export type EquipmentDomain =
  | "Molecular Biology"
  | "Microbiology"
  | "Biochemistry & Analytical"
  | "Cell & Tissue Culture";

export type SimulatorKind =
  | "pcr"
  | "centrifuge"
  | "gel"
  | "pipette"
  | "spectro"
  | "laminar"
  | "autoclave"
  | "microscope";

export interface LabEquipment {
  id: string;
  name: string;
  shortName: string;
  model: string;
  domain: EquipmentDomain;
  semesterLearned: number;
  proficiency: "Independent" | "Proficient" | "Familiar";
  accent: "emerald" | "cyan" | "violet" | "amber";
  simulator: SimulatorKind;
  purpose: string;
  whatILearned: string[];
  sopSteps: string[];
  safetyAndCalibration: string[];
  specs: { label: string; value: string }[];
}

export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  semester: number;
  date: string;
  category: "Molecular Biology" | "Microbiology" | "Biochemistry" | "Genetics";
  status: "Verified" | "In Analysis";
  objective: string;
  sample: string;
  reagents: string[];
  equipmentUsed: string[];
  protocolSteps: string[];
  observedResult: string;
  keyTakeaway: string;
  metrics: { label: string; value: string }[];
  accent: "emerald" | "cyan" | "violet" | "amber";
}

/**
 * ============================================================================
 * DIU GEB — 4-YEAR UNDERGRAD & WET-LAB CHRONICLE CONFIG
 *
 * HOW TO UPDATE AT THE END OF EVERY SEMESTER:
 * 1. Update `profile.currentSemester` & `profile.lastUpdated`.
 * 2. In `semesters`, change the finished semester's `status` to "completed",
 *    fill in your real `gpa`, `labHours`, `reflection`, and `courses`.
 * 3. Add newly mastered instruments to `equipment` and new experiments to `experiments`.
 * Everything (progress bars, credit totals, lab hours, equipment count, and /resume CV)
 * updates automatically!
 * ============================================================================
 */
export const gebJourney = {
  profile: {
    name: "GEB Chronicle",
    initials: "GEB",
    handle: "@geb.chronicle",
    studentId: "GEB-241-XXX-XXX",
    batch: "DIU GEB Undergraduate",
    department: "Department of Genetic Engineering & Biotechnology",
    faculty: "Faculty of Health & Life Sciences",
    university: "Daffodil International University (DIU)",
    campus: "Daffodil Smart City, Birulia, Savar, Dhaka",
    program: "B.Sc. (Hons.) in Genetic Engineering & Biotechnology",
    totalProgramCredits: 145,
    currentSemester: 3,
    lastUpdated: "End of Semester 02 · Updated Each Semester",
    headline: "Decoding life at the bench — one semester, one base pair at a time.",
    subheadline:
      "My living 4-year undergraduate wet-lab logbook at Daffodil International University (GEB). Documenting every protocol, lab instrument mastered, molecular assay, and milestone from Semester 1 to Thesis.",
    email: "student.geb@diu.edu.bd",
    researchInterests: [
      "Recombinant DNA Technology",
      "Microbial Genomics & CRISPR",
      "Plant Tissue Culture",
      "Bioinformatics & Sequence Analysis",
    ],
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com", handle: "linkedin.com/in/your-profile" },
      { label: "ResearchGate", href: "https://researchgate.net", handle: "researchgate.net/profile" },
      { label: "GitHub", href: "https://github.com", handle: "github.com/your-handle" },
      { label: "Email", href: "mailto:student.geb@diu.edu.bd", handle: "student.geb@diu.edu.bd" },
    ],
  },

  semesters: [
    {
      number: 1,
      year: 1,
      label: "Semester 01",
      term: "Year 1 · Foundation",
      title: "Entering the Wet Lab & Cellular Foundations",
      status: "completed",
      credits: 18,
      labHours: 42,
      gpa: "3.82",
      summary:
        "Built foundational fluency in biosafety, aseptic habits, light microscopy, solution molarity, and basic cellular architecture inside the DIU GEB teaching labs.",
      reflection:
        "My biggest takeaway from Semester 1 was that great biotechnology starts with discipline — properly zeroing an analytical balance, calibrating a microscope condenser, and keeping bench notes clean before touching a single reagent.",
      courses: [
        { code: "GEB 111", title: "Fundamentals of Genetic Engineering & Biotechnology", credits: 3 },
        { code: "GEB 112", title: "Basic Biology & Cell Biology I", credits: 3, hasLab: true },
        { code: "GEB 113", title: "Chemistry for Biologists", credits: 3, hasLab: true },
        { code: "GEB 114", title: "Basic Microbiology", credits: 3, hasLab: true },
        { code: "MAT 101", title: "Biostatistics & Mathematics", credits: 3 },
        { code: "ENG 101", title: "Scientific Communication", credits: 3 },
      ],
      labHighlights: [
        "Mastered compound microscope oil-immersion focusing (100×) and Gram staining.",
        "Prepared molar and percentage buffer solutions (PBS, Tris) and pH-adjusted media.",
        "Practiced aseptic transfer, autoclave sterilization cycles, and streak-plate isolation.",
      ],
      equipmentUnlocked: ["Compound Microscope", "Autoclave", "Precision Micropipettes"],
    },
    {
      number: 2,
      year: 1,
      label: "Semester 02",
      term: "Year 1 · Molecular Shift",
      title: "Biochemistry, Spectrophotometry & First DNA Isolation",
      status: "completed",
      credits: 19,
      labHours: 56,
      gpa: "3.88",
      summary:
        "Transitioned from organismal observation to quantitative molecular assays — running Bradford protein curves, UV-Vis spectrophotometry, and my first plant genomic DNA extraction.",
      reflection:
        "Seeing translucent white genomic DNA precipitate in chilled ethanol for the first time made every lecture click. Spectrophotometry taught me how to verify purity quantitatively instead of guessing.",
      courses: [
        { code: "GEB 121", title: "Basic Biochemistry & Biomolecules", credits: 3, hasLab: true },
        { code: "GEB 122", title: "Cell Biology II & Membrane Dynamics", credits: 3, hasLab: true },
        { code: "GEB 123", title: "General Genetics & Mendelian Analysis", credits: 3, hasLab: true },
        { code: "GEB 124", title: "Microbial Physiology & Culturing", credits: 3, hasLab: true },
        { code: "CSE 112", title: "Computing & Data Basics for Biologists", credits: 4, hasLab: true },
        { code: "GEB 125", title: "Lab Biosafety & Good Laboratory Practice", credits: 3 },
      ],
      labHighlights: [
        "Extracted plant genomic DNA using the CTAB protocol and verified A260/A280 purity.",
        "Constructed a linear BSA standard curve (R² = 0.996) using UV-Vis Spectrophotometer.",
        "Operated Laminar Air Flow cabinet for sterile agar pouring and microbial sub-culturing.",
      ],
      equipmentUnlocked: [
        "UV-Vis Spectrophotometer",
        "Refrigerated Microcentrifuge",
        "Laminar Air Flow Cabinet",
      ],
    },
    {
      number: 3,
      year: 2,
      label: "Semester 03",
      term: "Year 2 · Active Now",
      title: "Molecular Biology, PCR & Gel Electrophoresis",
      status: "in-progress",
      credits: 18,
      labHours: 38,
      gpa: "In Progress",
      summary:
        "Diving deep into central dogma mechanics — programming PCR thermal cyclers, pouring agarose gels, sizing amplicons under UV transillumination, and studying enzyme kinetics.",
      reflection:
        "Currently logging every PCR optimization run (annealing temperature gradients & MgCl₂ titration) to build troubleshooting intuition before recombinant cloning next year.",
      courses: [
        { code: "GEB 211", title: "Molecular Biology I", credits: 3, hasLab: true },
        { code: "GEB 212", title: "Enzymology & Metabolism", credits: 3, hasLab: true },
        { code: "GEB 213", title: "Microbial Genetics", credits: 3, hasLab: true },
        { code: "GEB 214", title: "Analytical & Separation Techniques", credits: 3, hasLab: true },
        { code: "GEB 215", title: "Plant Physiology", credits: 3 },
        { code: "GEB 216", title: "Molecular Biology Practical I", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Amplified 16S rRNA gene fragments using gradient PCR thermal cycling.",
        "Visualized sharp ~1.5 kb bands on 1% agarose gel alongside 1 kb DNA ladder.",
        "Practiced balanced rotor loading and cold centrifugation during nucleic acid precipitation.",
      ],
      equipmentUnlocked: ["PCR Thermal Cycler", "Agarose Gel Electrophoresis System"],
    },
    {
      number: 4,
      year: 2,
      label: "Semester 04",
      term: "Year 2 · Planned",
      title: "Immunology, Virology & Cytogenetics",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Upcoming semester focusing on host-pathogen interactions, ELISA immunoassay workflows, karyotyping, and advanced molecular regulation.",
      reflection:
        "Template ready — will log ELISA optical density assays, antibody specificity labs, and semester notes here after Semester 4 finals.",
      courses: [
        { code: "GEB 221", title: "Molecular Biology II", credits: 3, hasLab: true },
        { code: "GEB 222", title: "Immunology", credits: 3, hasLab: true },
        { code: "GEB 223", title: "General Virology", credits: 3 },
        { code: "GEB 224", title: "Animal Physiology & Cytogenetics", credits: 3, hasLab: true },
        { code: "GEB 225", title: "Biochemical Methods & Assays", credits: 3, hasLab: true },
        { code: "GEB 226", title: "Experimental Design & Bioethics", credits: 3 },
      ],
      labHighlights: [
        "Planned: ELISA microplate reader assays & antigen-antibody titration.",
        "Planned: Mitotic chromosome squash & karyotype microscopy.",
      ],
      equipmentUnlocked: ["Microplate Reader (ELISA)", "CO₂ Incubator"],
    },
    {
      number: 5,
      year: 3,
      label: "Semester 05",
      term: "Year 3 · Planned",
      title: "Recombinant Gene Technology & Tissue Culture",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Core genetic engineering milestone: restriction digestion, plasmid ligation, bacterial transformation, blue-white screening, and in-vitro plant tissue culture.",
      reflection:
        "Template ready — will document cloning efficiencies, transformation plates, and callus induction media experiments.",
      courses: [
        { code: "GEB 311", title: "Recombinant Gene Technology", credits: 3, hasLab: true },
        { code: "GEB 312", title: "Plant Tissue Culture & Micropropagation", credits: 3, hasLab: true },
        { code: "GEB 313", title: "Genomics & Proteomics", credits: 3 },
        { code: "GEB 314", title: "Industrial & Fermentation Biotechnology", credits: 3, hasLab: true },
        { code: "GEB 315", title: "Biosafety & GMO Regulations", credits: 3 },
        { code: "GEB 316", title: "Genetic Engineering Practical", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Planned: Plasmid miniprep, EcoRI/HindIII restriction digest & ligation.",
        "Planned: MS media preparation and sterile explant callus culture.",
      ],
      equipmentUnlocked: ["Shaking Incubator", "Gel Documentation System"],
    },
    {
      number: 6,
      year: 3,
      label: "Semester 06",
      term: "Year 3 · Planned",
      title: "Bioinformatics, Structural Biology & Pharma Biotech",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Bridging wet-lab experimentation with dry-lab pipelines: BLAST, multiple sequence alignment, phylogenetic trees, protein homology modeling, and biopharmaceutical downstream processing.",
      reflection:
        "Template ready — will publish Python/R bioinformatics notebooks, phylogenetic visualizations, and docking case studies.",
      courses: [
        { code: "GEB 321", title: "Bioinformatics & Computational Biology", credits: 3, hasLab: true },
        { code: "GEB 322", title: "Pharmaceutical Biotechnology", credits: 3 },
        { code: "GEB 323", title: "Advances in Recombinant Gene Technology", credits: 3, hasLab: true },
        { code: "GEB 324", title: "Animal Cell Culture & Tissue Engineering", credits: 3, hasLab: true },
        { code: "GEB 325", title: "Environmental Biotechnology", credits: 3 },
        { code: "GEB 326", title: "Bioinformatics Computing Lab", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Planned: NCBI/BLAST sequence annotation & MEGA phylogenetic reconstruction.",
        "Planned: SDS-PAGE protein profiling & molecular docking.",
      ],
      equipmentUnlocked: ["SDS-PAGE Vertical Rig", "Bioreactor / Fermenter"],
    },
    {
      number: 7,
      year: 4,
      label: "Semester 07",
      term: "Year 4 · Planned",
      title: "Specialized Genomics, Stem Cells & Thesis Initiation",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Selecting and launching my undergraduate research thesis under DIU GEB faculty supervision alongside specialized seminars in CRISPR, diagnostics, and forensic biology.",
      reflection:
        "Template ready — will archive my thesis proposal, literature matrix, and pilot wet-lab dataset.",
      courses: [
        { code: "GEB 411", title: "Stem Cells & Regenerative Medicine", credits: 3 },
        { code: "GEB 412", title: "Molecular Diagnostics & Forensic Biology", credits: 3, hasLab: true },
        { code: "GEB 413", title: "Research Methodology & Seminar", credits: 3 },
        { code: "GEB 414", title: "Agricultural & Marine Biotechnology", credits: 3 },
        { code: "GEB 498", title: "Undergraduate Research Thesis — Phase I", credits: 6, hasLab: true },
      ],
      labHighlights: [
        "Planned: Thesis wet-lab pilot optimization & primer design validation.",
        "Planned: qPCR / RT-PCR gene expression workflow training.",
      ],
      equipmentUnlocked: ["Real-Time qPCR System", "NanoDrop Microvolume Spec"],
    },
    {
      number: 8,
      year: 4,
      label: "Semester 08",
      term: "Year 4 · Capstone",
      title: "Thesis Defense & Industrial Research Attachment",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Completing final data validation, manuscript drafting, undergraduate thesis defense, and industrial/research institute training (pharma, diagnostics, or national biotech institutes).",
      reflection:
        "Template ready — will publish final thesis abstract, defense slides, and full 4-year DIU GEB retrospective.",
      courses: [
        { code: "GEB 499", title: "Undergraduate Research Thesis — Defense", credits: 6, hasLab: true },
        { code: "GEB 490", title: "Industrial Training / Research Attachment", credits: 6, hasLab: true },
        { code: "GEB 421", title: "Biotechnology Entrepreneurship & IPR", credits: 3 },
        { code: "GEB 422", title: "Comprehensive Viva & Seminar", credits: 3 },
      ],
      labHighlights: [
        "Planned: Full thesis dataset reproducibility audit & defense.",
        "Planned: Industrial QC / Molecular Diagnostics internship log.",
      ],
      equipmentUnlocked: ["HPLC / Analytical Chromatography", "Automated DNA Sequencer"],
    },
  ] as SemesterEntry[],

  equipment: [
    {
      id: "pcr-thermocycler",
      name: "PCR Thermal Cycler",
      shortName: "Thermal Cycler",
      model: "96-Well Gradient Peltier Block",
      domain: "Molecular Biology",
      semesterLearned: 3,
      proficiency: "Proficient",
      accent: "emerald",
      simulator: "pcr",
      purpose:
        "Exponentially amplifies target DNA segments via programmed cycles of denaturation, primer annealing, and Taq polymerase extension.",
      whatILearned: [
        "How annealing temperature (Ta) typically sits 3–5°C below the lower primer Tm to prevent non-specific binding.",
        "Why setting a heated lid (~105°C) prevents condensation inside 0.2 mL PCR tubes during 30–35 cycles.",
        "Always prepare a Master Mix on ice and include a No-Template Control (NTC) to catch aerosol contamination.",
      ],
      sopSteps: [
        "Thaw template DNA, primers, dNTPs, and buffer on ice; keep Taq polymerase cold until final addition.",
        "Prepare Master Mix (+10% excess volume) and aliquot evenly into 0.2 mL thin-walled PCR tubes.",
        "Spin tubes briefly to eliminate air bubbles and place symmetrically in the thermal block.",
        "Program Initial Denaturation (95°C), 30–35 cycles (95°C → Ta → 72°C), Final Extension (72°C), and 4°C hold.",
      ],
      safetyAndCalibration: [
        "Never touch the thermal block immediately after a run (burn hazard up to 95°C).",
        "Use barrier/filter tips for PCR setup to eliminate amplicon carryover contamination.",
      ],
      specs: [
        { label: "Temp Range", value: "4°C – 99°C" },
        { label: "Ramp Rate", value: "4.0 °C/s" },
        { label: "Block Format", value: "96 × 0.2 mL" },
      ],
    },
    {
      id: "microcentrifuge",
      name: "Refrigerated Microcentrifuge",
      shortName: "Microcentrifuge",
      model: "High-Speed 24-Place Rotor (4°C)",
      domain: "Molecular Biology",
      semesterLearned: 2,
      proficiency: "Independent",
      accent: "cyan",
      simulator: "centrifuge",
      purpose:
        "Separates nucleic acids, cellular debris, and precipitated pellets using high centrifugal force (RCF) under temperature control.",
      whatILearned: [
        "Always convert RPM to RCF (×g) because different rotor radii produce very different g-forces at the same RPM.",
        "Orient tube hinges outward so you always know exactly where an invisible DNA pellet sits after ethanol precipitation.",
        "Pre-cool to 4°C at least 15 minutes before nucleic acid or protein spins to prevent thermal degradation.",
      ],
      sopSteps: [
        "Verify tube volumes are identical and load tubes symmetrically directly opposite each other across the rotor.",
        "Secure the aerosol-tight rotor lid firmly before closing the outer safety latch.",
        "Set target RCF (×g), duration, and temperature (4°C for DNA/RNA/proteins).",
        "Wait for the rotor to reach 0 RPM completely before opening and gently decant supernatant away from the hinge.",
      ],
      safetyAndCalibration: [
        "An unbalanced rotor causes violent vibration — stop immediately if abnormal humming occurs.",
        "Clean condensation or spills inside the chamber after use to prevent rotor corrosion.",
      ],
      specs: [
        { label: "Max Speed", value: "15,000 RPM" },
        { label: "Max RCF", value: "21,300 ×g" },
        { label: "Temp Control", value: "-10°C – 40°C" },
      ],
    },
    {
      id: "gel-electrophoresis",
      name: "Agarose Gel Electrophoresis & UV Transilluminator",
      shortName: "Gel System",
      model: "Horizontal Submarine Rig + 302 nm UV",
      domain: "Molecular Biology",
      semesterLearned: 3,
      proficiency: "Proficient",
      accent: "violet",
      simulator: "gel",
      purpose:
        "Separates negatively charged DNA fragments by molecular weight (base pairs) through an agarose matrix under an electric field.",
      whatILearned: [
        "Remember 'Run to Red': DNA carries a negative phosphate backbone and migrates from the black cathode (−) toward the red anode (+).",
        "Higher agarose % (1.5%–2.0%) resolves smaller amplicons (100–500 bp); 0.8%–1.0% works cleanly for 1–10 kb fragments.",
        "Check for crisp bubble streams along both platinum electrodes immediately after pressing start to confirm current flow.",
      ],
      sopSteps: [
        "Dissolve agarose in 1× TAE/TBE buffer by microwaving until crystal clear; cool to ~55°C and add safe nucleic acid dye.",
        "Pour into taped casting tray with comb inserted, let polymerize 25–30 minutes, and submerge in running buffer.",
        "Load DNA ladder in Lane 1 and samples mixed with 6× loading dye carefully without puncturing well bottoms.",
        "Run at 80–100V for 40–50 minutes until tracking dye travels ~75% down the gel, then image under UV/blue light.",
      ],
      safetyAndCalibration: [
        "Always wear UV-blocking face shield and nitrile gloves when operating the UV transilluminator.",
        "Switch off the power supply before removing the safety lid to prevent electric shock.",
      ],
      specs: [
        { label: "Voltage", value: "60 – 120 V" },
        { label: "Buffer", value: "1× TAE / TBE" },
        { label: "Detection", value: "302 nm UV / Blue" },
      ],
    },
    {
      id: "micropipettes",
      name: "Precision Variable Micropipettes",
      shortName: "Micropipettes",
      model: "P10 · P20 · P200 · P1000 Set",
      domain: "Molecular Biology",
      semesterLearned: 1,
      proficiency: "Independent",
      accent: "emerald",
      simulator: "pipette",
      purpose:
        "Delivers accurate microliter (µL) liquid volumes critical for enzymes, primers, buffers, and quantitative assays.",
      whatILearned: [
        "First stop is for aspirating the exact set volume; second stop is strictly for blowing out residual liquid during dispensing.",
        "Never dial a pipette above its max or below its minimum range — it damages the internal spring calibration.",
        "Pre-wetting tips once before aspirating volatile solvents or viscous buffers dramatically improves reproducibility.",
      ],
      sopSteps: [
        "Select the smallest pipette whose rated range covers the target volume (e.g. use P200 instead of P1000 for 100 µL).",
        "Attach a fresh sterile tip firmly, depress plunger to the FIRST stop vertically, and immerse tip 2–3 mm below meniscus.",
        "Release plunger slowly and smoothly to aspirate without drawing air bubbles into the barrel.",
        "Touch tip to destination tube wall at a 30–45° angle, press through FIRST to SECOND stop, and eject tip cleanly.",
      ],
      safetyAndCalibration: [
        "Never lay a pipette flat or invert it while liquid is inside the tip (contaminates the shaft piston).",
        "Store upright on a carousel stand and perform periodic gravimetric water checks.",
      ],
      specs: [
        { label: "Range", value: "0.5 µL – 1000 µL" },
        { label: "Accuracy", value: "±0.8% – ±2.0%" },
        { label: "Technique", value: "Forward & Reverse" },
      ],
    },
    {
      id: "uv-vis-spec",
      name: "UV-Vis Spectrophotometer",
      shortName: "UV-Vis Spec",
      model: "Dual-Beam 190–1100 nm Cuvette System",
      domain: "Biochemistry & Analytical",
      semesterLearned: 2,
      proficiency: "Proficient",
      accent: "cyan",
      simulator: "spectro",
      purpose:
        "Measures light absorbance across UV and visible wavelengths to quantify DNA/RNA purity (A260/A280), protein concentration (595 nm), and bacterial growth (OD600).",
      whatILearned: [
        "Pure dsDNA reads an A260/A280 ratio around ~1.80; lower values indicate protein/phenol carryover, higher values suggest RNA.",
        "Quartz cuvettes are required for UV wavelengths (260/280 nm) because standard plastic absorbs UV light.",
        "Always wipe only the frosted sides when handling cuvettes and blank with the exact elution buffer before measuring samples.",
      ],
      sopSteps: [
        "Allow the deuterium/tungsten lamp to warm up for 10–15 minutes and select target wavelength (260 nm, 595 nm, or 600 nm).",
        "Fill a clean cuvette with buffer blank, align the clear optical faces with the light path, and press Auto-Zero / Blank.",
        "Measure standards or samples in triplicate, rinsing cuvette carefully between measurements.",
        "Apply Beer-Lambert law ($A = \\varepsilon c l$) or standard curve regression to compute final concentration.",
      ],
      safetyAndCalibration: [
        "Never wipe optical cuvette windows with rough paper towels — use lens tissue only.",
        "Keep absorbance readings between 0.1 and 1.0 AU by diluting concentrated samples for linearity.",
      ],
      specs: [
        { label: "Wavelength", value: "190 – 1100 nm" },
        { label: "DNA Purity", value: "A260 / A280 ≈ 1.8" },
        { label: "Cell Growth", value: "OD₆₀₀ Assay" },
      ],
    },
    {
      id: "laminar-airflow",
      name: "Laminar Air Flow / Biosafety Cabinet",
      shortName: "Laminar Flow",
      model: "HEPA H14 Vertical Sterile Hood",
      domain: "Microbiology",
      semesterLearned: 2,
      proficiency: "Proficient",
      accent: "amber",
      simulator: "laminar",
      purpose:
        "Maintains a particle-free sterile workspace using HEPA-filtered unidirectional airflow for aseptic culturing and tissue culture.",
      whatILearned: [
        "Run the UV germicidal lamp for 15–20 minutes BEFORE working, turn UV OFF, then switch on fluorescent light + blower.",
        "Never block the front or rear air intake grilles with flasks or racks — turbulence breaks the sterile air curtain.",
        "Spray every bottle, pipette rack, and gloved hand with 70% ethanol before bringing it inside the hood.",
      ],
      sopSteps: [
        "Turn on UV lamp with sash fully closed for 15–20 minutes to surface-decontaminate the work deck.",
        "Switch off UV, raise sash to operating mark, turn on HEPA blower, and wipe stainless deck with 70% ethanol.",
        "Arrange sterile items from clean-to-dirty zones without crossing hands over open agar plates or flasks.",
        "Clear waste after completion, wipe deck again with 70% ethanol, and run post-work UV cycle.",
      ],
      safetyAndCalibration: [
        "NEVER expose skin or eyes to active UV-C light inside the hood.",
        "Avoid open Bunsen flames inside modern recirculating Biosafety Cabinets (damages HEPA filter & disrupts laminar flow).",
      ],
      specs: [
        { label: "Filtration", value: "HEPA 99.995%" },
        { label: "Air Velocity", value: "0.45 m/s" },
        { label: "Sterilization", value: "254 nm UV-C" },
      ],
    },
    {
      id: "autoclave",
      name: "Steam Sterilizer (Autoclave)",
      shortName: "Autoclave",
      model: "Vertical Pressurized Chamber · 121°C",
      domain: "Microbiology",
      semesterLearned: 1,
      proficiency: "Independent",
      accent: "amber",
      simulator: "autoclave",
      purpose:
        "Eliminates all vegetative microbes and heat-resistant endospores from culture media, glassware, and biohazard waste using pressurized saturated steam.",
      whatILearned: [
        "Standard sterilization cycle is 121°C at 15 psi (103 kPa) for 15–20 minutes — longer for large >1 L liquid flasks.",
        "Always loosen bottle caps by half a turn and apply autoclave indicator tape (stripes turn dark brown/black when sterilized).",
        "Never open the lid until chamber pressure drops completely to 0 psi to prevent explosive superheated liquid boil-over.",
      ],
      sopSteps: [
        "Check distilled water level above the heating coil before loading baskets.",
        "Loosen reagent bottle caps, seal flasks with cotton plugs + foil, and place autoclave tape across each item.",
        "Seal lid evenly, close exhaust valve once steady steam displaces trapped air, and hold 121°C / 15 psi for 15–20 min.",
        "Switch off heater, let pressure return naturally to 0 psi (slow exhaust for liquids), and remove using heat-resistant gloves.",
      ],
      safetyAndCalibration: [
        "Never autoclave sealed airtight containers, flammable solvents, or bleach solutions.",
        "Stand back when cracking the lid to let residual hot steam vent away from your face.",
      ],
      specs: [
        { label: "Standard Temp", value: "121°C" },
        { label: "Pressure", value: "15 psi (103 kPa)" },
        { label: "Hold Time", value: "15 – 20 min" },
      ],
    },
    {
      id: "compound-microscope",
      name: "Binocular Compound Light Microscope",
      shortName: "Microscope",
      model: "LED Köhler Illumination · 40× to 1000×",
      domain: "Cell & Tissue Culture",
      semesterLearned: 1,
      proficiency: "Independent",
      accent: "violet",
      simulator: "microscope",
      purpose:
        "Visualizes stained bacterial morphology, eukaryotic cell structures, mitotic stages, and fungal spores up to 1000× total magnification.",
      whatILearned: [
        "Always begin focusing at 4× scanning objective with coarse focus, then step up (10× → 40× → 100×) using ONLY fine focus.",
        "Immersion oil has nearly the same refractive index as glass (~1.515), stopping light rays from scattering at 100× objective.",
        "Adjusting the iris diaphragm improves contrast on translucent unstained cells far better than cranking lamp brightness.",
      ],
      sopSteps: [
        "Clean lenses with lens paper, place slide securely on mechanical stage, and select 4× objective first.",
        "Bring specimen into sharp focus with coarse knob, center target, and rotate smoothly to 10× and 40×.",
        "For bacteria (100×), rotate halfway, add one tiny drop of immersion oil onto the slide, and snap 100× objective into place.",
        "After observation, wipe immersion oil off the 100× lens immediately with lens paper and return to 4× before shutting down.",
      ],
      safetyAndCalibration: [
        "Never use the coarse focus knob on 40× or 100× objectives — it can shatter the coverslip and scratch the lens.",
        "Never get immersion oil onto the dry 40× objective lens.",
      ],
      specs: [
        { label: "Total Mag", value: "40× – 1000×" },
        { label: "Eyepiece", value: "10× Widefield" },
        { label: "Oil Index", value: "n = 1.515" },
      ],
    },
  ] as LabEquipment[],

  experiments: [
    {
      id: "exp-ctab-dna",
      code: "LAB-02.04",
      title: "Genomic DNA Extraction from Plant Tissue (CTAB Protocol)",
      semester: 2,
      date: "Semester 02 · Molecular & Biochem Lab",
      category: "Molecular Biology",
      status: "Verified",
      objective:
        "Isolate high-molecular-weight genomic DNA from young plant leaf tissue free of polysaccharides and phenolic inhibitors.",
      sample: "Fresh young leaf tissue (~150 mg)",
      reagents: [
        "2% CTAB Extraction Buffer",
        "β-Mercaptoethanol",
        "Chloroform : Isoamyl Alcohol (24:1)",
        "Ice-cold Isopropanol",
        "70% Ethanol",
        "TE Buffer + RNase A",
      ],
      equipmentUsed: [
        "Refrigerated Microcentrifuge",
        "UV-Vis Spectrophotometer",
        "Precision Variable Micropipettes",
      ],
      protocolSteps: [
        "Homogenize fresh leaf tissue thoroughly in pre-warmed 2% CTAB buffer and incubate at 65°C for 45 minutes with gentle inversion.",
        "Add equal volume of Chloroform:Isoamyl Alcohol (24:1), emulsify gently, and centrifuge at 12,000 ×g for 10 min at 4°C.",
        "Carefully transfer upper aqueous phase without disturbing the white protein interphase.",
        "Precipitate DNA with 0.7 volume ice-cold isopropanol, pellet at 12,000 ×g, wash twice with 70% ethanol, air-dry, and resuspend in TE buffer.",
      ],
      observedResult:
        "Visible translucent DNA pellet obtained; UV-Vis read A260/A280 = 1.84 with estimated yield of 245 ng/µL.",
      keyTakeaway:
        "Gentle inversion instead of aggressive vortexing after lysis kept genomic DNA intact without shearing.",
      metrics: [
        { label: "A260 / A280", value: "1.84" },
        { label: "Yield", value: "245 ng/µL" },
        { label: "Purity", value: "High" },
      ],
      accent: "emerald",
    },
    {
      id: "exp-16s-pcr",
      code: "LAB-03.02",
      title: "16S rRNA Gene PCR Amplification & Agarose Gel Verification",
      semester: 3,
      date: "Semester 03 · Molecular Biology Practical",
      category: "Molecular Biology",
      status: "Verified",
      objective:
        "Amplify the conserved ~1,500 bp bacterial 16S rRNA gene using universal primers (27F / 1492R) and confirm amplicon size by electrophoresis.",
      sample: "Isolated bacterial genomic DNA (50 ng)",
      reagents: [
        "2× Taq PCR Master Mix",
        "Forward Primer 27F (10 µM)",
        "Reverse Primer 1492R (10 µM)",
        "Nuclease-Free Water",
        "1% Agarose in 1× TAE",
        "1 kb DNA Ladder",
      ],
      equipmentUsed: [
        "PCR Thermal Cycler",
        "Agarose Gel Electrophoresis & UV Transilluminator",
        "Precision Variable Micropipettes",
      ],
      protocolSteps: [
        "Assemble 25 µL PCR reactions on ice including a positive control and a No-Template Control (NTC).",
        "Run 32 cycles: Initial Denaturation 95°C (3m), Cycle [95°C 30s → 55°C 30s → 72°C 90s], Final Extension 72°C (7m).",
        "Cast a 1.0% agarose gel with safe stain, load 5 µL amplicon per well alongside 1 kb DNA ladder.",
        "Run at 90V for 45 minutes and capture band fluorescence under UV transilluminator.",
      ],
      observedResult:
        "Single crisp band observed at ~1.5 kb matching expected 16S rRNA target size; NTC lane completely clear (zero contamination).",
      keyTakeaway:
        "A clean NTC lane is just as important as a bright sample band — it proves amplification came strictly from the template.",
      metrics: [
        { label: "Amplicon", value: "~1,500 bp" },
        { label: "Cycles", value: "32×" },
        { label: "NTC Lane", value: "Clean" },
      ],
      accent: "violet",
    },
    {
      id: "exp-gram-stain",
      code: "LAB-01.05",
      title: "Differential Gram Staining & Bacterial Colony Isolation",
      semester: 1,
      date: "Semester 01 · Basic Microbiology Lab",
      category: "Microbiology",
      status: "Verified",
      objective:
        "Isolate pure bacterial colonies via four-quadrant streak plating and differentiate Gram-positive vs. Gram-negative cell walls under 1000× microscopy.",
      sample: "Mixed bacterial broth culture",
      reagents: [
        "Nutrient Agar Media",
        "Crystal Violet",
        "Gram's Iodine",
        "95% Ethanol Decolorizer",
        "Safranin Counterstain",
        "Immersion Oil",
      ],
      equipmentUsed: [
        "Binocular Compound Light Microscope",
        "Steam Sterilizer (Autoclave)",
        "Laminar Air Flow / Biosafety Cabinet",
      ],
      protocolSteps: [
        "Sterilize nutrient agar at 121°C / 15 psi for 15 min, pour plates aseptically, and perform 4-quadrant streak isolation.",
        "Prepare a thin heat-fixed smear from a single isolated 24-hour colony.",
        "Stain sequentially: Crystal Violet (60s) → Gram's Iodine (60s) → Ethanol decolorizer (10–15s carefully) → Safranin (45s).",
        "Air-dry blot and inspect under 100× oil immersion objective.",
      ],
      observedResult:
        "Clearly distinguished violet Gram-positive cocci clusters and pink Gram-negative rod-shaped bacilli.",
      keyTakeaway:
        "Decolorization timing (10–15 seconds) is the make-or-break step — over-decolorizing turns Gram-positive cells falsely pink.",
      metrics: [
        { label: "Magnification", value: "1000× Oil" },
        { label: "Decolorize", value: "12 sec" },
        { label: "Colonies", value: "Pure" },
      ],
      accent: "amber",
    },
    {
      id: "exp-bradford",
      code: "LAB-02.07",
      title: "Bradford Quantitative Protein Assay & BSA Standard Curve",
      semester: 2,
      date: "Semester 02 · Basic Biochemistry Lab",
      category: "Biochemistry",
      status: "Verified",
      objective:
        "Determine unknown soluble protein concentration by measuring Coomassie Brilliant Blue G-250 absorbance shift at 595 nm.",
      sample: "Unknown protein lysate + BSA standards (0–1.0 mg/mL)",
      reagents: [
        "Bradford Coomassie G-250 Reagent",
        "Bovine Serum Albumin (BSA) Stock",
        "Phosphate-Buffered Saline (PBS)",
      ],
      equipmentUsed: [
        "UV-Vis Spectrophotometer",
        "Precision Variable Micropipettes",
      ],
      protocolSteps: [
        "Prepare serial dilutions of BSA (0, 0.2, 0.4, 0.6, 0.8, 1.0 mg/mL) in triplicate.",
        "Mix 100 µL of each standard/sample with 1.5 mL Bradford reagent and incubate 10 minutes at room temperature.",
        "Blank spectrophotometer at 595 nm with reagent control and measure absorbance of all tubes.",
        "Plot linear regression curve and interpolate unknown sample concentration.",
      ],
      observedResult:
        "Linear standard curve achieved (R² = 0.996); unknown sample measured 0.64 mg/mL soluble protein.",
      keyTakeaway:
        "Running triplicates immediately highlighted one pipetting outlier and improved regression confidence.",
      metrics: [
        { label: "Wavelength", value: "595 nm" },
        { label: "Curve R²", value: "0.996" },
        { label: "Unknown", value: "0.64 mg/mL" },
      ],
      accent: "cyan",
    },
  ] as LabExperiment[],

  competencies: [
    {
      category: "Molecular Wet-Lab",
      level: "Core Focus",
      skills: [
        "CTAB & Spin-Column DNA Extraction",
        "PCR Primer Setup & Optimization",
        "Agarose Gel Electrophoresis",
        "Micropipetting & Serial Dilutions",
        "Buffer & Molarity Calculations",
      ],
    },
    {
      category: "Microbiology & Sterile Craft",
      level: "Proficient",
      skills: [
        "Aseptic Technique & Laminar Flow",
        "Media Preparation & Autoclaving",
        "4-Quadrant Streak Isolation",
        "Gram & Endospore Staining",
        "Oil-Immersion Light Microscopy",
      ],
    },
    {
      category: "Biochemistry & Quantification",
      level: "Proficient",
      skills: [
        "UV-Vis Spectrophotometry",
        "A260/A280 Nucleic Acid Purity",
        "Bradford Protein Quantification",
        "Beer-Lambert Standard Curves",
        "pH Metering & Titration",
      ],
    },
    {
      category: "Dry-Lab & Bioinformatics (Growing)",
      level: "Building 4-Yr Track",
      skills: [
        "DNA → mRNA → Protein Translation",
        "GC% & Primer Tm Estimation",
        "NCBI / GenBank Exploration",
        "Biostatistics & Regression",
        "Lab Notebook Digitization",
      ],
    },
  ],
};

/** Helper to compute live 4-year progress statistics automatically */
export function computeJourneyStats() {
  const completedSemesters = gebJourney.semesters.filter((s) => s.status === "completed");
  const activeSemester = gebJourney.semesters.find((s) => s.status === "in-progress");
  const completedCredits = completedSemesters.reduce((sum, s) => sum + s.credits, 0);
  const totalLabHours = gebJourney.semesters.reduce((sum, s) => sum + s.labHours, 0);
  const equipmentMastered = gebJourney.equipment.length;
  const experimentsLogged = gebJourney.experiments.length;
  const percentComplete = Math.round(
    (completedCredits / gebJourney.profile.totalProgramCredits) * 100
  );

  return {
    completedCount: completedSemesters.length,
    totalSemesters: gebJourney.semesters.length,
    activeSemesterLabel: activeSemester ? activeSemester.label : "Completed",
    completedCredits,
    totalProgramCredits: gebJourney.profile.totalProgramCredits,
    totalLabHours,
    equipmentMastered,
    experimentsLogged,
    percentComplete,
  };
}
