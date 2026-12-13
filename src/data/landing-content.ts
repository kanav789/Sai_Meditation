import type {
  DesireDomain,
  DiagnosticCheckpoint,
  FailureMode,
  FaqItem,
  IndicatorItem,
  NineDayStep,
  PillarData,
  PrescriptionLayer,
  ProgramPhase,
  ReportSectionItem,
  ScanInputRow,
  WitnessRow
} from "@/types/sai";

export const SITE_META = {
  brand: "SAI Meditation",
  systemName: "The Supreme Alternative Intensity System",
  eyebrow: "The Scan-Based, Personalized, 108-Day Metaphysical Technology",
  heroHeadlineMain: "One Desire. 108 Days.",
  heroHeadlineAccent: "A Personalized Technology for Fulfilment.",
  heroSubheadline:
    "The world's first scan-based metaphysical system that combines Indian, Chinese, and Japanese spiritual sciences — built entirely around one desire you choose, and your unique cosmic blueprint.",
  heroCta: "👉 Begin Your SAI Scan — Select Your Desire",
  heroSupporting:
    "Not another course. Not another affirmation. A precise, personalized 108-day protocol engineered for your karma, your names, your aura, your numbers, and your timing.",
  formula:
    "SAI = |Pure Heart Chakra + Golden Vijnanamaya Kosha| × Triple Witness Resonance × 7 Seconds",
  seoKeywords: [
    "SAI Meditation",
    "wish fulfilment program",
    "personalized 108-day program",
    "scan-based metaphysical technology",
    "Indian Chinese Japanese spiritual sciences",
    "Heart Chakra activation",
    "Vijnanamaya Kosha",
    "Triple Witness",
    "Narada",
    "Tao",
    "Kami",
    "Kaizen",
    "Shokunin",
    "Wabi-Sabi",
    "Ikigai",
    "Wu Wei",
    "I Ching",
    "Qi",
    "neutrino",
    "quantum entanglement",
    "aura reading",
    "name trigonometry",
    "Vedic astrology",
    "numerology",
    "karma aspects",
    "desire fulfilment",
    "money manifestation",
    "love manifestation",
    "career success",
    "spiritual growth"
  ]
} as const;

export const NAV_LINKS = [
  { label: "About SAI", href: "#about-sai" },
  { label: "The Three Pillars", href: "#three-pillars" },
  { label: "The Scan Report", href: "#scan-report" },
  { label: "The 12 Desires", href: "#twelve-desires" },
  { label: "The 108-Day Program", href: "#program-108" },
  { label: "FAQ", href: "#faq" }
] as const;

export const PROBLEM_CONTENT = {
  headline: "Why Nothing You've Tried Has Worked",
  lead: "You have prayed. You have visualized. You have written affirmations, attended workshops, bought courses, chanted mantras until your voice grew tired.",
  secondary:
    "And yet — the money did not flow. The relationship did not heal. The promotion did not come. The peace did not arrive.",
  truthLabel: "Here is the truth no one has told you:",
  truthStatement: "You were using a generic method for a personal problem.",
  reasons: [
    "Every wish you carry is unique.",
    "Your karma is unique.",
    "Your birth chart is unique.",
    "Your names carry a geometry no one else shares.",
    "Your aura holds blockages that only your photograph can reveal.",
    "Your timing is written in your numbers."
  ],
  closingMuted: "Generic methods fail because they are not built for you.",
  closingStrong:
    "SAI Meditation is the first system that builds the protocol around your one desire — and your unique cosmic signature."
} as const;

export const SOLUTION_STEPS = [
  {
    number: "01",
    title: "Select One Desire",
    description: "You select ONE desire from twelve life domains."
  },
  {
    number: "02",
    title: "Provide Five Cosmic Inputs",
    description:
      "You provide five cosmic inputs — your birth details, your names (own, mother's, father's, ancestral), a recent photograph, and your birth date."
  },
  {
    number: "03",
    title: "Generate SAI Scan Report",
    description:
      "The SAI Scan Report is generated — a personalized diagnostic that reveals exactly why your desire is blocked, what karma is involved, when the optimal timing opens, and which specific practices will fulfil it."
  },
  {
    number: "04",
    title: "Build Custom 108-Day Program",
    description:
      "Your custom 108-day program is built — combining Indian, Chinese, and Japanese spiritual sciences, tailored to your Scan Report."
  },
  {
    number: "05",
    title: "Complete 108 Days",
    description: "You complete 108 days. The desire materializes.",
    highlight: true
  }
] as const;

export const THREE_PILLARS: readonly PillarData[] = [
  {
    id: "india",
    emoji: "🕉️",
    tag: "Pillar I",
    title: "INDIA — The Mechanism",
    subtitle: "The science of mind and consciousness",
    items: [
      "Neutrino–Narada witness",
      "Heart Chakra (Anahata) transmitter",
      "Vijnanamaya Kosha carrier",
      "The Seven-Second Rule"
    ],
    footerLead: "India provides the variables — ",
    footerEmphasis: "what transmits.",
    imageSrc: "/images/pillar-india.avif",
    imageAlt:
      "Sacred golden 12-petaled Heart Chakra lotus geometry suspended in obsidian indigo starlight representing India's Mechanism"
  },
  {
    id: "china",
    emoji: "☯️",
    tag: "Pillar II",
    title: "CHINA — The Flow",
    subtitle: "The science of effortless action and natural order",
    items: [
      "Wu Wei (effortless action)",
      "I Ching (dynamic systems)",
      "Qi (resonance energy)",
      "The Tao (flow witness)",
      "Art of War (strategic positioning)"
    ],
    footerLead: "China provides the operator — ",
    footerEmphasis: "the flow that multiplies, not adds.",
    imageSrc: "/images/pillar-china.avif",
    imageAlt:
      "Luminous celadon jade and gold silk-like mist currents flowing through dark cosmic slate representing China's Wu Wei Flow"
  },
  {
    id: "japan",
    emoji: "🗾",
    tag: "Pillar III",
    title: "JAPAN — The Practice",
    subtitle: "The science of craft, improvement, and lineage",
    items: [
      "Kaizen (continuous improvement)",
      "Shokunin (artisan spirit)",
      "Wabi-Sabi (beauty in imperfection)",
      "Ikigai (reason for being)",
      "Kami & Ancestors (lineage witness)"
    ],
    footerLead: "Japan provides the constant — ",
    footerEmphasis: "the practice that makes the formula repeatable.",
    imageSrc: "/images/pillar-japan.avif",
    imageAlt:
      "Minimalist brushed warm-gold Zen Enso circle over dark charcoal texture representing Japan's Kaizen and Shokunin Practice"
  }
];

export const TRIPLE_WITNESS_ROWS: readonly WitnessRow[] = [
  {
    witness: "Narada Muni",
    civilization: "India",
    pillarId: "india",
    functionText:
      "Conscious witness — sees the Heart Chakra, recognizes the golden Vijnanamaya Kosha, seals the wish"
  },
  {
    witness: "The Tao",
    civilization: "China",
    pillarId: "china",
    functionText:
      "Flow witness — ensures the wish is tuned without forcing, moves with natural order, prevents distortion"
  },
  {
    witness: "Kami / Ancestors",
    civilization: "Japan",
    pillarId: "japan",
    functionText:
      "Lineage witness — connects the wish to lineage, ensures humility, grounds practice in gratitude and craft"
  }
];

export const SCAN_INPUTS: readonly ScanInputRow[] = [
  {
    input: "1. Astrology",
    reveals:
      "Planetary positions at birth, karmic patterns, timing windows, strengths and blockages for your chosen desire"
  },
  {
    input: "2. Name Trigonometry",
    reveals:
      "How your names (own, mother's, father's, ancestral) create geometric patterns that affect the energy field around your desire"
  },
  {
    input: "3. Aura Reading",
    reveals:
      "Your current energy state, chakra imbalances, blockages, and strengths — read from your photograph"
  },
  {
    input: "4. Numerology",
    reveals:
      "Your core numbers (life path, destiny, soul urge), compatibility with your desire, timing cycles"
  },
  {
    input: "5. Karma Aspects",
    reveals:
      "Past-life patterns, ancestral karma, karmic debts and credits affecting your desire"
  }
];

export const REPORT_SECTIONS: readonly ReportSectionItem[] = [
  {
    number: "01",
    title: "Desire Analysis",
    description: "Your current relationship to this desire"
  },
  {
    number: "02",
    title: "Astrological Analysis",
    description: "What your birth chart says about this desire"
  },
  {
    number: "03",
    title: "Name Trigonometry",
    description: "How your names affect this desire"
  },
  {
    number: "04",
    title: "Aura Reading",
    description: "What your photograph reveals about your energy state"
  },
  {
    number: "05",
    title: "Numerology",
    description: "Your core numbers and their interaction with this desire"
  },
  {
    number: "06",
    title: "Karma Aspects",
    description: "What past-life or ancestral karma is blocking or supporting this desire"
  },
  {
    number: "07",
    title: "Timing Analysis",
    description: "When is the optimal window for this desire to materialize"
  },
  {
    number: "08",
    title: "Prescription",
    description:
      "The specific Indian, Chinese, and Japanese practices that will fulfil this desire for you",
    highlight: true
  }
];

export const PRESCRIPTION_LAYERS: readonly PrescriptionLayer[] = [
  {
    badge: "Layer 1",
    pillarId: "india",
    title: "The Indian Layer (Mechanism)",
    items: [
      "Which Heart Chakra blockages need clearing for this desire",
      "Which Vijnanamaya Kosha practices align this desire with truth",
      "How your names affect this desire",
      "When the 7-second seal should be done"
    ]
  },
  {
    badge: "Layer 2",
    pillarId: "china",
    title: "The Chinese Layer (Flow)",
    items: [
      "Which Wu Wei practices suit this desire",
      "When to act and when to wait (I Ching timing)",
      "What Qi practices balance your aura reading"
    ]
  },
  {
    badge: "Layer 3",
    pillarId: "japan",
    title: "The Japanese Layer (Practice)",
    items: [
      "Which Kaizen/Shokunin practices suit this desire",
      "Which Kami/ancestral practices heal the karmic pattern",
      "Which Ikigai practices align this desire with life purpose"
    ]
  }
];

export const TWELVE_DESIRES: readonly DesireDomain[] = [
  {
    id: 1,
    desire: "Money and Wealth",
    promise: "More money, financial freedom, wealth accumulation",
    programName: "The Wealth 108"
  },
  {
    id: 2,
    desire: "Health and Vitality",
    promise: "Physical health, energy, healing, vitality",
    programName: "The Vitality 108"
  },
  {
    id: 3,
    desire: "Love and Relationships",
    promise: "Partner, marriage, family love, relationship harmony",
    programName: "The Love 108"
  },
  {
    id: 4,
    desire: "Career and Job Success",
    promise: "Promotion, job, career clarity, professional growth",
    programName: "The Career 108"
  },
  {
    id: 5,
    desire: "Power and Influence",
    promise: "Recognition, authority, respect, influence",
    programName: "The Influence 108"
  },
  {
    id: 6,
    desire: "Family and Lineage",
    promise: "Family harmony, ancestral healing, lineage blessings",
    programName: "The Family 108"
  },
  {
    id: 7,
    desire: "Peace and Bliss",
    promise: "Anxiety relief, inner peace, happiness, bliss",
    programName: "The Peace 108"
  },
  {
    id: 8,
    desire: "Divine and Spirituality",
    promise: "Spiritual growth, connection to God, enlightenment",
    programName: "The Divine 108"
  },
  {
    id: 9,
    desire: "Creativity and Innovation",
    promise: "New ideas, creative breakthroughs, innovation",
    programName: "The Creative 108"
  },
  {
    id: 10,
    desire: "Travel and Exploration",
    promise: "Travel, new experiences, adventure, exploration",
    programName: "The Travel 108"
  },
  {
    id: 11,
    desire: "Service and Philanthropy",
    promise: "Purpose through giving, contribution, service",
    programName: "The Service 108"
  },
  {
    id: 12,
    desire: "Destiny and Life Purpose",
    promise: "Finding your true path, calling, life purpose",
    programName: "The Purpose 108"
  }
];

export const FOUR_PHASES: readonly ProgramPhase[] = [
  {
    phase: "Phase 1",
    days: "1–27",
    name: "Clearing",
    description:
      "Clear the specific blocks to your chosen desire (Indian purification + Chinese flow + Japanese grounding)"
  },
  {
    phase: "Phase 2",
    days: "28–54",
    name: "Alignment",
    description:
      "Align your desire with truth using prescribed practices (Indian alignment + Chinese timing + Japanese craft)"
  },
  {
    phase: "Phase 3",
    days: "55–81",
    name: "Activation",
    description:
      "State the wish, seal it, activate the practices (Indian seal + Chinese Wu Wei + Japanese Kaizen)"
  },
  {
    phase: "Phase 4",
    days: "82–108",
    name: "Materialization",
    description:
      "Hold, track, adjust, receive (Indian witnessing + Chinese flow + Japanese gratitude)"
  }
];

export const NINE_DAY_CYCLE: readonly NineDayStep[] = [
  { day: "Day 1", name: "The Truth", action: "Understand what this desire actually requires" },
  { day: "Day 2", name: "The Audit", action: "Assess where you are right now" },
  { day: "Day 3", name: "The Clear", action: "Remove what blocks this desire (Heart Chakra work)" },
  { day: "Day 4", name: "The Align", action: "Get your inner state right (Vijnanamaya Kosha work)" },
  { day: "Day 5", name: "The Ask", action: "State the wish correctly" },
  { day: "Day 6", name: "The Lock", action: "The 7-second seal" },
  { day: "Day 7", name: "The Move", action: "Take effortless action (Wu Wei)" },
  { day: "Day 8", name: "The Build", action: "Daily practice and improvement (Kaizen)" },
  { day: "Day 9", name: "The Check", action: "Is it working? + failure fix" }
];

export const FAILURE_MODES: readonly FailureMode[] = [
  {
    id: 1,
    mode: "Impure Signal",
    meaning: "Your Heart Chakra is distorted — the wish is being sent through noise"
  },
  {
    id: 2,
    mode: "Misaligned Wish",
    meaning:
      "The wish is fantasy, not truth-aligned — it cannot materialize because it is not real"
  },
  {
    id: 3,
    mode: "Forced Timing",
    meaning: "You are forcing the wish before the natural window opens"
  },
  {
    id: 4,
    mode: "Missing Witness",
    meaning: "One or more of the Triple Witnesses has not been invoked correctly"
  },
  {
    id: 5,
    mode: "Incomplete Seal",
    meaning: "The 7-second hold was not complete — the wish was not fully sealed"
  }
];

export const DIAGNOSTIC_CHECKPOINTS: readonly DiagnosticCheckpoint[] = [
  {
    checkpoint: "Day 30",
    ifWorking: "Leading indicators present (synchronicities, opportunities, shifts)",
    ifNotWorking: "Run failure diagnostic. Identify failure mode. Apply fix."
  },
  {
    checkpoint: "Day 60",
    ifWorking: "Partial materialization or strong leading indicators",
    ifNotWorking: "Run failure diagnostic. Consider adjusting the wish."
  },
  {
    checkpoint: "Day 90",
    ifWorking: "Clear materialization or near-materialization",
    ifNotWorking:
      "Run failure diagnostic. Consider whether the wish needs to be released and re-chosen."
  }
];

export const LEADING_INDICATORS: readonly IndicatorItem[] = [
  { label: "Synchronicities", description: "Meaningful coincidences related to your desire" },
  { label: "Opportunities", description: "Unexpected openings, invitations, chances" },
  { label: "People", description: "New people appearing who can help" },
  { label: "Dreams", description: "Dreams related to your desire" },
  { label: "Bodily sensations", description: "Shifts in energy, lightness, warmth" },
  { label: "Emotional shifts", description: "More peace, excitement, certainty" }
];

export const LAGGING_INDICATORS: readonly IndicatorItem[] = [
  { label: "Money", description: "Increased income, new opportunities, financial freedom" },
  { label: "Health", description: "Improved test results, more energy, healing" },
  { label: "Love", description: "New partner, improved relationship, marriage" },
  { label: "Career", description: "Promotion, new job, career clarity" },
  { label: "Power", description: "Recognition, authority, respect" },
  { label: "Family", description: "Harmony, healing, ancestral blessings" },
  { label: "Peace", description: "Reduced anxiety, inner calm, happiness" },
  { label: "Divine", description: "Spiritual experiences, connection, enlightenment" },
  { label: "Creativity", description: "New ideas, breakthroughs, innovation" },
  { label: "Travel", description: "Actual travel, new experiences" },
  { label: "Service", description: "Opportunities to give, contribution" },
  { label: "Purpose", description: "Clarity, calling, direction" }
];

export const TRACK_COMPONENTS: readonly IndicatorItem[] = [
  { label: "The Specific Desire Analysis", description: "what this desire actually requires" },
  { label: "The Specific Purification", description: "Heart Chakra work for this desire" },
  { label: "The Specific Alignment", description: "Vijnanamaya Kosha work for this desire" },
  { label: "The Specific Wish-Statement", description: "how to state the wish for this desire" },
  { label: "The Specific 7-Second Seal", description: "the seal for this desire" },
  { label: "The Specific Daily Practice", description: "what to do each day for this desire" },
  { label: "The Specific Proof-Check", description: "how to know it's working" },
  { label: "The Specific Failure Fix", description: "what to do when it's not working" }
];

export const NOT_CLAIMED = [
  "Instant wealth without effort",
  "A guaranteed soulmate by a fixed date",
  "That you will never face difficulty",
  "A replacement for medical, financial, or professional advice"
] as const;

export const CLAIMED_AND_BACKED = [
  "The first complete, integrated framework uniting India, China, and Japan",
  "A personalized diagnostic — the SAI Scan Report — built from five cosmic inputs",
  "A custom 108-day protocol built exclusively for your one chosen desire",
  "Testable — with clear diagnostics for Heart Chakra purity, Vijnanamaya clarity, and desire-specific tracking",
  "Repeatable — a daily practice you can measure over 30, 60, and 90 days",
  "Grounded — in both ancient wisdom and modern physics, from neutrino science to quantum entanglement"
] as const;

export const FOR_YOU_IF = [
  "You have one specific desire you are ready to commit to for 108 days",
  "You are willing to provide your birth details, names, and photograph for the Scan Report",
  "You are ready to practice 27 minutes per day for 108 days",
  "You want a personalized protocol, not a generic course",
  "You are open to Indian, Chinese, and Japanese spiritual sciences",
  "You want measurable results — not vague promises"
] as const;

export const NOT_FOR_YOU_IF = [
  "You want instant results without practice",
  "You are unwilling to commit to 108 days",
  "You want a generic, one-size-fits-all program",
  "You are looking for a replacement for medical or professional advice",
  "You are not ready to choose one desire and focus on it"
] as const;

export const PROMISE_GAINS: readonly IndicatorItem[] = [
  { label: "A purified Heart Chakra", description: "the transmitter cleared of distortion" },
  { label: "A golden Vijnanamaya Kosha", description: "the carrier aligned with truth" },
  { label: "A recognized wish", description: "witnessed by Narada, the Tao, and the Kami" },
  { label: "A sealed intention", description: "held for 7 seconds, released with grace" },
  { label: "A daily practice", description: "27 minutes of Kaizen, Shokunin, and Ikigai" },
  {
    label: "A measurable result",
    description: "leading indicators, lagging indicators, and actual materialization"
  },
  {
    label: "A complete operating system for future desires",
    description: "because SAI is a craft you keep for life"
  }
];

export const REGISTRATION_SEQUENCE = [
  "You select your one desire from the twelve life domains",
  "You provide your cosmic inputs — birth details, names, photograph",
  "You answer 11 intake questions — specific to your chosen desire",
  "Your SAI Scan Report is generated — personalized for you",
  "Your custom 108-day program is built — combining Indian, Chinese, and Japanese practices",
  "You begin your 108-day journey — with daily practice, weekly reviews, and the 30-60-90 diagnostic"
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "How long does the SAI Scan Report take to generate?",
    answer:
      "Your Scan Report is generated within 48–72 hours of receiving your complete inputs (birth details, names, photograph, and 11 intake answers)."
  },
  {
    question: "Can I change my desire after registering?",
    answer:
      "Your desire is locked for the 108-day program. However, at the 30-60-90 diagnostic checkpoints, if the desire needs to be adjusted, your SAI guide will work with you."
  },
  {
    question: "What if I miss a day of practice?",
    answer:
      "The 9-day micro-structure allows flexibility. If you miss a day, you simply continue from where you left off. The Kaizen principle — continuous improvement — means consistency matters more than perfection."
  },
  {
    question: "Is SAI a religion?",
    answer:
      "No. SAI is a technology — a precise protocol combining Indian, Chinese, and Japanese spiritual sciences. It does not require belief in any deity, though it invokes the Triple Witness as functions of consciousness."
  },
  {
    question: "Do I need prior experience with meditation?",
    answer:
      "No. SAI is designed for complete beginners. The program includes guided scripts, daily trackers, and a 7-day introductory path."
  },
  {
    question: "What if my desire doesn't materialize in 108 days?",
    answer:
      "The Failure Protocol includes five failure modes and their fixes, plus the 30-60-90 diagnostic. If the desire is not materializing, we identify the block and apply the fix. In rare cases, the desire may need to be released and re-chosen."
  },
  {
    question: "Can I do SAI for multiple desires at once?",
    answer:
      "No. SAI is built for one desire at a time. This is the core of the technology — focused, personalized, and complete."
  },
  {
    question: "Is my information confidential?",
    answer:
      "Yes. All personal details, Scan Reports, and program materials are strictly confidential."
  }
];

export const INTAKE_QUESTION_TEMPLATES = [
  (d: string) =>
    `1. What is the exact outcome you want to see materialize in "${d}" within 108 days?`,
  (d: string) =>
    `2. How long have you actively been pursuing this "${d}" desire without full breakthrough?`,
  () =>
    "3. Which generic methods (affirmations, mantras, courses, visualization) have you already tried?",
  (d: string) =>
    `4. What recurring obstacle or pattern most frequently blocks your "${d}" progress?`,
  () =>
    "5. What emotional state arises in your Heart Chakra when you imagine this wish fulfilled?",
  () =>
    "6. Are there any family or ancestral patterns connected to this area of your life?",
  () =>
    "7. Can you commit 27 minutes daily (15m morning, 2m midday, 10m evening) for 108 consecutive days?",
  (d: string) =>
    `8. What effortless action (Wu Wei) feels most natural right now regarding "${d}"?`,
  () =>
    "9. Have you noticed any recent synchronicities, dreams, or openings around this wish?",
  (d: string) =>
    `10. If "${d}" materializes fully, who else in your lineage or community benefits?`,
  () =>
    "11. Are you ready to lock this single desire for 108 days and measure it at Days 30, 60, and 90?"
] as const;

export const FOOTER_LINKS = [
  { label: "About SAI", href: "#about-sai", kind: "anchor" as const },
  { label: "The Three Pillars", href: "#three-pillars", kind: "anchor" as const },
  { label: "The Scan Report", href: "#scan-report", kind: "anchor" as const },
  { label: "The 12 Desires", href: "#twelve-desires", kind: "anchor" as const },
  { label: "The 108-Day Program", href: "#program-108", kind: "anchor" as const },
  { label: "FAQ", href: "#faq", kind: "anchor" as const },
  { label: "Contact", modalKey: "contact" as const, kind: "modal" as const },
  { label: "Privacy Policy", modalKey: "privacy" as const, kind: "modal" as const },
  { label: "Terms of Service", modalKey: "terms" as const, kind: "modal" as const }
] as const;
