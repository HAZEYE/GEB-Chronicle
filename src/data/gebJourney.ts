export interface TheoryCourse {
  id: string;
  code: string;
  title: string;
  semester: number;
  term: string;
  instructor?: string;
  section?: string;
  summary: string;
  topics: string[];
}

export interface LabCourse {
  id: string;
  code: string;
  title: string;
  semester: number;
  term: string;
  section?: string;
  pairedTheoryCode: string;
  summary: string;
  completedLessons: { title: string; date?: string }[];
}

export type SimulatorKind = "microscope" | "pipette";

export interface LearnedEquipment {
  id: string;
  name: string;
  model: string;
  semester: number;
  simulator: SimulatorKind;
  purpose: string;
  whatILearned: string[];
  sopSteps: string[];
  safetyNotes: string[];
  specs: { label: string; value: string }[];
}

export interface LabWorkLog {
  id: string;
  code: string;
  title: string;
  courseName: string;
  semester: number;
  date: string;
  objective: string;
  sample: string;
  toolsUsed: string[];
  steps: string[];
  outcome: string;
  takeaway: string;
}

/**
 * ============================================================================
 * GEB CHRONICLE — AREFIN RAHMAN (DIU GEB · ID: 263-59-037 · Batch 263-A)
 *
 * STRICTLY REAL PROGRESS ONLY — Nothing future or uncompleted.
 * At the end of each semester, simply append your new courses, labs,
 * equipment learned, and lab work logs to the arrays below and push!
 * ============================================================================
 */
export const gebChronicle = {
  profile: {
    name: "Arefin Rahman",
    siteTitle: "GEB Chronicle",
    initials: "AR",
    studentId: "263-59-037",
    batch: "Batch 263-A",
    currentTerm: "Fall 2026",
    currentSemester: 1,
    department: "Department of Genetic Engineering and Biotechnology",
    faculty: "Faculty of Health & Life Sciences",
    university: "Daffodil International University (DIU)",
    campus: "Daffodil Smart City, Birulia, Savar, Dhaka",
    program: "B.Sc. (Hons.) in Genetic Engineering & Biotechnology (Trimester)",
    headline: "Arefin Rahman — DIU GEB Chronicle.",
    subheadline:
      "Recording my real 4-year undergraduate journey in Genetic Engineering & Biotechnology at Daffodil International University — separated cleanly into Theory Classes, Lab Courses, and Hands-On Lab Experience. Updated at the end of every trimester.",
    email: "arefinrahman45@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/HAZEYE", handle: "github.com/HAZEYE" },
      { label: "Email", href: "mailto:arefinrahman45@gmail.com", handle: "arefinrahman45@gmail.com" },
      {
        label: "DIU GEB",
        href: "https://daffodilvarsity.edu.bd/department/geb",
        handle: "DIU · Dept. of GEB",
      },
    ],
  },

  /** Only trimesters you have started or completed */
  loggedSemesters: [
    {
      number: 1,
      label: "Trimester 01",
      term: "Fall 2026",
      status: "Active" as const,
    },
  ],

  /** 01 — THEORY CLASSES (Real enrolled Fall 2026 courses only) */
  theoryCourses: [
    {
      id: "0512-1101",
      code: "0512-1101",
      title: "Introduction to Genetic Engineering and Biotechnology",
      semester: 1,
      term: "Fall 2026",
      section: "Batch 263-A",
      summary:
        "Core introductory course exploring recombinant DNA principles, biotechnology in medicine, food, agriculture, animal production, and biosafety.",
      topics: [
        "Concept of Genetic Engineering & Biotechnology",
        "Recombinant DNA Technology (Enzymes, Vectors, Host Cells, Genome Editing & Biosafety)",
        "Biotechnology in Medicine (Insulin, Somatotropin, Somatostatin, Interferons)",
        "Biotechnology in Food",
        "Plant & Agricultural Biotechnology (Biofertilizers, Biopesticides, Plant Tissue Culture)",
        "Biotechnology in Animal Production",
      ],
    },
    {
      id: "0512-1103",
      code: "0512-1103",
      title: "Introduction to Animal Sciences",
      semester: 1,
      term: "Fall 2026",
      instructor: "Dr. Md. Mahmudul Islam",
      section: "Batch 263-A",
      summary:
        "Systematic study of animal kingdom classification, comparative anatomy of higher animals, aquatic type species, laboratory animal models, ecology, and major diseases.",
      topics: [
        "Animal Kingdom Classification",
        "Anatomy of Higher Animals",
        "Type Study: Macrobrachium rosenbergii",
        "Type Study: Labeo rohita",
        "Different Animals Used in Laboratory",
        "Animal Ecology, Economic Study & Major Diseases",
      ],
    },
    {
      id: "0512-1105",
      code: "0512-1105",
      title: "Basic Plant Science",
      semester: 1,
      term: "Fall 2026",
      section: "Batch 263-A",
      summary:
        "Foundational botany covering plant cellular organization, tissue systems, external morphology, root and stem anatomy, medicinal plants, and plant diseases.",
      topics: [
        "Plant Cell Structure",
        "Plant Tissue System",
        "External Morphology of Plants",
        "Primary & Secondary Characteristics of Root and Stem",
        "Importance & Applications of Medicinal Plants",
        "Economic Study of Plants & Plant Diseases",
      ],
    },
    {
      id: "ENG101",
      code: "ENG101",
      title: "Communicative English",
      semester: 1,
      term: "Fall 2026",
      section: "Batch 263-A",
      summary:
        "Academic communication, technical grammar, structured paragraph composition, formal application writing, and reading comprehension.",
      topics: [
        "Subject-Verb Agreement",
        "Academic Paragraph Writing",
        "Formal Application Writing",
        "Reading Comprehension Practice",
      ],
    },
  ] as TheoryCourse[],

  /** 02 — LAB COURSES (Real enrolled Fall 2026 lab courses only) */
  labCourses: [
    {
      id: "0512-1104",
      code: "0512-1104",
      title: "Introduction to Animal Sciences Practical",
      semester: 1,
      term: "Fall 2026",
      section: "Batch 263-A",
      pairedTheoryCode: "0512-1103",
      summary:
        "Hands-on practical companion to Introduction to Animal Sciences covering ruminant digestive anatomy, external morphology of vertebrates and invertebrates, and animal habitats.",
      completedLessons: [
        { title: "Lesson 1: Ruminant Digestive System", date: "12 Oct 2026" },
        {
          title: "Lesson 2: Vertebrate and Invertebrate External Morphology",
          date: "11 Nov 2026",
        },
        { title: "Lesson 3: Animal Habitats and Its Types", date: "25 Nov 2026" },
      ],
    },
    {
      id: "0512-1106",
      code: "0512-1106",
      title: "Basic Plant Science with Practical",
      semester: 1,
      term: "Fall 2026",
      section: "263-A1 & 263-A2",
      pairedTheoryCode: "0512-1105",
      summary:
        "Practical laboratory sessions exploring plant cell & tissue anatomy, external morphology, and primary/secondary characteristics of plant roots and stems.",
      completedLessons: [
        {
          title: "Plant Cell, Tissue System & Slide Observation Basics",
          date: "Fall 2026",
        },
        {
          title: "Primary & Secondary Root and Stem Characteristics",
          date: "Fall 2026",
        },
      ],
    },
  ] as LabCourse[],

  /** 03A — HANDS-ON LAB WORK & EXPERIENCE (Semester 01 real work only) */
  labWorkLogs: [
    {
      id: "log-ruminant-morphology",
      code: "0512-1104 · EXP 01",
      title: "Ruminant Digestive System & Vertebrate / Invertebrate Morphology",
      courseName: "Introduction to Animal Sciences Practical",
      semester: 1,
      date: "Oct – Nov 2026",
      objective:
        "Study the functional chambers of the ruminant digestive tract and compare external morphological traits across invertebrate and vertebrate groups.",
      sample: "Comparative anatomical models & vertebrate/invertebrate lab specimens",
      toolsUsed: ["Compound Light Microscope", "Observation Tray", "Lab Practical Notebook"],
      steps: [
        "Examined the four stomach compartments (rumen, reticulum, omasum, abomasum) and microbial fermentation role in ruminants.",
        "Compared diagnostic external features including body symmetry, segmentation, appendages, scales, and exoskeletons.",
        "Mapped observed morphological traits to terrestrial, freshwater, and marine habitats.",
      ],
      outcome:
        "Completed labeled morphological diagrams and comparative classification notes for Lessons 1–3.",
      takeaway:
        "External anatomy directly reflects habitat adaptation and digestive physiology across animal phyla.",
    },
    {
      id: "log-plant-anatomy",
      code: "0512-1106 · EXP 02",
      title: "Plant Tissue Systems & Root / Stem Primary & Secondary Anatomy",
      courseName: "Basic Plant Science with Practical",
      semester: 1,
      date: "Fall 2026",
      objective:
        "Observe plant cell walls, vascular bundles, and anatomical differences between primary and secondary growth in plant roots and stems.",
      sample: "Monocot & dicot root, stem, and leaf tissue sections",
      toolsUsed: ["Compound Light Microscope", "Glass Slides & Coverslips", "Staining Reagents"],
      steps: [
        "Prepared clean thin sections of plant stem and root specimens in distilled water.",
        "Mounted sections carefully under a coverslip at a 45° angle to prevent trapped air bubbles.",
        "Focused progressively from 4× scanning power up to 40× high-dry objective to inspect epidermis, cortex, xylem, and phloem.",
      ],
      outcome:
        "Identified vascular bundle patterns and distinguished primary vs. secondary anatomical features under light microscopy.",
      takeaway:
        "Thin, even sectioning and proper condenser diaphragm contrast are the key to sharp plant tissue microscopy.",
    },
    {
      id: "log-type-studies",
      code: "0512-1103 · EXP 03",
      title: "Aquatic Type Studies (M. rosenbergii & L. rohita) & Lab Animal Overview",
      courseName: "Introduction to Animal Sciences",
      semester: 1,
      date: "Fall 2026",
      objective:
        "Document anatomical characteristics of Macrobrachium rosenbergii and Labeo rohita and understand ethical uses of laboratory animals in life sciences.",
      sample: "Taxonomic specimen references & laboratory animal guidelines",
      toolsUsed: ["Taxonomic Keys", "Lab Practical Notebook"],
      steps: [
        "Analyzed arthropod body plan and economic aquaculture value of Macrobrachium rosenbergii.",
        "Studied bony fish morphology, respiratory gills, and internal organization of Labeo rohita.",
        "Reviewed laboratory animal classifications and ethical standards for biomedical and genetic research.",
      ],
      outcome:
        "Built structured comparative study sheets covering external/internal anatomy and laboratory animal ethics.",
      takeaway:
        "Understanding whole-organism biology and lab ethics is the foundation before entering molecular genetics labs.",
    },
  ] as LabWorkLog[],

  /** 03B — LAB EQUIPMENT LEARNED SO FAR (Strictly Semester 01 instruments) */
  equipmentLearned: [
    {
      id: "compound-microscope",
      name: "Binocular Compound Light Microscope",
      model: "LED Illumination · 40× to 1000×",
      semester: 1,
      simulator: "microscope",
      purpose:
        "Primary optical instrument used in Plant Science and Animal Sciences practicals to inspect plant cells, tissue systems, and stained microscopic slides.",
      whatILearned: [
        "Always start with the 4× objective and coarse focus, then switch to 10× and 40× using ONLY the fine focus knob.",
        "Adjusting the iris diaphragm improves contrast on translucent plant sections better than maxing lamp brightness.",
        "Clean lenses strictly with lens paper and return the turret to 4× before powering off.",
      ],
      sopSteps: [
        "Clean stage and eyepiece with lens paper, mount slide securely, and rotate to 4× scanning objective.",
        "Bring specimen into focus with the coarse knob and center the target tissue.",
        "Rotate to 10× and 40× using fine focus only; adjust iris diaphragm for crisp cell-wall contrast.",
        "Lower the stage, remove slide safely, return to 4× objective, and switch off illumination.",
      ],
      safetyNotes: [
        "Never turn the coarse focus knob under 40× or 100× lenses — risk of cracking the slide or scratching the objective.",
        "Carry the microscope with both hands supporting the arm and base.",
      ],
      specs: [
        { label: "Total Mag", value: "40× – 1000×" },
        { label: "Eyepiece", value: "10× Widefield" },
        { label: "Used In", value: "Tri 01 Labs" },
      ],
    },
    {
      id: "micropipettes",
      name: "Precision Micropipettes (Introductory Handling)",
      model: "P20 · P200 · P1000 Volume Range",
      semester: 1,
      simulator: "pipette",
      purpose:
        "Core biotechnology liquid-handling tool for measuring accurate microliter volumes of stains, water, and laboratory solutions.",
      whatILearned: [
        "Press to the first stop to aspirate the exact set volume, and push to the second stop only when dispensing.",
        "Never dial a pipette outside its rated min/max window to preserve calibration accuracy.",
        "Keep the pipette vertical during aspiration and never lay it flat with liquid in the tip.",
      ],
      sopSteps: [
        "Choose the matching pipette model (P20, P200, or P1000) for the target microliter volume.",
        "Attach a clean tip, depress to the FIRST stop vertically, and draw liquid smoothly.",
        "Dispense against the tube wall pressing through FIRST to SECOND stop, then eject tip cleanly.",
      ],
      safetyNotes: [
        "Never invert a loaded pipette — liquid entering the shaft damages internal seals.",
        "Return pipettes upright to the stand after bench work.",
      ],
      specs: [
        { label: "Range", value: "2 µL – 1000 µL" },
        { label: "Stops", value: "1st & 2nd" },
        { label: "Used In", value: "Tri 01 Intro" },
      ],
    },
  ] as LearnedEquipment[],
};
