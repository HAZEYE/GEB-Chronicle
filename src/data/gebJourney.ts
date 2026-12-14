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
  term: string; // e.g. "Fall 2026 · Batch 263-A"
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
  proficiency: "Learning Now" | "Proficient" | "Independent" | "Upcoming Track";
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
  status: "Active Sem 01" | "Verified" | "Upcoming Protocol";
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
 * GEB CHRONICLE — AREFIN RAHMAN (DIU GEB · ID: 263-59-037 · Batch 263-A)
 *
 * HOW TO UPDATE AT THE END OF EVERY SEMESTER:
 * 1. Update `profile.currentSemester` & `profile.lastUpdated`.
 * 2. In `semesters`, change the finished semester's `status` to "completed",
 *    fill in your real `gpa`, `labHours`, `reflection`, and `courses`.
 * 3. Add newly learned instruments to `equipment` and new lab practicals to `experiments`.
 * Everything (progress bars, credits, lab hours, and /resume CV) updates automatically!
 * ============================================================================
 */
export const gebJourney = {
  profile: {
    name: "Arefin Rahman",
    siteTitle: "GEB Chronicle",
    initials: "AR",
    handle: "@Arefin · Batch 263-A",
    studentId: "263-59-037",
    batch: "Batch 263-A · Fall 2026",
    department: "Department of Genetic Engineering and Biotechnology",
    faculty: "Faculty of Health & Life Sciences",
    university: "Daffodil International University (DIU)",
    campus: "Daffodil Smart City, Birulia, Savar, Dhaka",
    program: "B.Sc. (Hons.) in Genetic Engineering & Biotechnology",
    totalProgramCredits: 145,
    currentSemester: 1,
    lastUpdated: "Fall 2026 · Batch 263-A · Updated Every Semester",
    headline: "Decoding life at the bench — one semester, one base pair at a time.",
    subheadline:
      "I'm Arefin Rahman (ID: 263-59-037, Batch 263-A), a Fall 2026 Genetic Engineering & Biotechnology undergraduate at Daffodil International University. This is my living 4-year wet-lab logbook — recording every DIU GEB course, lab instrument, protocol, and milestone from Semester 1 to Thesis.",
    email: "arefinrahman45@gmail.com",
    researchInterests: [
      "Recombinant DNA Technology & Genome Editing",
      "Medical & Pharmaceutical Biotechnology",
      "Plant Tissue Culture & Agricultural Biotech",
      "Animal Science, Laboratory Models & Genomics",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/HAZEYE", handle: "github.com/HAZEYE" },
      { label: "Email", href: "mailto:arefinrahman45@gmail.com", handle: "arefinrahman45@gmail.com" },
      { label: "DIU GEB", href: "https://daffodilvarsity.edu.bd/department/geb", handle: "DIU · Dept. of GEB" },
    ],
  },

  semesters: [
    {
      number: 1,
      year: 1,
      label: "Semester 01",
      term: "Fall 2026 · Batch 263-A",
      title: "GEB Foundations, Plant Science & Animal Sciences Practical",
      status: "in-progress",
      credits: 15,
      labHours: 28,
      gpa: "In Progress",
      summary:
        "My opening semester in the Department of Genetic Engineering and Biotechnology at DIU (Batch 263-A) — studying recombinant DNA concepts, medical & agricultural biotech, plant cell & tissue anatomy, higher animal anatomy, and hands-on practicals in Plant & Animal Sciences.",
      reflection:
        "Starting Fall 2026 in Batch 263-A opened my eyes to how every piece connects — from studying plant tissue systems and invertebrate/vertebrate morphology in the lab to understanding recombinant DNA vectors, insulin biotechnology, and biosafety in 0512-1101.",
      courses: [
        {
          code: "0512-1101",
          title: "Introduction to Genetic Engineering and Biotechnology",
          credits: 3,
        },
        {
          code: "0512-1103",
          title: "Introduction to Animal Sciences (Dr. Md. Mahmudul Islam)",
          credits: 3,
        },
        {
          code: "0512-1104",
          title: "Introduction to Animal Sciences Practical",
          credits: 1.5,
          hasLab: true,
        },
        {
          code: "0512-1105",
          title: "Basic Plant Science",
          credits: 3,
        },
        {
          code: "0512-1106",
          title: "Basic Plant Science with Practical (263-A1 & 263-A2)",
          credits: 1.5,
          hasLab: true,
        },
        {
          code: "ENG101",
          title: "Communicative English",
          credits: 3,
        },
      ],
      labHighlights: [
        "0512-1104 Practical: Studied the ruminant digestive system, external morphology of vertebrates & invertebrates, and animal habitats.",
        "0512-1105 / 1106 Plant Science: Explored plant cell structure, tissue systems, primary & secondary root/stem anatomy, and medicinal plants.",
        "0512-1103 & 1101 Core: Covered Macrobrachium rosenbergii & Labeo rohita type studies, laboratory animal models, recombinant DNA enzymes/vectors, and biosafety.",
      ],
      equipmentUnlocked: ["Compound Microscope", "Lab Slides & Dissection Kit", "Precision Micropipettes"],
    },
    {
      number: 2,
      year: 1,
      label: "Semester 02",
      term: "Spring 2027 · Planned",
      title: "Cell Biology, Microbiology & Basic Biochemistry",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Planned progression into microbiology, cellular ultrastructure, biomolecules, buffer preparation, and quantitative spectrophotometric assays.",
      reflection:
        "Ready to update at the end of Semester 2 with my real courses, lab hours, SGPA, and first microbiology & biochemistry practicals.",
      courses: [
        { code: "GEB 121", title: "Basic Biochemistry & Biomolecules", credits: 3, hasLab: true },
        { code: "GEB 122", title: "Cell Biology", credits: 3, hasLab: true },
        { code: "GEB 123", title: "Basic Microbiology", credits: 3, hasLab: true },
        { code: "GEB 124", title: "Chemistry for Biologists", credits: 3, hasLab: true },
        { code: "MAT 101", title: "Biostatistics & Mathematics", credits: 3 },
        { code: "CSE 112", title: "Computing Basics for Biologists", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Planned: Gram staining, sterile media preparation & autoclave operation.",
        "Planned: UV-Vis spectrophotometry & Bradford protein standard curves.",
      ],
      equipmentUnlocked: ["Autoclave", "UV-Vis Spectrophotometer", "Laminar Air Flow Cabinet"],
    },
    {
      number: 3,
      year: 2,
      label: "Semester 03",
      term: "Year 2 · Planned",
      title: "Molecular Biology, Genetics & First DNA Extraction",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Entering molecular genetics — isolating genomic DNA, learning refrigerated centrifugation, running PCR cycles, and sizing fragments on agarose gels.",
      reflection:
        "Template ready — will log my first CTAB genomic DNA extraction, PCR runs, and gel electrophoresis images here.",
      courses: [
        { code: "GEB 211", title: "Molecular Biology I", credits: 3, hasLab: true },
        { code: "GEB 212", title: "General Genetics & Genetic Analysis", credits: 3, hasLab: true },
        { code: "GEB 213", title: "Enzymology & Metabolism", credits: 3, hasLab: true },
        { code: "GEB 214", title: "Microbial Genetics", credits: 3, hasLab: true },
        { code: "GEB 215", title: "Plant Physiology", credits: 3 },
        { code: "GEB 216", title: "Molecular Biology Practical I", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Planned: Plant genomic DNA extraction (CTAB) & A260/A280 purity verification.",
        "Planned: PCR thermal cycling & 1% agarose gel electrophoresis.",
      ],
      equipmentUnlocked: [
        "PCR Thermal Cycler",
        "Refrigerated Microcentrifuge",
        "Agarose Gel Electrophoresis System",
      ],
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
        "Exploring host-pathogen interactions, antibody assays, virology fundamentals, karyotyping, and biochemical separation techniques.",
      reflection:
        "Template ready — will log ELISA assays, cytogenetics microscopy, and Semester 4 reflections after finals.",
      courses: [
        { code: "GEB 221", title: "Molecular Biology II", credits: 3, hasLab: true },
        { code: "GEB 222", title: "Immunology", credits: 3, hasLab: true },
        { code: "GEB 223", title: "General Virology", credits: 3 },
        { code: "GEB 224", title: "Animal Physiology & Cytogenetics", credits: 3, hasLab: true },
        { code: "GEB 225", title: "Analytical & Separation Techniques", credits: 3, hasLab: true },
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
        "Core genetic engineering milestone: restriction digestion, plasmid ligation, bacterial transformation, blue-white screening, and plant tissue culture.",
      reflection:
        "Template ready — will document cloning efficiencies, transformation plates, and sterile callus induction media experiments.",
      courses: [
        { code: "GEB 311", title: "Recombinant Gene Technology", credits: 3, hasLab: true },
        { code: "GEB 312", title: "Plant Tissue Culture & Micropropagation", credits: 3, hasLab: true },
        { code: "GEB 313", title: "Genomics & Proteomics", credits: 3 },
        { code: "GEB 314", title: "Industrial & Fermentation Biotechnology", credits: 3, hasLab: true },
        { code: "GEB 315", title: "Biosafety & GMO Regulations", credits: 3 },
        { code: "GEB 316", title: "Genetic Engineering Practical", credits: 3, hasLab: true },
      ],
      labHighlights: [
        "Planned: Plasmid miniprep, restriction digest & ligation.",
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
        "Bridging wet-lab experimentation with dry-lab pipelines: BLAST, multiple sequence alignment, phylogenetic trees, and biopharmaceutical processing.",
      reflection:
        "Template ready — will publish bioinformatics sequence notebooks, phylogenetic trees, and protein modeling case studies.",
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
        "Launching my undergraduate research thesis under DIU GEB faculty supervision alongside specialized seminars in CRISPR, diagnostics, and forensic biology.",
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
        "Planned: Thesis wet-lab pilot optimization & primer validation.",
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
        "Completing final thesis defense and industrial/research institute attachment across pharmaceutical, diagnostic, or national biotech laboratories.",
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
      id: "compound-microscope",
      name: "Binocular Compound Light Microscope",
      shortName: "Microscope",
      model: "LED Köhler Illumination · 40× to 1000×",
      domain: "Cell & Tissue Culture",
      semesterLearned: 1,
      proficiency: "Learning Now",
      accent: "emerald",
      simulator: "microscope",
      purpose:
        "Visualizes plant tissue systems, primary & secondary root/stem anatomy, animal histology slides, and stained microorganisms up to 1000× magnification.",
      whatILearned: [
        "Always begin focusing at 4× scanning objective with coarse focus, then step up (10× → 40× → 100×) using ONLY fine focus.",
        "Adjusting the iris diaphragm improves contrast on translucent plant and animal sections far better than cranking lamp brightness.",
        "Immersion oil (n = 1.515) prevents light refraction at 100× objective for high-resolution cellular observation.",
      ],
      sopSteps: [
        "Clean lenses with lens paper, place slide securely on mechanical stage, and select 4× objective first.",
        "Bring specimen into sharp focus with coarse knob, center target, and rotate smoothly to 10× and 40×.",
        "For 100× oil immersion, rotate halfway, add one tiny drop of immersion oil onto the slide, and snap 100× into place.",
        "After observation, wipe immersion oil off the 100× lens with lens paper and return to 4× before shutting down.",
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
    {
      id: "micropipettes",
      name: "Precision Variable Micropipettes",
      shortName: "Micropipettes",
      model: "P10 · P20 · P200 · P1000 Set",
      domain: "Molecular Biology",
      semesterLearned: 1,
      proficiency: "Learning Now",
      accent: "emerald",
      simulator: "pipette",
      purpose:
        "Delivers accurate microliter (µL) liquid volumes critical for stains, buffers, enzymes, primers, and quantitative assays.",
      whatILearned: [
        "First stop is for aspirating the exact set volume; second stop is strictly for blowing out residual liquid during dispensing.",
        "Never dial a pipette above its max or below its minimum range — it damages the internal spring calibration.",
        "Hold the pipette vertically during aspiration and release the plunger slowly to prevent air bubbles.",
      ],
      sopSteps: [
        "Select the smallest pipette whose rated range covers the target volume (e.g. use P200 instead of P1000 for 100 µL).",
        "Attach a fresh tip firmly, depress plunger to the FIRST stop vertically, and immerse tip 2–3 mm below meniscus.",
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
      id: "autoclave",
      name: "Steam Sterilizer (Autoclave)",
      shortName: "Autoclave",
      model: "Vertical Pressurized Chamber · 121°C",
      domain: "Microbiology",
      semesterLearned: 2,
      proficiency: "Upcoming Track",
      accent: "amber",
      simulator: "autoclave",
      purpose:
        "Eliminates all vegetative microbes and heat-resistant endospores from culture media, glassware, and biohazard waste using pressurized saturated steam.",
      whatILearned: [
        "Standard sterilization cycle is 121°C at 15 psi (103 kPa) for 15–20 minutes — longer for large >1 L liquid flasks.",
        "Always loosen bottle caps by half a turn and apply autoclave indicator tape (stripes turn dark when sterilized).",
        "Never open the lid until chamber pressure drops completely to 0 psi to prevent explosive superheated boil-over.",
      ],
      sopSteps: [
        "Check distilled water level above the heating coil before loading baskets.",
        "Loosen reagent bottle caps, seal flasks with cotton plugs + foil, and place autoclave tape across each item.",
        "Seal lid evenly, close exhaust valve once steady steam displaces trapped air, and hold 121°C / 15 psi for 15–20 min.",
        "Switch off heater, let pressure return naturally to 0 psi, and remove using heat-resistant gloves.",
      ],
      safetyAndCalibration: [
        "Never autoclave sealed airtight containers, flammable solvents, or bleach solutions.",
        "Stand back when cracking the lid to let residual hot steam vent safely.",
      ],
      specs: [
        { label: "Standard Temp", value: "121°C" },
        { label: "Pressure", value: "15 psi (103 kPa)" },
        { label: "Hold Time", value: "15 – 20 min" },
      ],
    },
    {
      id: "uv-vis-spec",
      name: "UV-Vis Spectrophotometer",
      shortName: "UV-Vis Spec",
      model: "Dual-Beam 190–1100 nm Cuvette System",
      domain: "Biochemistry & Analytical",
      semesterLearned: 2,
      proficiency: "Upcoming Track",
      accent: "cyan",
      simulator: "spectro",
      purpose:
        "Measures light absorbance across UV and visible wavelengths to quantify DNA/RNA purity (A260/A280), protein concentration (595 nm), and bacterial growth (OD600).",
      whatILearned: [
        "Pure dsDNA reads an A260/A280 ratio around ~1.80; lower values indicate protein/phenol carryover, higher values suggest RNA.",
        "Quartz cuvettes are required for UV wavelengths (260/280 nm) because standard plastic absorbs UV light.",
        "Always wipe only the frosted sides when handling cuvettes and blank with the exact elution buffer first.",
      ],
      sopSteps: [
        "Allow the lamp to warm up for 10–15 minutes and select target wavelength (260 nm, 595 nm, or 600 nm).",
        "Fill a clean cuvette with buffer blank, align clear optical faces with the light path, and press Auto-Zero.",
        "Measure standards or samples in triplicate, rinsing cuvette carefully between measurements.",
        "Apply Beer-Lambert law or standard curve regression to compute final concentration.",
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
      proficiency: "Upcoming Track",
      accent: "amber",
      simulator: "laminar",
      purpose:
        "Maintains a particle-free sterile workspace using HEPA-filtered unidirectional airflow for aseptic culturing and plant tissue culture.",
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
        "Avoid open Bunsen flames inside recirculating Biosafety Cabinets.",
      ],
      specs: [
        { label: "Filtration", value: "HEPA 99.995%" },
        { label: "Air Velocity", value: "0.45 m/s" },
        { label: "Sterilization", value: "254 nm UV-C" },
      ],
    },
    {
      id: "microcentrifuge",
      name: "Refrigerated Microcentrifuge",
      shortName: "Microcentrifuge",
      model: "High-Speed 24-Place Rotor (4°C)",
      domain: "Molecular Biology",
      semesterLearned: 3,
      proficiency: "Upcoming Track",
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
      id: "pcr-thermocycler",
      name: "PCR Thermal Cycler",
      shortName: "Thermal Cycler",
      model: "96-Well Gradient Peltier Block",
      domain: "Molecular Biology",
      semesterLearned: 3,
      proficiency: "Upcoming Track",
      accent: "emerald",
      simulator: "pcr",
      purpose:
        "Exponentially amplifies target DNA segments via programmed cycles of denaturation, primer annealing, and Taq polymerase extension.",
      whatILearned: [
        "Annealing temperature (Ta) typically sits 3–5°C below the lower primer Tm to prevent non-specific binding.",
        "Setting a heated lid (~105°C) prevents condensation inside 0.2 mL PCR tubes during 30–35 cycles.",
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
      id: "gel-electrophoresis",
      name: "Agarose Gel Electrophoresis & UV Transilluminator",
      shortName: "Gel System",
      model: "Horizontal Submarine Rig + 302 nm UV",
      domain: "Molecular Biology",
      semesterLearned: 3,
      proficiency: "Upcoming Track",
      accent: "violet",
      simulator: "gel",
      purpose:
        "Separates negatively charged DNA fragments by molecular weight (base pairs) through an agarose matrix under an electric field.",
      whatILearned: [
        "Remember 'Run to Red': DNA carries a negative phosphate backbone and migrates from the black cathode (−) toward the red anode (+).",
        "Higher agarose % (1.5%–2.0%) resolves smaller amplicons; 0.8%–1.0% works cleanly for 1–10 kb fragments.",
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
  ] as LabEquipment[],

  experiments: [
    {
      id: "exp-animal-practical",
      code: "0512-1104",
      title: "Ruminant Digestive System, Vertebrate/Invertebrate Morphology & Habitats",
      semester: 1,
      date: "Fall 2026 · Introduction to Animal Sciences Practical",
      category: "Microbiology",
      status: "Active Sem 01",
      objective:
        "Examine the four-chambered ruminant digestive anatomy (Lesson 1), compare external morphological characters across vertebrates and invertebrates (Lesson 2), and classify major animal habitats (Lesson 3).",
      sample: "Preserved vertebrate/invertebrate lab specimens & comparative anatomical diagrams",
      reagents: ["Preservative Buffer (Formalin/Ethanol)", "Saline Rinse", "Lens Paper"],
      equipmentUsed: ["Binocular Compound Light Microscope", "Lab Dissection & Observation Tray"],
      protocolSteps: [
        "Lesson 1 (Oct 2026): Trace nutrient fermentation across the rumen, reticulum, omasum, and abomasum in ruminant digestion.",
        "Lesson 2 (Nov 2026): Inspect diagnostic external traits — symmetry, segmentation, appendages, scales, and exoskeletons across invertebrate and vertebrate phyla.",
        "Lesson 3 (Nov 2026): Correlate anatomical adaptations with terrestrial, freshwater, and marine animal habitats.",
        "Record labeled morphological sketches and taxonomic keys in the DIU GEB practical notebook.",
      ],
      observedResult:
        "Documented key diagnostic distinctions between vertebrate and invertebrate external morphology alongside functional specialization of ruminant digestive chambers.",
      keyTakeaway:
        "External morphological adaptations map directly to habitat ecology and physiological specialization — foundational for both zoology and animal biotechnology.",
      metrics: [
        { label: "Modules", value: "3 Lessons" },
        { label: "Term", value: "Fall 2026" },
        { label: "Course", value: "0512-1104" },
      ],
      accent: "cyan",
    },
    {
      id: "exp-plant-microscopy",
      code: "0512-1106",
      title: "Plant Cell, Tissue Systems & Primary/Secondary Root-Stem Anatomy",
      semester: 1,
      date: "Fall 2026 · Basic Plant Science with Practical (263-A1 & 263-A2)",
      category: "Genetics",
      status: "Active Sem 01",
      objective:
        "Investigate plant cell structures, meristematic and permanent tissue systems, external morphology, and primary vs. secondary anatomical characteristics of roots and stems.",
      sample: "Monocot & dicot root, stem, leaf tissues, and medicinal plant specimens",
      reagents: ["Safranin Stain (1%)", "Distilled Water", "Glycerin Mounting Medium", "70% Ethanol"],
      equipmentUsed: ["Binocular Compound Light Microscope", "Glass Slides & Coverslips"],
      protocolSteps: [
        "Prepare thin transverse sections of monocot and dicot roots/stems and keep hydrated in a watch glass.",
        "Stain thin sections briefly in safranin, rinse gently, and mount in glycerin with a 45° coverslip drop to prevent air bubbles.",
        "Observe epidermis, cortex, xylem/phloem vascular bundles, and secondary growth rings at 40×, 100×, and 400×.",
        "Cross-reference tissue structure with medicinal plant applications and plant disease pathology from 0512-1105.",
      ],
      observedResult:
        "Resolved vascular bundle organization and structural differences between primary and secondary root/stem anatomy under compound microscopy.",
      keyTakeaway:
        "Mastering plant tissue anatomy now lays the groundwork for sterile explant selection in Plant Tissue Culture later in Year 3.",
      metrics: [
        { label: "Magnification", value: "40× – 400×" },
        { label: "Sections", value: "263-A1/A2" },
        { label: "Course", value: "0512-1106" },
      ],
      accent: "emerald",
    },
    {
      id: "exp-animal-models",
      code: "0512-1103",
      title: "Type Studies (Macrobrachium rosenbergii & Labeo rohita) & Lab Animal Models",
      semester: 1,
      date: "Fall 2026 · Introduction to Animal Sciences (Dr. Md. Mahmudul Islam)",
      category: "Biochemistry",
      status: "Active Sem 01",
      objective:
        "Study comparative anatomy and economic significance of Macrobrachium rosenbergii (giant freshwater prawn) and Labeo rohita (rohu), plus ethical roles of animals used in biomedical laboratories.",
      sample: "Comparative anatomical plates & laboratory animal research models",
      reagents: ["Taxonomic Classification Keys", "Bioethics & Biosafety Guidelines"],
      equipmentUsed: ["Binocular Compound Light Microscope"],
      protocolSteps: [
        "Analyze arthropod body plan, cephalothorax appendages, and aquaculture importance of Macrobrachium rosenbergii (Ch. 3.1).",
        "Examine teleost morphology, gill respiration, and economic biology of Labeo rohita (Ch. 3.2).",
        "Review Chapter 4: roles, housing standards, and ethical handling of common laboratory animals in genetic and medical research.",
        "Connect organismal physiology to recombinant medical biotech applications covered in 0512-1101.",
      ],
      observedResult:
        "Compiled comparative anatomical profiles of key Bangladeshi aquatic species alongside standard laboratory animal model classifications.",
      keyTakeaway:
        "Understanding whole-organism anatomy and ethical animal handling is essential before working on translational biotechnology and diagnostics.",
      metrics: [
        { label: "Type Species", value: "2 Studied" },
        { label: "Focus", value: "Lab Models" },
        { label: "Course", value: "0512-1103" },
      ],
      accent: "amber",
    },
    {
      id: "exp-ctab-dna",
      code: "UPCOMING-Y2",
      title: "Genomic DNA Extraction (CTAB) & 16S rRNA PCR Gel Verification",
      semester: 3,
      date: "Upcoming Track · Year 2 Molecular Biology Practical",
      category: "Molecular Biology",
      status: "Upcoming Protocol",
      objective:
        "Translate Fall 2026 recombinant DNA theory (0512-1101 Ch. 2) into wet-lab execution: isolate genomic DNA via CTAB, amplify target genes by PCR, and visualize amplicons on 1% agarose gel.",
      sample: "Plant leaf tissue (~150 mg) & bacterial genomic DNA",
      reagents: [
        "2% CTAB Extraction Buffer",
        "Chloroform : Isoamyl Alcohol (24:1)",
        "2× Taq PCR Master Mix",
        "1% Agarose in 1× TAE + 1 kb Ladder",
      ],
      equipmentUsed: [
        "PCR Thermal Cycler",
        "Refrigerated Microcentrifuge",
        "Agarose Gel Electrophoresis & UV Transilluminator",
        "UV-Vis Spectrophotometer",
      ],
      protocolSteps: [
        "Lyse plant tissue in 2% CTAB at 65°C, extract aqueous DNA phase via chloroform centrifugation at 12,000 ×g, and verify A260/A280 ≈ 1.80.",
        "Set up 25 µL PCR reactions on ice including a No-Template Control (NTC) and run 32 thermal cycles (95°C → 55°C → 72°C).",
        "Load amplicons alongside a 1 kb DNA ladder on 1% agarose gel and electrophorese at 90V for 45 minutes.",
        "Visualize fluorescence bands under 302 nm UV transilluminator and log real gel metrics here.",
      ],
      observedResult:
        "Target benchmark: clean DNA pellet (A260/A280 ≈ 1.80) and sharp ~1.5 kb band with blank NTC lane — ready to record real measurements in Year 2.",
      keyTakeaway:
        "Connecting 0512-1101 recombinant DNA concepts directly to future wet-lab workflows keeps my 4-year GEB training intentional from Day 1.",
      metrics: [
        { label: "Target Ratio", value: "≈ 1.80" },
        { label: "PCR Target", value: "~1.5 kb" },
        { label: "Status", value: "Year 2 Track" },
      ],
      accent: "violet",
    },
  ] as LabExperiment[],

  competencies: [
    {
      category: "Fall 2026 Plant & Animal Labs (0512-1104 / 1106)",
      level: "Active Now",
      skills: [
        "Compound Light Microscopy",
        "Plant Tissue Systems & Root/Stem Anatomy",
        "Vertebrate & Invertebrate External Morphology",
        "Ruminant Digestive Anatomy",
        "Taxonomic Type Studies (L. rohita & M. rosenbergii)",
      ],
    },
    {
      category: "GEB Core Theory & Bio-Communication (0512-1101 / ENG101)",
      level: "Active Now",
      skills: [
        "Recombinant DNA Concepts (Enzymes & Vectors)",
        "Medical Biotech (Insulin, Interferons, Somatotropin)",
        "Agricultural & Food Biotechnology",
        "Laboratory Animal Models & Biosafety",
        "Scientific Writing & Presentations",
      ],
    },
    {
      category: "Upcoming Molecular Wet-Lab Track",
      level: "Years 2–3",
      skills: [
        "CTAB & Spin-Column DNA Extraction",
        "PCR Optimization & Thermal Cycling",
        "Agarose Gel Electrophoresis",
        "UV-Vis Spectrophotometry",
        "Aseptic Culturing & Plant Tissue Culture",
      ],
    },
    {
      category: "Dry-Lab & Bioinformatics Roadmap",
      level: "4-Yr Track",
      skills: [
        "DNA → mRNA → Protein Translation",
        "GC% & Primer Tm Estimation",
        "NCBI / GenBank & BLAST",
        "Biostatistics & Data Analysis",
        "Undergraduate Research Thesis",
      ],
    },
  ],
};

/** Helper to compute live 4-year progress statistics automatically */
export function computeJourneyStats() {
  const completedSemesters = gebJourney.semesters.filter((s) => s.status === "completed");
  const activeSemester = gebJourney.semesters.find((s) => s.status === "in-progress");
  const completedCredits = completedSemesters.reduce((sum, s) => sum + s.credits, 0);
  const activeCredits = activeSemester ? activeSemester.credits : 0;
  const totalLabHours = gebJourney.semesters.reduce((sum, s) => sum + s.labHours, 0);
  const equipmentMastered = gebJourney.equipment.length;
  const experimentsLogged = gebJourney.experiments.length;
  const percentComplete = Math.max(
    activeSemester ? 6 : 0,
    Math.round(((completedCredits + activeCredits * 0.35) / gebJourney.profile.totalProgramCredits) * 100)
  );

  return {
    completedCount: completedSemesters.length,
    totalSemesters: gebJourney.semesters.length,
    activeSemesterNumber: activeSemester ? activeSemester.number : completedSemesters.length,
    activeSemesterLabel: activeSemester ? activeSemester.label : "Completed",
    completedCredits,
    activeCredits,
    totalProgramCredits: gebJourney.profile.totalProgramCredits,
    totalLabHours,
    equipmentMastered,
    experimentsLogged,
    percentComplete,
  };
}
