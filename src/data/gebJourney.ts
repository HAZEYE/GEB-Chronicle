export interface TheoryCourse {
  id: string;
  code: string;
  title: string;
  semester: number;
  term: string;
  instructor: string;
  section?: string;
  credits?: string;
  grade?: string;
  gradePoint?: string;
  summary: string;
  topics: string[];
}

export interface LabCourse {
  id: string;
  code: string;
  title: string;
  semester: number;
  term: string;
  instructor: string;
  section?: string;
  credits?: string;
  grade?: string;
  gradePoint?: string;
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

export interface CvData {
  tagline: string;
  highlights: string[];
  phone: string;
  email: string;
  location: string;
  nationality: string;
  dateOfBirth: string;
  professionalProfile: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    result: string;
    details?: string;
  }[];
  workExperience: {
    role: string;
    organization: string;
    period: string;
    bullets: string[];
  }[];
  leadership: {
    role: string;
    organization: string;
    period: string;
    description: string;
  }[];
  certifiedProjects: {
    title: string;
    badge: string;
    description: string;
  }[];
  technicalSkills: {
    name: string;
    level: string;
    percent: number;
  }[];
  skillTags: string[];
  languages: {
    name: string;
    level: string;
    percent: number;
  }[];
  interests: string[];
}

/**
 * ============================================================================
 * GEB CHRONICLE — AREFIN RAHMAN (DIU GEB · ID: 263-59-037 · Batch 263-A)
 *
 * STRICTLY REAL PROGRESS ONLY — Nothing future or uncompleted.
 * At the end of each semester, append your new courses, labs, equipment,
 * and lab work logs below and push to GitHub.
 * ============================================================================
 */
export const gebChronicle = {
  profile: {
    name: "Arefin Rahman",
    siteTitle: "GEB Chronicle",
    initials: "AR",
    studentId: "263-59-037",
    officialStudentId: "02426303051037",
    batch: "Batch 6 · 263-A",
    currentTerm: "Fall 2026",
    currentSemester: 1,
    latestSgpa: "3.65",
    publishedCredits: "10.00",
    department: "Department of Genetic Engineering and Biotechnology",
    faculty: "Faculty of Health & Life Sciences",
    university: "Daffodil International University (DIU)",
    campus: "Daffodil Smart City, Birulia, Savar, Dhaka",
    program: "B.Sc. (Hons.) in Genetic Engineering & Biotechnology (Trisemester)",
    headline: "Arefin Rahman — DIU GEB Chronicle.",
    subheadline:
      "Recording my real 4-year undergraduate journey in Genetic Engineering & Biotechnology at Daffodil International University — separated cleanly into Theory Classes, Lab Courses, Hands-On Lab Experience, and Curriculum Vitae. Updated at the end of every semester.",
    email: "arefinrahman45@gmail.com",
    phone: "+880 1312-646964",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/AR.99.Arif", handle: "fb.com/AR.99.Arif" },
      { label: "Instagram", href: "https://www.instagram.com/arefin_._/", handle: "@arefin_._" },
      { label: "GitHub", href: "https://github.com/HAZEYE", handle: "github.com/HAZEYE" },
      { label: "Email", href: "mailto:arefinrahman45@gmail.com", handle: "arefinrahman45@gmail.com" },
      {
        label: "DIU GEB",
        href: "https://daffodilvarsity.edu.bd/department/geb",
        handle: "DIU · Dept. of GEB",
      },
    ],
  },

  loggedSemesters: [
    {
      number: 1,
      label: "Semester 01",
      term: "Fall 2026",
      sgpa: "3.65",
      totalCredits: "10.00",
      status: "Completed" as const,
    },
  ],

  /** 01 — THEORY CLASSES (Real Fall 2026 enrolled courses + course teachers) */
  theoryCourses: [
    {
      id: "0512-1101",
      code: "0512-1101",
      title: "Introduction to Genetic Engineering and Biotechnology",
      semester: 1,
      term: "Fall 2026",
      instructor: "Prof. Dr. Khondoker Moazzem Hossain",
      section: "Batch 263-A",
      credits: "2.00",
      grade: "B",
      gradePoint: "3.00",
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
      credits: "3.00",
      grade: "A",
      gradePoint: "3.75",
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
      instructor: "Sourav Biswas Nayan",
      section: "Batch 263-A",
      credits: "3.00",
      grade: "A+",
      gradePoint: "4.00",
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
      instructor: "Shabnam Mustari Lia",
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

  /** 02 — LAB COURSES (Real Fall 2026 lab courses + course teachers + grades) */
  labCourses: [
    {
      id: "0512-1104",
      code: "0512-1104",
      title: "Introduction to Animal Sciences Practical",
      semester: 1,
      term: "Fall 2026",
      instructor: "Asfia Ruhama",
      section: "Batch 263-A",
      credits: "1.00",
      grade: "A-",
      gradePoint: "3.50",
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
      title: "Basic Plant Science Practical",
      semester: 1,
      term: "Fall 2026",
      instructor: "Dr. Md. Mahmudul Islam",
      section: "263-A1 & 263-A2",
      credits: "1.00",
      grade: "A",
      gradePoint: "3.75",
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
        { label: "Used In", value: "Semester 01" },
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
        { label: "Used In", value: "Semester 01" },
      ],
    },
  ] as LearnedEquipment[],

  /** 04 — DIRECT CURRICULUM VITAE (Embedded directly on site — zero Drive link) */
  cv: {
    tagline: "Undergraduate Student · Genetic Engineering & Biotechnology",
    highlights: [
      "Biotechnology",
      "Python & Java",
      "Digital PR & Media",
      "BNCC & Club Leadership",
    ],
    phone: "+880 1312-646964",
    email: "arefinrahman45@gmail.com",
    location: "Dhaka, Bangladesh",
    nationality: "Bangladeshi",
    dateOfBirth: "27 April 2004",
    professionalProfile:
      "Driven first-year undergraduate pursuing a B.Sc. in Genetic Engineering and Biotechnology at Daffodil International University. Pairs a strong scientific academic record with hands-on skills in computing, Python, Java, and AI-assisted development. Brings proven leadership as a BNCC Platoon Commander and Photography Club Ex-President, alongside practical experience in digital PR, customer sales, and social media management, plus certified school-level engineering innovations.",
    education: [
      {
        degree: "B.Sc. (Hon's) in Genetic Engineering and Biotechnology",
        institution: "Daffodil International University (DIU), Dhaka",
        period: "Fall 2026 · Batch 6",
        result: "SGPA: 3.65 / 4.00",
        details:
          "Focusing on molecular biology, genetics, and biotechnology integrated with modern computational skills.",
      },
      {
        degree: "Higher Secondary Certificate (HSC) — Science",
        institution: "Bangladesh International School & College (BISC), Nirjhor Cantonment",
        period: "2024",
        result: "GPA: 4.85 / 5.00",
      },
      {
        degree: "Secondary School Certificate (SSC) — Science",
        institution: "South Point School and College, Dhaka",
        period: "2022",
        result: "GPA: 5.00 / 5.00",
      },
    ],
    workExperience: [
      {
        role: "Social Media Manager",
        organization: "Exhaust Mania",
        period: "2023",
        bullets: [
          "Managed official social media channels, overseeing content scheduling, audience engagement, and brand consistency.",
          "Planned digital campaigns and interactive posts to grow community reach and maintain active follower engagement.",
        ],
      },
      {
        role: "Digital Platforms Manager",
        organization: "Atika Foods",
        period: "2021 – 2022",
        bullets: [
          "Led digital public relations (PR) management across online channels to strengthen brand reputation and customer trust.",
          "Handled customer sales services, responding promptly to inquiries, coordinating orders, and ensuring client satisfaction.",
        ],
      },
    ],
    leadership: [
      {
        role: "Platoon Commander & Drummer",
        organization: "BNCC · BISC Nirjhor",
        period: "2024",
        description:
          "Commanded platoon drills and performed ceremonial percussion during formal parades, building discipline, coordination, and unit leadership.",
      },
      {
        role: "Ex-President",
        organization: "Photography Club · BISC Nirjhor",
        period: "BISC",
        description:
          "Led club operations, organized creative student initiatives, and fostered visual storytelling and event coverage across campus.",
      },
    ],
    certifiedProjects: [
      {
        title: "Functional Drone Prototype",
        badge: "Certified · School Level",
        description:
          "Designed and assembled a working drone model applying aerodynamics, electronics integration, and hands-on troubleshooting.",
      },
      {
        title: "Compact DIY Vacuum Cleaner Machine",
        badge: "Certified · School Level",
        description:
          "Engineered a functional miniature vacuum cleaner demonstrating applied airflow mechanics and resourceful hardware prototyping.",
      },
      {
        title: "Mirpur Urban Sewage System Model",
        badge: "Certified · School Level",
        description:
          "Built a scaled civic-engineering drainage model proposing structured urban sewage management solutions for the Mirpur area.",
      },
    ],
    technicalSkills: [
      { name: "Computer Proficiency", level: "Advanced", percent: 92 },
      { name: "AI-Assisted Development", level: "Proficient", percent: 84 },
      { name: "Digital PR & Social Media", level: "Experienced", percent: 82 },
      { name: "Python Programming", level: "Intermediate", percent: 70 },
      { name: "Java Programming", level: "Intermediate", percent: 68 },
    ],
    skillTags: ["Team Leadership", "Customer Sales", "Rapid Prototyping", "Photography"],
    languages: [
      { name: "Bangla", level: "Native", percent: 100 },
      { name: "English", level: "Proficient", percent: 88 },
      { name: "Hindi", level: "Conversational", percent: 70 },
      { name: "Japanese", level: "Learning (Duolingo)", percent: 28 },
    ],
    interests: ["Travel & Exploration", "Cinema & Series", "Culinary Discovery"],
  } as CvData,
};
