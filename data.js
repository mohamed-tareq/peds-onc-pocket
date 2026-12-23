// PedsOnc Pocket — Plain-English Day-1 Pediatric Oncology Reference Data
// Educational overview aligned with mixed international (COG / SIOP) concepts.
// Always verify dosing and protocols with your attending and institutional guidelines.

window.PEDSONC_DATA = {
  emergencies: [
    {
      id: "fn",
      title: "Febrile Neutropenia (FN)",
      badge: "TIME-CRITICAL (<60 min)",
      severity: "critical",
      summary: "Single temp ≥38.3°C (101°F) OR ≥38.0°C (100.4°F) for ≥1 hour + ANC <500/µL (or expected to fall <500 in 48h).",
      eli5: "Chemo wipes out infection-fighting neutrophils. Without them, a minor bug can become fatal sepsis in hours — fever is often the ONLY warning sign.",
      redFlags: [
        "Hypotension, tachycardia, delayed cap refill (septic shock)",
        "Hypothermia (<36°C) or altered mental status",
        "Severe mucositis, perianal pain, or CVC tunnel erythema/tenderness",
        "Hypoxia or new respiratory distress"
      ],
      tree: {
        q: "Is the child hemodynamically unstable or showing signs of sepsis?",
        options: [
          {
            label: "YES — Unstable / Shock",
            outcome: "RESUSCITATE NOW",
            steps: [
              "Call senior/PICU immediately & start O2 if needed.",
              "IV access (use CVC lumens). Give isotonic crystalloid bolus 20 mL/kg.",
              "Draw blood cultures (from ALL CVC lumens + peripheral if feasible) — do NOT delay antibiotics.",
              "Start broad-spectrum anti-pseudomonal beta-lactam (e.g., cefepime or pip-tazo) + vancomycin (+ consider aminoglycoside per local policy).",
              "Check lactate, CBC, CMP, coag, VBG, and prepare pressors if fluid-refractory."
            ]
          },
          {
            label: "NO — Currently Stable",
            next: {
              q: "Are there high-risk features (CVC redness, severe mucositis, AML/relapse, hypotension history, prolonged neutropenia >7d)?",
              options: [
                {
                  label: "YES — High Risk",
                  outcome: "ADMIT + IV ANTIBIOTICS (<60 min)",
                  steps: [
                    "Draw blood cultures from each CVC lumen (do not delay >15–20 min for peripheral draw).",
                    "Give first dose of IV anti-pseudomonal beta-lactam within 60 minutes of triage (cefepime, pip-tazo, or meropenem per local antibiogram).",
                    "Add vancomycin if CVC infection suspected, skin/soft tissue infection, mucositis, or hemodynamic instability.",
                    "Check CBC w/ diff, CMP, CRP/procalcitonin; CXR only if respiratory symptoms."
                  ]
                },
                {
                  label: "NO — Low Risk (per institutional criteria)",
                  outcome: "DISCUSS WITH ATTENDING",
                  steps: [
                    "Still draw blood cultures and give prompt first-dose antibiotics within 60 minutes.",
                    "Low-risk FN criteria vary strictly by center (e.g., solid tumor, expected short neutropenia, reliable family).",
                    "Never discharge a febrile neutropenic child without explicit attending sign-off."
                  ]
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: "tls",
      title: "Tumor Lysis Syndrome (TLS)",
      badge: "HIGH RISK IN LEUKEMIA/LYMPHOMA",
      severity: "critical",
      summary: "Rapid breakdown of tumor cells releases potassium, phosphate, and uric acid into the blood, causing hyperkalemia, hyperphosphatemia, hypocalcemia, and hyperuricemia.",
      eli5: "When huge numbers of cancer cells burst open (spontaneously or after starting chemo), they spill their guts into the bloodstream and clog the kidneys.",
      redFlags: [
        "Hyperkalemia (peaked T waves, arrhythmia risk)",
        "Severe hypocalcemia (tetany, seizures, prolonged QTc)",
        "Oliguria / rising creatinine (acute kidney injury)",
        "High WBC (>50k–100k/µL), bulky Burkitt lymphoma, or high LDH"
      ],
      tree: {
        q: "Does the patient have lab TLS abnormalities (↑K, ↑Phos, ↑Uric Acid, ↓Ca) OR clinical TLS (AKI, arrhythmia, seizure)?",
        options: [
          {
            label: "YES — Established TLS",
            outcome: "AGGRESSIVE TLS MANAGEMENT",
            steps: [
              "Start hyperhydration: 2–3 L/m²/day IV fluids WITHOUT potassium or calcium (unless symptomatic hypocalcemia).",
              "Strict I/Os q2–4h (goal urine output ≥2–3 mL/kg/hr; avoid routine diuretics unless volume overloaded).",
              "Give Rasburicase (recombinant urate oxidase) if high risk / hyperuricemia — SCREEN FOR G6PD DEFICIENCY FIRST (risk of severe hemolysis!).",
              "Check q4–6h labs: K, Phos, Ca, Uric acid, Cr, BUN. Continuous telemetry.",
              "Consult nephrology early if oliguric, refractory hyperkalemia, or severe fluid overload."
            ]
          },
          {
            label: "NO — Prophylaxis / At Risk",
            outcome: "PREVENTION PROTOCOL",
            steps: [
              "Begin IV hyperhydration (no K+) 24–48h before chemo if feasible.",
              "Start Allopurinol (blocks NEW uric acid formation; does not break down existing uric acid) OR rasburicase for high-risk disease.",
              "Monitor TLS labs every 6–12h during induction.",
              "Avoid nephrotoxins (NSAIDs, aminoglycosides, IV contrast if avoidable)."
            ]
          }
        ]
      }
    },
    {
      id: "hyperleuk",
      title: "Hyperleukocytosis",
      badge: "WBC ≥100,000/µL",
      severity: "warning",
      summary: "Extremely high WBC count causing sludging (leukostasis) in brain, lungs, and kidneys. Higher risk in AML than ALL (AML blasts are larger and stickier).",
      eli5: "Too many sticky baby white blood cells turn the blood into thick sludge that blocks tiny vessels in the brain and lungs.",
      redFlags: [
        "Neurologic: headache, confusion, blurred vision, focal deficits, somnolence",
        "Pulmonary: dyspnea, hypoxia, tachypnea, bilateral infiltrates",
        "Concurrent TLS or DIC (bleeding/bruising)"
      ],
      tree: {
        q: "Are there signs of leukostasis (neuro or respiratory symptoms)?",
        options: [
          {
            label: "YES — Symptomatic Leukostasis",
            outcome: "EMERGENCY CYTOREDUCTION",
            steps: [
              "Immediate oncology + PICU consultation.",
              "Aggressive IV hydration (without K+) and TLS prophylaxis (allopurinol/rasburicase).",
              "AVOID routine PRBC transfusion unless severely symptomatic/hemodynamically unstable (raises viscosity further!).",
              "Keep platelets >20–30k (higher if CNS bleeding risk) — platelets contribute less to viscosity than RBCs.",
              "Prepare for urgent cytoreduction (chemo or leukapheresis per center protocol)."
            ]
          },
          {
            label: "NO — Asymptomatic",
            outcome: "CLOSE MONITORING",
            steps: [
              "Start IV hyperhydration and TLS prophylaxis immediately.",
              "Frequent neuro & respiratory checks (q2–4h) + continuous pulse ox.",
              "Monitor TLS labs + DIC panel (PT, PTT, fibrinogen, D-dimer) q6h.",
              "Hold unnecessary RBC transfusions while WBC is markedly elevated."
            ]
          }
        ]
      }
    },
    {
      id: "svc",
      title: "SVC / Mediastinal Syndrome",
      badge: "AIRWAY DANGER",
      severity: "critical",
      summary: "Compression of the superior vena cava and/or trachea by a mediastinal mass (classic: T-cell ALL, Hodgkin/NHL lymphoma).",
      eli5: "A mass in the chest squishes the windpipe and the big vein draining the head. Lying flat or sedating the child can collapse the airway completely.",
      redFlags: [
        "Facial/neck/upper extremity swelling or plethora",
        "Orthopnea (cannot lie flat), stridor, wheezing, cough",
        "Distended neck or chest wall veins"
      ],
      tree: {
        q: "Is the child having trouble breathing or unable to lie flat?",
        options: [
          {
            label: "YES — Airway/Cardiorespiratory Compromise",
            outcome: "DO NOT SEDATE / DO NOT LAY FLAT",
            steps: [
              "Keep the child UPRIGHT in their position of comfort. Keep them calm (crying worsens obstruction).",
              "AVOID sedation or general anesthesia — loss of airway tone can cause fatal complete collapse.",
              "Obtain diagnosis via least-invasive route (CBC/peripheral smear, flow cytometry, pleural fluid, or superficial node biopsy under local).",
              "Give emergency steroids/chemo ONLY after urgent oncology discussion (can obscure pathology if given prematurely, except when life-saving)."
            ]
          },
          {
            label: "NO — Mild / Incidental Mass",
            outcome: "EXPEDITED WORKUP",
            steps: [
              "Still avoid lying flat for CT until airway compression is assessed; keep upright.",
              "Place IV access in lower extremities if upper extremity veins are severely congested.",
              "Urgent pediatric oncology + anesthesia/ENT awareness before any procedure."
            ]
          }
        ]
      }
    },
    {
      id: "cord",
      title: "Spinal Cord Compression",
      badge: "SAVE FUNCTION NOW",
      severity: "critical",
      summary: "Tumor pressing on the spinal cord or cauda equina (classic: neuroblastoma, Ewing sarcoma, lymphoma, leukemia).",
      eli5: "A mass squeezing the spinal cord can cause permanent paralysis if not relieved quickly — back pain in a child with cancer is an emergency until proven otherwise.",
      redFlags: [
        "New back pain (especially worse lying down or at night)",
        "Leg weakness, refusal to walk, gait change, sensory level",
        "Bowel or bladder dysfunction (retention, incontinence) — LATE sign!"
      ],
      tree: {
        q: "Any new neuro deficit, weakness, refusal to walk, or bowel/bladder change?",
        options: [
          {
            label: "YES — Acute Cord Compression",
            outcome: "STAT MRI + STEROIDS",
            steps: [
              "Order STAT whole-spine MRI with contrast.",
              "Give high-dose IV dexamethasone promptly per oncology/neurosurgery advice (note: avoid before biopsy ONLY if lymphoma is suspected and child is stable).",
              "Urgent neurosurgery, pediatric oncology, and radiation oncology consults.",
              "Frequent serial neuro exams and bladder scan for retention."
            ]
          },
          {
            label: "NO — Isolated Back Pain",
            outcome: "URGENT EVALUATION",
            steps: [
              "Perform thorough lower-extremity motor, sensory, and reflex exam.",
              "Do NOT dismiss back pain in pediatric oncology patients — arrange urgent MRI spine.",
              "Strict return/escalation precautions for weakness or urinary changes."
            ]
          }
        ]
      }
    }
  ],

  diseases: [
    {
      id: "all",
      name: "ALL (Acute Lymphoblastic Leukemia)",
      tag: "Most Common (~25–30%)",
      peakAge: "2–5 years",
      presentation: "Fever, pallor, bruising/petechiae, bone pain / limp (often mistaken for arthritis!), hepatosplenomegaly, lymphadenopathy.",
      keyLabs: "CBC: anemia, thrombocytopenia, WBC can be low/normal/HIGH. Peripheral blasts. Confirm with bone marrow biopsy (>25% blasts) + flow cytometry + cytogenetics.",
      basics: "Prognosis depends on age, initial WBC, CNS status, genetics (e.g., ETV6-RUNX1 favorable vs BCR-ABL1/KMT2A high-risk), and MRD (Minimal Residual Disease) response.",
      phases: "Induction → Consolidation → Interim Maintenance → Delayed Intensification → Maintenance (total ~2–2.5 years). Intrathecal chemo protects the CNS."
    },
    {
      id: "aml",
      name: "AML (Acute Myeloid Leukemia)",
      tag: "Leukostasis & DIC Risk",
      peakAge: "Infants & adolescents",
      presentation: "Similar marrow failure symptoms (pallor, bruising, fever). More likely to have gum hypertrophy, chloromas (solid blast masses), DIC, and leukostasis.",
      keyLabs: "Bone marrow ≥20% myeloid blasts (Auer rods classic on smear!). Check DIC panel early.",
      basics: "Shorter, much more intense therapy than ALL (~6 months of intensive inpatient cycles). High risk of severe infections (bacterial & fungal) and cardiotoxicity (anthracyclines).",
      phases: "Intensive multi-agent chemo cycles ± hematopoietic stem cell transplant (HSCT) for high-risk or relapsed disease."
    },
    {
      id: "neuroblastoma",
      name: "Neuroblastoma",
      tag: "Most Common Extracranial Solid Tumor",
      peakAge: "<5 years (median ~18 mo)",
      presentation: "Firm, irregular abdominal mass that CROSSES the midline. Classic signs: 'raccoon eyes' (periorbital ecchymoses), Horner syndrome, opsoclonus-myoclonus ('dancing eyes/feet'), cord compression.",
      keyLabs: "Elevated urine catecholamines (VMA & HVA). CT/MRI + MIBG scan + bilateral bone marrow aspirate/biopsy.",
      basics: "INRG staging (L1, L2, M, MS). Key biological markers: MYCN amplification (bad prognosis), age at diagnosis, histology, and ploidy.",
      phases: "Observation (some low-risk infants!) → Surgery ± Chemo ± Autologous stem cell transplant, Radiation & Immunotherapy (anti-GD2) for high-risk."
    },
    {
      id: "wilms",
      name: "Wilms Tumor (Nephroblastoma)",
      tag: "COG vs SIOP Classic!",
      peakAge: "2–5 years",
      presentation: "Painless, smooth, unilateral abdominal mass found by parents during bath/dressing. Does NOT usually cross midline. Possible hypertension or hematuria. AVOID aggressive palpation (risk of rupture!).",
      keyLabs: "Abdominal ultrasound with Doppler (check IVC/renal vein thrombus!), CT chest/abdomen. Check for syndromes (WAGR, Beckwith-Wiedemann, Denys-Drash).",
      basics: "COG vs SIOP difference: COG (North America) typically does UPFRONT nephrectomy first for staging/histology; SIOP (Europe/International) gives PRE-OP chemo first to shrink the tumor before surgery.",
      phases: "Surgery + Chemo (e.g., vincristine, dactinomycin ± doxorubicin) ± Radiation depending on stage and favorable vs anaplastic histology."
    },
    {
      id: "lymphoma",
      name: "Lymphomas (Hodgkin & NHL)",
      tag: "Adolescent Classic",
      peakAge: "NHL: young & teens | Hodgkin: teens",
      presentation: "Painless lymphadenopathy (cervical/supraclavicular), mediastinal mass (cough, SVC syndrome!), or B-symptoms (fever, drenching night sweats, >10% weight loss). Burkitt NHL = rapidly growing jaw or abdominal mass (intussusception).",
      keyLabs: "Excisional lymph node biopsy (gold standard!). Staging CT/PET. Always check TLS labs before starting therapy (especially Burkitt!).",
      basics: "Hodgkin = Reed-Sternberg cells, predictable spread, great prognosis. NHL (Burkitt, DLBCL, lymphoblastic) = fast growing, treated as urgent systemic disease.",
      phases: "Risk-adapted multi-agent chemo ± targeted therapy / radiation (minimized in kids to prevent late effects)."
    },
    {
      id: "brain",
      name: "Pediatric Brain Tumors",
      tag: "Most Common Solid Tumor Overall",
      peakAge: "All ages (peak 5–10 yrs)",
      presentation: "Increased ICP: morning headaches, vomiting (often relieves headache), papilledema, macrocephaly in infants. Posterior fossa: ataxia, dysmetria. Brainstem: cranial nerve palsies.",
      keyLabs: "MRI brain (+ spine MRI for tumors that seed CSF like medulloblastoma!). Lumbar puncture only AFTER mass effect/herniation is ruled out.",
      basics: "Top 3: Pilocytic astrocytoma (low-grade, cerebellar), Medulloblastoma (high-grade, posterior fossa, seeds CSF), DIPG (brainstem, poor prognosis).",
      phases: "Maximal safe resection (when possible) + chemo/radiation depending on tumor type, molecular subgroup, and age (avoid cranial radiation in <3 yrs!)."
    }
  ],

  checklists: [
    {
      id: "admission",
      title: "New Oncology Admission",
      items: [
        "Confirm exact diagnosis, protocol name & phase, and day of cycle",
        "Verify current weight (kg), height (cm), and calculate BSA (m²)",
        "Check last chemo date & expected nadir (low count window)",
        "Check CVC type & lumens (Port, Hickman/Broviac, PICC) + blood return",
        "Labs: CBC w/ diff (calculate ANC!), CMP, Mg, Phos, Uric acid, LDH, Coags",
        "Screen for Fever, mucositis, GI symptoms, cough, dysuria, pain, bleeding",
        "Confirm blood product needs & special rules (irradiated / leukoreduced)",
        "Verify allergies, G6PD status (before rasburicase/dapsone), & home PJP prophylaxis (e.g., TMP-SMX)",
        "Confirm code status / escalation plan & parent contact info"
      ]
    },
    {
      id: "preround",
      title: "Daily Morning Pre-Rounding",
      items: [
        "Review overnight events, nursing notes, and vital sign trends (Tmax!)",
        "Calculate 24h fluid balance (strict I/Os, mL/kg/hr urine output)",
        "Record trends: WBC / ANC / Hb / Platelets + K, Phos, Ca, Cr, AST/ALT, Bili",
        "Check active cultures & antimicrobial day-counts (antibiotics/antifungals)",
        "Check chemo roadmap: what is due today? Any lab hold criteria?",
        "Exam: CVC site (erythema/tenderness), mouth (mucositis), perianal (NO rectal temps!), lungs, neuro",
        "Update problem list & one clear plan per problem"
      ]
    },
    {
      id: "fn-rapid",
      title: "Febrile Neutropenia Rapid Actions",
      items: [
        "Time-stamp fever (Tmax ≥38.3°C once or ≥38.0°C x1h)",
        "Assess airway, breathing, circulation (shock signs?)",
        "Draw blood cultures from ALL CVC lumens immediately",
        "Give first dose broad-spectrum IV antibiotic within 60 MINUTES",
        "Order CBC w/ diff, CMP, and targeted imaging only if symptomatic",
        "Decide if vancomycin is indicated (instability, CVC infection, mucositis)",
        "Reassess vitals frequently over the next 2–4 hours"
      ]
    }
  ],

  glossary: [
    { term: "ANC", def: "Absolute Neutrophil Count. Formula: WBC × (%Neutrophils + %Bands) ÷ 100. Normal >1,500. Severe neutropenia <500/µL." },
    { term: "BSA", def: "Body Surface Area (m²). Used to dose almost all pediatric chemo accurately. Mosteller formula: √((Height[cm] × Weight[kg]) / 3600)." },
    { term: "COG", def: "Children's Oncology Group — major North American/international pediatric cancer trial consortium (e.g., upfront nephrectomy for Wilms)." },
    { term: "SIOP", def: "International Society of Paediatric Oncology — global/European consortium (e.g., pre-op chemo for Wilms before surgery)." },
    { term: "CVC", def: "Central Venous Catheter (Port-a-Cath, Hickman, Broviac, PICC). Always use sterile technique; source of both meds and bloodstream infections." },
    { term: "TLS", def: "Tumor Lysis Syndrome — metabolic emergency from dying cancer cells (↑K, ↑Phos, ↑Uric acid, ↓Ca → AKI/arrhythmia)." },
    { term: "FN", def: "Febrile Neutropenia — T≥38.3°C once (or ≥38.0°C for 1h) + ANC <500. Medical emergency requiring antibiotics <60 min." },
    { term: "MRD", def: "Minimal Residual Disease — tiny leftover leukemia cells detected by flow cytometry/PCR after induction; strongest predictor of relapse." },
    { term: "Nadir", def: "The lowest point blood counts hit after chemo (usually 7–14 days post-chemo depending on the drug)." },
    { term: "Induction", def: "First phase of leukemia therapy aimed at rapidly driving the patient into remission (<5% blasts in marrow)." },
    { term: "Maintenance", def: "Longer, gentler daily/weekly chemo phase at the end of ALL therapy to prevent relapse." },
    { term: "Intrathecal (IT)", def: "Chemo injected directly into the spinal fluid (via lumbar puncture) to kill or prevent hidden cancer cells in the CNS." },
    { term: "G-CSF", def: "Granulocyte colony-stimulating factor (filgrastim) — stimulates the bone marrow to recover neutrophils faster." },
    { term: "Rasburicase", def: "Enzyme that rapidly breaks down uric acid into soluble allantoin. CONTRAINDICATED in G6PD deficiency (hemolysis!)." },
    { term: "PJP Prophylaxis", def: "Prevention for Pneumocystis jirovecii pneumonia (usually TMP-SMX / Bactrim on weekends) given during intense chemo." },
    { term: "Irradiated Blood", def: "Red cells/platelets treated with radiation to prevent transfusion-associated GVHD in immunocompromised oncology patients." }
  ],

  flashcards: [
    {
      q: "What defines Febrile Neutropenia (FN)?",
      a: "Single temp ≥38.3°C (101°F) OR ≥38.0°C (100.4°F) sustained ≥1 hour, PLUS ANC <500/µL (or expected to drop <500 in 48h)."
    },
    {
      q: "What is the antibiotic time-to-needle goal in Febrile Neutropenia?",
      a: "Within 60 minutes of triage/presentation. Draw blood cultures first, but NEVER delay antibiotics waiting for labs or a peripheral draw."
    },
    {
      q: "What are the 4 classic electrolyte abnormalities in Tumor Lysis Syndrome (TLS)?",
      a: "↑ Potassium, ↑ Phosphate, ↑ Uric Acid, and ↓ Calcium (because phosphate binds calcium)."
    },
    {
      q: "Before giving Rasburicase, what MUST you check or ask about?",
      a: "G6PD deficiency! Rasburicase can cause life-threatening oxidative hemolysis and methemoglobinemia in G6PD-deficient patients."
    },
    {
      q: "Key difference between COG and SIOP approach to Wilms tumor?",
      a: "COG typically performs UPFRONT nephrectomy first. SIOP gives PRE-OP chemotherapy first to shrink the tumor before surgery."
    },
    {
      q: "How do you distinguish Wilms tumor from Neuroblastoma on abdominal exam?",
      a: "Wilms: smooth, unilateral, rarely crosses midline, child looks well. Neuroblastoma: firm, irregular, CROSSES midline, child often looks ill."
    },
    {
      q: "What should you NEVER do to a child with a large mediastinal mass (SVC syndrome)?",
      a: "Do NOT lay them flat and do NOT sedate/paralyze them — loss of airway tone can cause fatal complete airway collapse."
    },
    {
      q: "Which leukemia has a higher risk of leukostasis: AML or ALL?",
      a: "AML — myeloblasts are larger and stickier than lymphoblasts, so they sludge in brain/lung vessels at lower WBC counts."
    },
    {
      q: "Why do oncology patients get NO rectal temperatures or suppositories?",
      a: "Risk of tiny mucosal tears that allow gut bacteria directly into the bloodstream during neutropenia (sepsis) or severe thrombocytopenia (bleeding)."
    },
    {
      q: "What is the Mosteller formula for BSA (m²)?",
      a: "√( (Height in cm × Weight in kg) / 3600 )."
    }
  ]
};
