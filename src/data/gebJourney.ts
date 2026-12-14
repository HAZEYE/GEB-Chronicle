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
  term: string; // e.g. "Year 1 · Active Now"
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
 * GEB CHRONICLE — AREFIN RAHMAN (DIU GEB · ID: 263-59-037)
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
    handle: "@HAZEYE",
    studentId: "263-59-037",
    batch: "DIU GEB · 1st Semester",
    department: "Department of Genetic Engineering & Biotechnology",
    faculty: "Faculty of Health & Life Sciences",
    university: "Daffodil International University (DIU)",
    campus: "Daffodil Smart City, Birulia, Savar, Dhaka",
    program: "B.Sc. (Hons.) in Genetic Engineering & Biotechnology",
    totalProgramCredits: 145,
    currentSemester: 1,
    lastUpdated: "Semester 01 Active · Updated Every Semester",
    headline: "Decoding life at the bench — one semester, one base pair at a time.",
    subheadline:
      "I'm Arefin Rahman (ID: 263-59-037), a 1st-semester Genetic Engineering & Biotechnology undergraduate at Daffodil International University. This is my living 4-year wet-lab logbook — recording every course, lab instrument, protocol, and milestone from Semester 1 to Thesis.",
    email: "arefin.geb@diu.edu.bd",
    researchInterests: [
      "Genetic Engineering & Molecular Biology",
      "Plant & Animal Biotechnology",
      "Microbial Genomics & CRISPR",
      "Bioinformatics & Wet-Lab Diagnostics",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/HAZEYE", handle: "github.com/HAZEYE" },
      { label: "LinkedIn", href: "https://linkedin.com", handle: "linkedin.com/in/arefin-rahman" },
      { label: "ResearchGate", href: "https://researchgate.net", handle: "researchgate.net/profile" },
      { label: "Email", href: "mailto:arefin.geb@diu.edu.bd", handle: "arefin.geb@diu.edu.bd" },
    ],
  },

  semesters: [
    {
      number: 1,
      year: 1,
      label: "Semester 01",
      term: "Year 1 · Active Now",
      title: "Plant Science, Animal Science & Entering the GEB Lab",
      status: "in-progress",
      credits: 15,
      labHours: 24,
      gpa: "In Progress",
      summary:
        "Starting my 4-year B.Sc. (Hons.) journey in Genetic Engineering & Biotechnology at DIU — building core foundations in plant biology, animal biology, biotechnology principles, scientific communication, and hands-on microscopy & wet-lab discipline.",
      reflection:
        "Semester 1 is where everything begins — stepping into the Plant Science and Animal Science labs, learning compound microscopy, specimen observation, and seeing how foundational biology connects directly to modern genetic engineering.",
      courses: [
        {
          code: "GEB 101",
          title: "Introduction to Genetic Engineering and Biotechnology",
          credits: 3,
        },
        {
          code: "GEB 102",
          title: "Introduction to Plant Science",
          credits: 3,
        },
        {
          code: "GEB 103",
          title: "Introduction to Animal Science",
          credits: 3,
        },
        {
          code: "ENG 101",
          title: "Communicative English",
          credits: 3,
        },
        {
          code: "GEB 102L",
          title: "Introduction to Plant Science Lab",
          credits: 1.5,
          hasLab: true,
        },
        {
          code: "GEB 103L",
          title: "Introduction to Animal Science Lab",
          credits: 1.5,
          hasLab: true,
        },
      ],
      labHighlights: [
        "Introduction to Plant Science Lab: plant tissue sectioning, temporary slide mounting, stomatal & vascular bundle microscopy.",
        "Introduction to Animal Science Lab: animal tissue histology, taxonomic specimen identification, and anatomical observation.",
        "Foundational lab biosafety, notebook documentation, and precision compound light microscope calibration.",
      ],
      equipmentUnlocked: ["Compound Microscope", "Lab Glassware & Slides", "Precision Micropipettes"],
    },
    {
      number: 2,
      year: 1,
      label: "Semester 02",
      term: "Year 1 · Planned",
      title: "Cell Biology, Microbiology & Basic Biochemistry",
      status: "upcoming",
      credits: 18,
      labHours: 0,
      summary:
        "Planned transition into microbiology, cellular ultrastructure, biomolecules, buffer preparation, and quantitative spectrophotometric assays.",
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
        "Visualizes plant tissue anatomy, stomata, vascular bundles, animal histology slides, and stained microorganisms up to 1000× magnification.",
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
      id: "exp-plant-microscopy",
      code: "LAB-01.01",
      title: "Plant Tissue Sectioning, Stomata & Vascular Bundle Microscopy",
      semester: 1,
      date: "Semester 01 · Introduction to Plant Science Lab",
      category: "Genetics",
      status: "Active Sem 01",
      objective:
        "Prepare thin transverse sections of monocot and dicot stems/leaves, stain cleanly with safranin, and examine vascular bundles, epidermis, and stomata under light microscopy.",
      sample: "Fresh monocot & dicot plant leaf and stem specimens",
      reagents: ["Safranin Stain (1%)", "Distilled Water", "Glycerin Mounting Medium", "70% Ethanol"],
      equipmentUsed: ["Binocular Compound Light Microscope", "Glass Slides & Coverslips"],
      protocolSteps: [
        "Cut razor-thin transverse sections of stem/leaf tissue and transfer gently into a watch glass with distilled water.",
        "Select the thinnest uniform section using a fine brush and stain in safranin for 1–2 minutes.",
        "Rinse excess stain carefully, mount in a drop of glycerin on a clean glass slide, and lower coverslip at 45° to avoid air bubbles.",
        "Inspect systematically at 4×, 10×, and 40× objectives and sketch labeled anatomical diagrams in lab notebook.",
      ],
      observedResult:
        "Distinct xylem-phloem vascular organization and guard-cell stomatal complexes clearly resolved at 100×–400× total magnification.",
      keyTakeaway:
        "Cutting ultra-thin, single-cell-layer sections and lowering the coverslip slowly at 45° makes every cellular boundary crisp.",
      metrics: [
        { label: "Magnification", value: "100× – 400×" },
        { label: "Stain", value: "Safranin" },
        { label: "Course", value: "Plant Lab" },
      ],
      accent: "emerald",
    },
    {
      id: "exp-animal-histology",
      code: "LAB-01.02",
      title: "Animal Cell Morphology, Histology & Taxonomic Specimen Study",
      semester: 1,
      date: "Semester 01 · Introduction to Animal Science Lab",
      category: "Microbiology",
      status: "Active Sem 01",
      objective:
        "Identify structural features of animal epithelial, muscular, and connective tissues alongside key invertebrate/vertebrate museum specimens.",
      sample: "Prepared animal histology slides & preserved lab specimens",
      reagents: ["Methylene Blue (for wet mounts)", "Saline Solution", "Lens Cleaning Tissue"],
      equipmentUsed: ["Binocular Compound Light Microscope"],
      protocolSteps: [
        "Inspect microscope illumination, condenser height, and clean objective lenses before loading slides.",
        "Examine prepared epithelial, striated muscle, and blood smear slides starting at 4× scanning power.",
        "Step up to 10× and 40× using fine focus only to distinguish nuclei, cell membranes, and tissue organization.",
        "Document diagnostic morphological characters and taxonomic classification for lab specimens.",
      ],
      observedResult:
        "Clear nuclear staining and structural differentiation between eukaryotic animal tissue types documented across lab worksheets.",
      keyTakeaway:
        "Controlling diaphragm aperture contrast brings out unstained translucent membrane details much better than max light intensity.",
      metrics: [
        { label: "Magnification", value: "40× – 400×" },
        { label: "Focus", value: "Histology" },
        { label: "Course", value: "Animal Lab" },
      ],
      accent: "cyan",
    },
    {
      id: "exp-ctab-dna",
      code: "LAB-03.01",
      title: "Genomic DNA Extraction from Plant Tissue (CTAB Protocol)",
      semester: 3,
      date: "Upcoming Track · Molecular Biology Practical",
      category: "Molecular Biology",
      status: "Upcoming Protocol",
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
        "Homogenize fresh leaf tissue in pre-warmed 2% CTAB buffer and incubate at 65°C for 45 minutes with gentle inversion.",
        "Add equal volume of Chloroform:Isoamyl Alcohol (24:1), emulsify gently, and centrifuge at 12,000 ×g for 10 min at 4°C.",
        "Carefully transfer upper aqueous phase without disturbing the white protein interphase.",
        "Precipitate DNA with ice-cold isopropanol, pellet, wash with 70% ethanol, air-dry, and resuspend in TE buffer.",
      ],
      observedResult:
        "Target benchmark: clean DNA pellet with A260/A280 ≈ 1.80 — will update with my real measured values when executed.",
      keyTakeaway:
        "Gentle inversion instead of aggressive vortexing after lysis keeps long genomic DNA strands intact without shearing.",
      metrics: [
        { label: "Target Ratio", value: "≈ 1.80" },
        { label: "Spin Force", value: "12,000 ×g" },
        { label: "Status", value: "Planned" },
      ],
      accent: "emerald",
    },
    {
      id: "exp-16s-pcr",
      code: "LAB-03.02",
      title: "16S rRNA Gene PCR Amplification & Agarose Gel Verification",
      semester: 3,
      date: "Upcoming Track · Molecular Biology Practical",
      category: "Molecular Biology",
      status: "Upcoming Protocol",
      objective:
        "Amplify the conserved ~1,500 bp bacterial 16S rRNA gene using universal primers (27F / 1492R) and confirm amplicon size by electrophoresis.",
      sample: "Bacterial genomic DNA template (50 ng)",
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
        "Run 32 cycles: 95°C Denaturation → 55°C Annealing → 72°C Extension, followed by final extension at 72°C.",
        "Cast a 1.0% agarose gel with safe stain and load amplicon alongside 1 kb DNA ladder.",
        "Run at 90V for 45 minutes and inspect band fluorescence under UV transilluminator.",
      ],
      observedResult:
        "Target benchmark: sharp ~1.5 kb band with completely clean NTC control lane — ready to log real gel results in Year 2.",
      keyTakeaway:
        "A clean NTC lane is just as important as a bright sample band — it proves amplification came strictly from your template.",
      metrics: [
        { label: "Target Size", value: "~1,500 bp" },
        { label: "Cycles", value: "32×" },
        { label: "Status", value: "Planned" },
      ],
      accent: "violet",
    },
  ] as LabExperiment[],

  competencies: [
    {
      category: "Plant & Animal Lab Foundations (Sem 01)",
      level: "Active Now",
      skills: [
        "Compound Light Microscopy",
        "Plant Tissue Sectioning & Staining",
        "Temporary Wet-Mount Slide Prep",
        "Animal Histology & Specimen ID",
        "Lab Biosafety & Bench Notebook",
      ],
    },
    {
      category: "Core Biotechnology & Communication",
      level: "Building Now",
      skills: [
        "GEB Fundamentals & Central Dogma",
        "Scientific Writing & Reporting",
        "Micropipetting & Measurement Basics",
        "Experimental Observation & Diagrams",
        "Communicative English",
      ],
    },
    {
      category: "Upcoming Molecular & Wet-Lab Track",
      level: "Years 2–3",
      skills: [
        "CTAB & Spin-Column DNA Extraction",
        "PCR Optimization & Thermal Cycling",
        "Agarose Gel Electrophoresis",
        "UV-Vis Spectrophotometry",
        "Aseptic Culturing & Tissue Culture",
      ],
    },
    {
      category: "Dry-Lab & Bioinformatics Track",
      level: "4-Yr Roadmap",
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
