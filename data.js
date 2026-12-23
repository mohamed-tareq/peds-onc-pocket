// PedsOnc Pocket v2.0 — Plain-English Pediatric Oncology Reference Data
// Educational overview aligned with mixed international (COG / SIOP) concepts.
// Always verify dosing, thresholds, and protocols with your attending and institutional guidelines.

window.PEDSONC_DATA = {
  emergencies: [
    {
      id: "fn",
      title: "Febrile Neutropenia (FN)",
      badge: "<60 MIN",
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
      badge: "HIGH RISK TLS",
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
    },
    {
      id: "typhlitis",
      title: "Typhlitis (Neutropenic Enterocolitis)",
      badge: "GUT EMERGENCY",
      severity: "critical",
      summary: "Life-threatening inflammation/necrosis of the cecum/right colon in severely neutropenic patients (classic: AML, ALL induction, intensive chemo).",
      eli5: "Chemo injures the gut lining and wipes out neutrophils, letting gut bacteria invade the bowel wall — think of it like a dangerous, swollen appendicitis that can perforate.",
      redFlags: [
        "Triad: Fever + Neutropenia + Right Lower Quadrant (RLQ) abdominal pain",
        "Abdominal distension, rebound/guarding, bloody diarrhea, bilious vomiting",
        "Tachycardia, rising lactate, or worsening hemodynamic instability"
      ],
      tree: {
        q: "Is there peritonitis, perforation, uncontrolled GI bleeding, or septic shock?",
        options: [
          {
            label: "YES — Unstable / Surgical Signs",
            outcome: "RESUSCITATE + SURGERY STAT",
            steps: [
              "Immediate PICU + pediatric surgery + oncology consults.",
              "Strict NPO, NG tube if distended/vomiting, isotonic fluid resuscitation.",
              "Broad-spectrum IV antibiotics covering Gram-negatives + anaerobes (e.g., pip-tazo, meropenem, or cefepime + metronidazole).",
              "Correct platelets/coagulopathy aggressively; consider antifungal coverage if persistent fever."
            ]
          },
          {
            label: "NO — Stable with Suspected Typhlitis",
            outcome: "BOWEL REST + IMAGING + ANAEROBIC ABX",
            steps: [
              "Order abdominal ultrasound (first-line, no radiation!) or CT with IV contrast — look for bowel wall thickening >3 mm.",
              "Keep NPO + IV fluids / consider TPN if prolonged bowel rest.",
              "Broaden antibiotics to include ANAEROBIC coverage (e.g., metronidazole if on cefepime).",
              "AVOID antidiarrheals (loperamide), enemas, and rectal exams/temps!"
            ]
          }
        ]
      }
    },
    {
      id: "anaphylaxis",
      title: "Anaphylaxis / Chemo Infusion Reaction",
      badge: "STOP INFUSION NOW",
      severity: "critical",
      summary: "Acute hypersensitivity during chemo or antibody infusion (classic: L-asparaginase/pegaspargase, carboplatin, rituximab, anti-GD2, etoposide).",
      eli5: "The immune system suddenly panics and attacks the drug mid-infusion, causing hives, wheezing, swollen airway, or crashing blood pressure.",
      redFlags: [
        "Airway: throat tightness, hoarseness, stridor, tongue/lip swelling",
        "Breathing: wheezing, hypoxia, tachypnea",
        "Circulation: hypotension, sudden dizziness, pallor, syncope",
        "Skin/GI: sudden flushing, diffuse hives, vomiting/cramping"
      ],
      tree: {
        q: "Are there airway, breathing, or circulation signs (or 2+ organ systems involved)?",
        options: [
          {
            label: "YES — Anaphylaxis!",
            outcome: "IM EPINEPHRINE FIRST",
            steps: [
              "STOP the infusion immediately — do NOT flush the line with remaining drug! Disconnect & attach fresh tubing if keeping access.",
              "Call for help / rapid response. Give IM Epinephrine (0.01 mg/kg of 1 mg/mL, max 0.3–0.5 mg) into mid-outer thigh NOW.",
              "Give high-flow O2, lay flat with legs elevated (unless breathing worsened), give IV fluid bolus 20 mL/kg if hypotensive.",
              "Adjuncts (AFTER epi): IV diphenhydramine (H1), famotidine (H2), methylprednisolone/hydrocortisone, inhaled albuterol for wheeze.",
              "Repeat IM epinephrine q5–15 min if symptoms persist. Monitor for biphasic reaction."
            ]
          },
          {
            label: "NO — Isolated Mild Skin/Fever/Chills",
            outcome: "PAUSE + ASSESS + NOTIFY ATTENDING",
            steps: [
              "PAUSE the infusion immediately and obtain full vitals (HR, BP, SpO2, temp, RR).",
              "Keep IV access open with normal saline using fresh tubing.",
              "Notify oncology senior/attending before restarting — may give antipyretic/antihistamine and restart at slower rate (ONLY per protocol)."
            ]
          }
        ]
      }
    },
    {
      id: "dic",
      title: "DIC (Disseminated Intravascular Coagulation)",
      badge: "CLOT + BLEED",
      severity: "critical",
      summary: "Runaway clotting uses up platelets and clotting factors, causing simultaneous microvascular clots AND dangerous bleeding (classic: APL/AML-M3, sepsis, neuroblastoma).",
      eli5: "The blood starts making tiny clots everywhere at once until it runs out of bandages (platelets & factors) — then the child starts bleeding from everywhere.",
      redFlags: [
        "Oozing from CVC sites, gums, venipunctures, or GI/GU bleeding",
        "New petechiae, ecchymoses, or intracranial bleed signs (headache, altered mental status)",
        "Classic labs: ↓Platelets, ↓Fibrinogen (<150–200), ↑PT/PTT, markedly ↑D-dimer"
      ],
      tree: {
        q: "Is there active bleeding OR suspected APL (acute promyelocytic leukemia / M3)?",
        options: [
          {
            label: "YES — Active Bleeding / APL Suspected",
            outcome: "AGGRESSIVE REPLACEMENT + TREAT CAUSE",
            steps: [
              "URGENT oncology + hematology/PICU alert. Check peripheral smear & STAT APL/PML-RARA testing (if APL: ATRA is life-saving emergency!).",
              "Keep Platelets >50k (higher if CNS bleed), Fibrinogen >150–200 mg/dL (cryoprecipitate), and replace FFP if PT/PTT prolonged with active bleeding.",
              "Check CBC, PT/PTT, fibrinogen, D-dimer q4–6h until stable.",
              "Treat the underlying trigger (sepsis antibiotics or leukemia induction)."
            ]
          },
          {
            label: "NO — Mild Lab DIC Only",
            outcome: "SERIAL LABS + TREAT TRIGGER",
            steps: [
              "Identify and treat underlying cause (infection, tumor burden, TLS).",
              "Avoid invasive procedures, IM injections, and NSAIDs/antiplatelets.",
              "Trend fibrinogen, PT/PTT, platelets, and D-dimer closely."
            ]
          }
        ]
      }
    },
    {
      id: "hypercalcemia",
      title: "Hypercalcemia of Malignancy",
      badge: "Ca >12–14",
      severity: "warning",
      summary: "High serum calcium from bone destruction or PTHrP secretion (classic: ALL, lymphoma, rhabdomyosarcoma, neuroblastoma, renal rhabdoid tumor).",
      eli5: "Too much calcium in the blood slows down the brain, gut, and heart — 'stones, bones, groans, and psychiatric overtones.'",
      redFlags: [
        "Lethargy, confusion, hypotonia, seizures, or coma",
        "Severe nausea/vomiting, constipation, abdominal pain, dehydration",
        "Polyuria/polydipsia, AKI, shortened QTc or bradyarrhythmia"
      ],
      tree: {
        q: "Is corrected calcium >14 mg/dL OR symptomatic (mental status, arrhythmia, severe AKI)?",
        options: [
          {
            label: "YES — Severe / Symptomatic",
            outcome: "HYDRATE + BISPHOSPHONATE / CALCITONIN",
            steps: [
              "Continuous ECG/telemetry + check ionized calcium (more accurate than total Ca!).",
              "Aggressive isotonic saline hydration (0.9% NaCl at 2× maintenance / 2–3 L/m²/day) to flush calcium through urine.",
              "Avoid furosemide unless fluid overloaded (no longer routine first-line).",
              "Discuss calcitonin (fast onset, tachyphylaxis in 48h) + IV bisphosphonate (e.g., zoledronic acid/pamidronate) with oncology/endocrine.",
              "Steroids help in hematologic malignancies (ALL/lymphoma). Dialysis if refractory with AKI."
            ]
          },
          {
            label: "NO — Mild (10.5–12 mg/dL)",
            outcome: "HYDRATE & STOP CALCIUM SOURCES",
            steps: [
              "Stop all calcium/vitamin D supplements and thiazide diuretics.",
              "Ensure strong IV/oral hydration and repeat ionized Ca, Phos, Mg, Cr q6–12h."
            ]
          }
        ]
      }
    },
    {
      id: "icp",
      title: "Increased ICP / Brain Herniation",
      badge: "NEURO EMERGENCY",
      severity: "critical",
      summary: "Dangerous pressure inside the skull from a brain tumor, hydrocephalus, edema, or intracranial hemorrhage.",
      eli5: "The skull is a rigid box. When a tumor, swelling, or fluid builds up inside, the brain gets squeezed downward — which can stop breathing.",
      redFlags: [
        "Cushing triad (LATE!): Hypertension + Bradycardia + Irregular breathing",
        "Unequal/fixed dilated pupils, posturing, plummeting GCS / somnolence",
        "Morning headache, projectile vomiting, papilledema, sixth nerve palsy (diplopia)"
      ],
      tree: {
        q: "Are there acute herniation signs (unequal pupils, Cushing triad, sudden lethargy)?",
        options: [
          {
            label: "YES — Acute Herniation Risk",
            outcome: "STABILIZE & LOWER ICP NOW",
            steps: [
              "CALL PICU & NEUROSURGERY STAT. Prepare to secure airway (avoid hypoxia & hypercapnia!).",
              "Elevate head of bed 30°, keep head midline (helps venous drainage!).",
              "Give hyperosmolar therapy: Hypertonic saline (3% NaCl) or Mannitol per institutional protocol.",
              "Give IV dexamethasone for vasogenic tumor edema (after neurosurgery/oncology input).",
              "DO NOT perform a lumbar puncture! Obtain STAT non-contrast CT head once stable."
            ]
          },
          {
            label: "NO — Subacute Signs (AM Headache / Vomiting)",
            outcome: "URGENT NEUROIMAGING — NO LP",
            steps: [
              "Do thorough neuro + cranial nerve + fundoscopic exam.",
              "Order urgent MRI brain (preferred) or CT head if rapid.",
              "Avoid LP until mass effect and obstructive hydrocephalus are ruled out."
            ]
          }
        ]
      }
    },
    {
      id: "extravasation",
      title: "Chemo Extravasation",
      badge: "STOP & ASPIRATE",
      severity: "critical",
      summary: "Vesicant/irritant chemo leaking outside a vein into skin & soft tissue (classic: doxorubicin, vincristine, dactinomycin, cisplatin). Can cause deep tissue necrosis!",
      eli5: "Chemo burns through tissue if it escapes the vein. Stop immediately, suck back whatever is still in the IV BEFORE pulling it out, then pick WARM vs COLD based on the drug!",
      redFlags: [
        "Sudden burning, stinging, sharp pain, swelling, or redness at IV/Port site",
        "Loss of blood return or infusion pump suddenly alarming 'high pressure'",
        "Blanching, induration, or skin blistering (LATE sign — tissue damage already started!)"
      ],
      tree: {
        q: "Which class of chemo leaked out of the vein?",
        options: [
          {
            label: "VINCA ALKALOID (e.g., Vincristine, Vinblastine)",
            outcome: "WARM COMPRESS + HYALURONIDASE",
            steps: [
              "STOP infusion immediately — do NOT flush the line!",
              "LEAVE cannula in place momentarily and gently aspirate 3–5 mL of blood/residual drug.",
              "Remove cannula (after aspiration), outline the swollen margin with a pen, take a dated photo (with consent/EMR), and elevate the limb.",
              "Apply DRY WARM compress (15–20 min q6h × 24–48h) to disperse drug away.",
              "Notify senior/pharmacy ASAP — subcutaneous hyaluronidase per institutional extravasation kit."
            ]
          },
          {
            label: "ANTHRACYCLINE (e.g., Doxorubicin) or Dactinomycin / Alkylator",
            outcome: "COLD COMPRESS + DEXRAZOXANE (Anthracycline)",
            steps: [
              "STOP infusion immediately — do NOT flush!",
              "Gently aspirate residual drug through the cannula BEFORE removing it.",
              "Mark skin margins, photograph for tracking, elevate the limb.",
              "Apply DRY COLD compress (15–20 min q6h × 24–48h) to keep drug localized (HOLD cold right before IV dexrazoxane!).",
              "Call oncology/plastic surgery urgently — IV dexrazoxane within 6 hours for severe anthracycline extravasation per protocol."
            ]
          }
        ]
      }
    },
    {
      id: "fn-persistent",
      title: "Persistent Fever in FN (Day 4–5+)",
      badge: "THINK FUNGAL!",
      severity: "warning",
      summary: "Ongoing fever ≥4–5 days despite broad-spectrum IV antibiotics during prolonged severe neutropenia (>7 days, classic: AML, relapsed ALL, HSCT).",
      eli5: "If a child is STILL spiking fevers on day 5 of strong antibiotics with zero neutrophils, regular bacteria aren't the only suspect anymore — hunt for hidden mold/fungus, abscesses, or catheter bugs!",
      redFlags: [
        "New cough, pleuritic chest pain, hemoptysis, or hypoxia (lung mold/Aspergillus!)",
        "Facial/sinus pain, nasal congestion, or dark palatal/nasal eschar (Mucor emergency!)",
        "New RLQ belly pain (typhlitis), painful skin nodules, or CVC tunnel tenderness"
      ],
      tree: {
        q: "Is the child clinically worsening, unstable, or showing localized signs (lungs, sinuses, belly, CVC)?",
        options: [
          {
            label: "YES — Worsening / Localized Signs",
            outcome: "BROADEN + TARGETED IMAGING + ANTIFUNGAL",
            steps: [
              "Repeat full head-to-toe exam (mouth, sinuses, lungs, CVC tunnel, perianal, skin) + repeat blood cultures.",
              "Order high-resolution CT chest (look for halo sign/nodules!) ± CT sinuses/abdomen if symptomatic.",
              "Send fungal markers: serum galactomannan (± β-D-glucan). Consult ID/oncology.",
              "Start mold-active antifungal (e.g., liposomal amphotericin B, voriconazole, or micafungin — WATCH vincristine + azole interaction!)."
            ]
          },
          {
            label: "NO — Stable, Expected Prolonged Neutropenia (>7d)",
            outcome: "EMPIRIC ANTIFUNGAL EVALUATION",
            steps: [
              "Review ALL prior cultures, antibiotic resistance, and viral respiratory panel.",
              "Consider chest CT + serum galactomannan and starting empiric antifungal therapy (per COG/SIOP/local protocol).",
              "Don't forget non-infectious causes: drug fever (beta-lactams!), Ara-C syndrome, transfusion reaction, clot, or HLH."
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
      tag: "#1 Leukemia",
      peakAge: "2–5 years",
      presentation: "Fever, pallor, bruising/petechiae, bone pain / limp (often mistaken for arthritis!), hepatosplenomegaly, lymphadenopathy.",
      keyLabs: "CBC: anemia, thrombocytopenia, WBC can be low/normal/HIGH. Peripheral blasts. Confirm with bone marrow biopsy (>25% blasts) + flow cytometry + cytogenetics.",
      basics: "Prognosis depends on age, initial WBC, CNS status, genetics (e.g., ETV6-RUNX1 favorable vs BCR-ABL1/KMT2A high-risk), and MRD (Minimal Residual Disease) response.",
      phases: "Induction → Consolidation → Interim Maintenance → Delayed Intensification → Maintenance (total ~2–2.5 years). Intrathecal chemo protects the CNS."
    },
    {
      id: "aml",
      name: "AML (Acute Myeloid Leukemia)",
      tag: "DIC & Sludging",
      peakAge: "Infants & adolescents",
      presentation: "Similar marrow failure symptoms (pallor, bruising, fever). More likely to have gum hypertrophy, chloromas (solid blast masses), DIC, and leukostasis.",
      keyLabs: "Bone marrow ≥20% myeloid blasts (Auer rods classic on smear!). Check DIC panel early. Note: APL (M3) is a t(15;17) bleeding emergency treated with ATRA!",
      basics: "Shorter, much more intense therapy than ALL (~6 months of intensive inpatient cycles). High risk of severe bacterial & fungal infections and anthracycline cardiotoxicity.",
      phases: "Intensive multi-agent chemo cycles ± hematopoietic stem cell transplant (HSCT) for high-risk or relapsed disease."
    },
    {
      id: "neuroblastoma",
      name: "Neuroblastoma",
      tag: "#1 Extracranial Solid",
      peakAge: "<5 years (median ~18 mo)",
      presentation: "Firm, irregular abdominal mass that CROSSES the midline. Classic signs: 'raccoon eyes' (periorbital ecchymoses), Horner syndrome, opsoclonus-myoclonus ('dancing eyes/feet'), cord compression.",
      keyLabs: "Elevated urine catecholamines (VMA & HVA). CT/MRI + MIBG scan + bilateral bone marrow aspirate/biopsy.",
      basics: "INRG staging (L1, L2, M, MS). Key biological markers: MYCN amplification (bad prognosis), age at diagnosis, histology, and ploidy.",
      phases: "Observation (some low-risk infants!) → Surgery ± Chemo ± Autologous stem cell transplant, Radiation & Immunotherapy (anti-GD2) for high-risk."
    },
    {
      id: "wilms",
      name: "Wilms Tumor (Nephroblastoma)",
      tag: "COG vs SIOP",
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
      tag: "#1 Solid Tumor",
      peakAge: "All ages (peak 5–10 yrs)",
      presentation: "Increased ICP: morning headaches, vomiting (often relieves headache), papilledema, macrocephaly in infants. Posterior fossa: ataxia, dysmetria. Brainstem: cranial nerve palsies.",
      keyLabs: "MRI brain (+ spine MRI for tumors that seed CSF like medulloblastoma!). Lumbar puncture only AFTER mass effect/herniation is ruled out.",
      basics: "Top 3: Pilocytic astrocytoma (low-grade, cerebellar), Medulloblastoma (high-grade, posterior fossa, seeds CSF), DIPG (brainstem, poor prognosis).",
      phases: "Maximal safe resection (when possible) + chemo/radiation depending on tumor type, molecular subgroup, and age (avoid cranial radiation in <3 yrs!)."
    },
    {
      id: "osteosarcoma",
      name: "Osteosarcoma",
      tag: "#1 Bone Tumor",
      peakAge: "10–19 years (growth spurt!)",
      presentation: "Localized bone pain (worse at night, mistaken for 'growing pains' or sports injury) + firm swelling near the METAPHYSIS of long bones (distal femur, proximal tibia, proximal humerus).",
      keyLabs: "Plain X-ray: 'sunburst' pattern & Codman triangle! MRI of entire bone (skip lesions!), CT chest (lung mets #1!). ↑ALP/LDH may be seen.",
      basics: "Always get biopsy by orthopedic oncology surgeon (wrong tract can ruin limb salvage!). Predisposition: Li-Fraumeni, hereditary retinoblastoma.",
      phases: "Neoadjuvant chemo (MAP: Methotrexate, Adriamycin/Doxo, CisPlatin) → Limb-salvage surgery → Adjuvant chemo. Radioresistant!"
    },
    {
      id: "ewing",
      name: "Ewing Sarcoma",
      tag: "t(11;22) EWSR1-FLI1",
      peakAge: "10–15 years",
      presentation: "Pain/swelling in DIAPHYSIS of long bones or axial skeleton (pelvis, ribs, spine). Unlike osteosarcoma, kids often have SYSTEMIC symptoms: fever, fatigue, weight loss (mimics osteomyelitis!).",
      keyLabs: "X-ray: 'onion-skin' periosteal reaction. MRI + CT chest + PET/bone scan + bilateral bone marrow biopsies. Histology: small round blue cells.",
      basics: "Driven by EWSR1-FLI1 translocation t(11;22). Unlike osteosarcoma, Ewing IS radiosensitive!",
      phases: "Neoadjuvant chemo (VAC/IE alternating cycles) → Local control (surgery and/or radiation) → Consolidation chemo."
    },
    {
      id: "retinoblastoma",
      name: "Retinoblastoma",
      tag: "White Pupil",
      peakAge: "<3–5 years",
      presentation: "Leukocoria ('white eye reflex' in flash photos!), strabismus, painful red eye, decreased vision. Bilateral = almost always germline RB1 mutation (increased risk of future sarcomas!).",
      keyLabs: "Exam under anesthesia (EUA) + ocular ultrasound + MRI orbits/brain (NEVER biopsy the eye — risks spreading tumor!).",
      basics: "RB1 tumor suppressor gene (Knudson's 'two-hit' hypothesis). High cure rate (>95%) when detected early in high-resource centers; delayed presentation risks optic nerve/CNS spread.",
      phases: "Eye-salvaging chemo (systemic, intra-arterial, or intravitreal) + focal laser/cryo. Enucleation if advanced/no vision potential. Avoid radiation if germline RB1."
    },
    {
      id: "hepatoblastoma",
      name: "Hepatoblastoma",
      tag: "Sky-High AFP!",
      peakAge: "<3 years",
      presentation: "Painless, firm right upper quadrant abdominal mass / distension, sometimes anorexia or weight loss. Associated with Beckwith-Wiedemann syndrome, FAP, and very low birth weight.",
      keyLabs: "Markedly elevated AFP (Alpha-fetoprotein — also note newborns naturally have higher AFP!). Abdominal ultrasound + CT/MRI liver + CT chest (lung mets).",
      basics: "PRETEXT staging (I–IV based on how many liver sectors are free of tumor). Falling AFP tracks treatment response!",
      phases: "Cisplatin-based chemo + Surgical resection (or liver transplant for unresectable disease). SIOPEL/PHITT protocols emphasize pre-op chemo."
    },
    {
      id: "lch",
      name: "Langerhans Cell Histiocytosis (LCH)",
      tag: "Great Mimicker!",
      peakAge: "1–4 years",
      presentation: "Classic triad varies: painful 'punched-out' lytic skull/bone lesions, stubborn seborrheic/cradle-cap skin rash (does NOT respond to usual creams!), diabetes insipidus (polyuria/polydipsia), or swollen gums/ears.",
      keyLabs: "Biopsy showing CD1a+ / Langerin (CD207)+ histiocytes (Birbeck granules on EM). Check BRAF V600E mutation! Skeletal survey, labs, LFTs, urine osmolality.",
      basics: "Risk-stratified: Single-system (bone/skin) vs Multisystem ± Risk Organs (liver, spleen, bone marrow — worse prognosis).",
      phases: "Ranges from observation/curettage (single bone) to Vinblastine + Prednisone (and BRAF/MEK inhibitors in refractory cases)."
    },
    {
      id: "gct",
      name: "Germ Cell Tumors (GCT)",
      tag: "AFP & β-hCG Markers",
      peakAge: "Bimodal: <3 yrs & teens",
      presentation: "Mass in ovary/testis (painless!), sacrococcygeal region (infants!), mediastinum, or pineal brain region. Can cause precocious puberty if hormone-secreting.",
      keyLabs: "AFP (Yolk sac tumor!), β-hCG (Choriocarcinoma!), LDH (Dysgerminoma/Seminoma!). Always check markers BEFORE surgery to track clearance/relapse.",
      basics: "Includes teratoma (mature/immature — often surgery alone), yolk sac tumor (most common malignant in young kids), dysgerminoma, and choriocarcinoma.",
      phases: "Complete surgical resection ± Platinum-based chemo (PEB/JEB: Cisplatin/Carboplatin, Etoposide, Bleomycin)."
    },
    {
      id: "rms",
      name: "Rhabdomyosarcoma (RMS)",
      tag: "#1 Soft Tissue Sarcoma",
      peakAge: "2–6 yrs & teens",
      presentation: "Painless enlarging mass anywhere! Classic sites: Head/neck/orbit (proptosis, bloody nose/ear discharge), GU tract (bladder/vagina 'botryoid' grape-like mass, urinary retention!), or extremities.",
      keyLabs: "Biopsy + MRI primary site + CT chest (lungs!) + PET/bone scan + bilateral bone marrow biopsies (esp. alveolar). Check PAX3/PAX7-FOXO1 fusion!",
      basics: "Embryonal (young kids, head/neck/GU, better prognosis) vs Alveolar (teens, extremities/trunk, FOXO1 fusion, worse prognosis). Histology looks like immature skeletal muscle cells.",
      phases: "Risk-adapted multi-agent chemo (VAC: Vincristine, Actinomycin-D, Cyclophosphamide) + local control (surgery and/or radiation)."
    },
    {
      id: "hlh",
      name: "HLH (Hemophagocytic Lymphohistiocytosis)",
      tag: "Hyper-Inflammation",
      peakAge: "Infants (primary) & any age",
      presentation: "Unrelenting high fever, massive hepatosplenomegaly, rash, lymphadenopathy, neuro symptoms (seizures/irritability), looks like refractory sepsis that WON'T respond to antibiotics!",
      keyLabs: "HLH-2004 clues (≥5/8): fever, splenomegaly, ≥2 cytopenias, ↑triglycerides OR ↓fibrinogen, hemophagocytosis (marrow/spleen), ↓NK activity, SKY-HIGH ferritin (>500–10,000+ ng/mL!), ↑sIL-2R (CD25).",
      basics: "Primary/familial (genetic defects in cytotoxic T/NK killing — infants!) vs Secondary (triggered by EBV/infection, malignancy/lymphoma, or autoimmune/MAS). ALWAYS hunt for the trigger!",
      phases: "Urgent immunosuppression (dexamethasone ± etoposide per HLH-94/2004, or targeted biologics like emapalumab/ruxolitinib) + treat trigger ± HSCT for primary/refractory HLH."
    }
  ],

  drugs: [
    {
      id: "vincristine",
      name: "Vincristine",
      class: "Vinca Alkaloid (Microtubule Inhibitor)",
      badge: "NEVER INTRATHECAL!",
      severity: "critical",
      toxicities: "Peripheral neuropathy (jaw pain, foot drop, lost reflexes), severe CONSTIPATION/ileus, SIADH, extravasation (vesicant!). NO major myelosuppression!",
      monitor: "Deep tendon reflexes, gait, bowel movements daily, LFTs/bilirubin (hepatically cleared — hold/reduce if cholestatic!).",
      rescue: "CRITICAL SAFETY: FATAL if given intrathecally! Only given IV in labeled mini-bags. Always pair with scheduled stool softeners/laxatives."
    },
    {
      id: "methotrexate",
      name: "Methotrexate (HD-MTX & IT)",
      class: "Antimetabolite (DHFR Inhibitor)",
      badge: "LEUCOVORIN RESCUE",
      severity: "warning",
      toxicities: "Mucositis, hepatotoxicity, acute kidney injury (crystallizes in acidic urine!), myelosuppression, neurotoxicity (leukoencephalopathy).",
      monitor: "Serum MTX levels, urine pH (must stay alkaline ≥7.0!), strict I/Os, Cr, AST/ALT. AVOID TMP-SMX, NSAIDs, PPIs, penicillins during HD-MTX!",
      rescue: "Leucovorin (folinic acid) rescue given until MTX clears! IV hydration + bicarbonate. Glucarpidase if severe AKI + toxic MTX levels."
    },
    {
      id: "doxorubicin",
      name: "Doxorubicin (Adriamycin)",
      class: "Anthracycline (Topoisomerase II)",
      badge: "CARDIOTOXIC",
      severity: "warning",
      toxicities: "Dose-dependent CARDIOMYOPATHY (lifetime cumulative limit!), severe mucositis, myelosuppression, vesicant extravasation, 'radiation recall'. Benign RED/ORANGE urine!",
      monitor: "Baseline & serial echocardiograms (EF/FS), cumulative lifetime mg/m² dose, central line blood return before infusion!",
      rescue: "Dexrazoxane (iron chelator) given prior to protect the heart in eligible patients/protocols. Warn parents about harmless red urine."
    },
    {
      id: "cyclo",
      name: "Cyclophosphamide / Ifosfamide",
      class: "Alkylating Agents",
      badge: "MESNA PROTECTION",
      severity: "warning",
      toxicities: "Hemorrhagic cystitis (acrolein irritates bladder!), myelosuppression, SIADH, infertility risk. Ifosfamide EXTRA: neurotoxicity (encephalopathy) & Fanconi renal tubulopathy!",
      monitor: "Urinalysis for blood/microhematuria, strict I/Os, neuro checks (especially ifosfamide + low albumin!), serum Phos/K/bicarb.",
      rescue: "MESNA (binds toxic acrolein in bladder!) + aggressive IV hydration. Methylene blue for severe ifosfamide encephalopathy."
    },
    {
      id: "platinum",
      name: "Cisplatin / Carboplatin",
      class: "Platinum Alkylating-like",
      badge: "KIDNEYS & EARS",
      severity: "warning",
      toxicities: "Cisplatin: HIGH nephrotoxicity, ototoxicity (high-frequency hearing loss!), electrolyte wasting (↓Mg, ↓K), SEVERE nausea/vomiting. Carboplatin: MUCH more myelosuppression (↓platelets!), less renal/ear toxicity.",
      monitor: "Serial audiograms (hearing!), Cr/GFR, Mg/K levels, strict I/Os (aggressive pre/post hydration for cisplatin). Watch for carboplatin allergy after cycle 6+!",
      rescue: "Sodium thiosulfate (otoprotection in selected protocols, e.g., localized hepatoblastoma). Aggressive Mg/K replacement & antiemetics."
    },
    {
      id: "asparaginase",
      name: "Pegaspargase / L-Asparaginase",
      class: "Enzyme (Depletes Asparagine)",
      badge: "CLOTS & PANCREAS",
      severity: "critical",
      toxicities: "Anaphylaxis/hypersensitivity (even 'silent inactivation'!), THROMBOSIS (CVST/DVT!), PANCREATITIS (abdominal pain → check lipase!), hyperglycemia, liver dysfunction, ↓fibrinogen.",
      monitor: "Watch closely during infusion (epi at bedside!), glucose, LFTs, amylase/lipase if belly pain, headache → rule out CVST! Fibrinogen/coags.",
      rescue: "IM Epinephrine for anaphylaxis; switch to Erwinia asparaginase if allergic. Note: low fibrinogen alone without bleeding usually isn't treated aggressively during ALL induction."
    },
    {
      id: "cytarabine",
      name: "Cytarabine (Ara-C)",
      class: "Antimetabolite (Pyrimidine Analog)",
      badge: "EYES & CEREBELLUM",
      severity: "warning",
      toxicities: "Profound myelosuppression, fever/flu-like syndrome ('Ara-C syndrome'), rash. HIGH-DOSE Ara-C: CEREBELLAR toxicity (ataxia/nystagmus) + chemical CONJUNCTIVITIS!",
      monitor: "Perform cerebellar exam (finger-to-nose, gait, speech!) BEFORE EVERY high-dose Ara-C dose! Watch eyes for redness/pain.",
      rescue: "STEROID eye drops (dexamethasone/prednisolone) scheduled during & after high-dose Ara-C to prevent painful conjunctivitis."
    },
    {
      id: "etoposide",
      name: "Etoposide (VP-16)",
      class: "Topoisomerase II Inhibitor",
      badge: "INFUSION & 2° AML",
      severity: "warning",
      toxicities: "Myelosuppression, mucositis, alopecia, acute hypotension/allergic reaction if infused too fast, and late risk of secondary AML (11q23 / KMT2A).",
      monitor: "BP and signs of flushing/wheezing during infusion (never infuse faster than 30–60 min!).",
      rescue: "Pause infusion, give fluids/antihistamine/epi if allergic, slow rate on restart if mild."
    },
    {
      id: "dactinomycin",
      name: "Dactinomycin (Actinomycin-D)",
      class: "Antitumor Antibiotic",
      badge: "VOD / LIVER",
      severity: "warning",
      toxicities: "Myelosuppression, severe mucositis, vesicant, radiation recall, and Sinusoidal Obstruction Syndrome / VOD (hepatomegaly, RUQ pain, weight gain, ↑bilirubin, ↓platelets!).",
      monitor: "Daily weight, abdominal girth, RUQ tenderness, bilirubin, platelet refractoriness. Extra caution in young infants & post-radiation.",
      rescue: "Early recognition of VOD (fluid restriction, consult liver/HSCT team; defibrotide for severe cases)."
    },
    {
      id: "sixmp",
      name: "6-Mercaptopurine (6-MP)",
      class: "Oral Antimetabolite (ALL Maintenance)",
      badge: "NO ALLOPURINOL",
      severity: "warning",
      toxicities: "Myelosuppression, hepatotoxicity (↑ALT/AST), mild mucositis. Severe myelosuppression if patient has TPMT or NUDT15 deficiency!",
      monitor: "CBC/ANC & LFTs regularly during maintenance. Confirm dose reductions if patient takes ALLOPURINOL (blocks breakdown → fatal toxicity!).",
      rescue: "Know TPMT/NUDT15 pharmacogenetics before starting. Avoid mixing directly with milk/dairy right at dosing time (reduces absorption slightly — follow center advice)."
    },
    {
      id: "steroids",
      name: "Dexamethasone / Prednisone",
      class: "Corticosteroids (ALL & Brain Edema)",
      badge: "MASKS INFECTION",
      severity: "warning",
      toxicities: "Hyperglycemia, hypertension, dramatic mood swings/rage/insomnia, HUGE appetite, avascular necrosis (AVN — teens/hip pain!), gastritis, masks fever/infection, tumor lysis!",
      monitor: "Blood pressure, blood glucose, GI protection (H2 blocker/PPI if symptomatic), hip/knee pain (AVN screen), behavior support for parents.",
      rescue: "Never stop abruptly after prolonged high-dose courses (adrenal suppression — taper or give stress-dose steroids during severe illness!)."
    },
    {
      id: "rescues",
      name: "Quick Rescue Meds Cheat Sheet",
      class: "Antidotes & Cytoprotectants",
      badge: "KEY PAIRINGS",
      severity: "ok",
      toxicities: "Memorize these 5 pairings for Day 1 and boards — seniors LOVE asking these on rounds!",
      monitor: "Always confirm exact timing relative to the chemo infusion (some must be given BEFORE, some strictly 24–42h AFTER!).",
      rescue: "• Methotrexate → Leucovorin (folinic acid)\n• Cyclo/Ifosfamide → Mesna\n• Doxorubicin → Dexrazoxane\n• High-dose Ara-C → Steroid eye drops\n• High Uric Acid (TLS) → Rasburicase (check G6PD!)"
    },
    {
      id: "deadly-pairs",
      name: "Deadly Drug Pairs (Never Miss!)",
      class: "Critical Safety Interactions",
      badge: "RED ALERT",
      severity: "critical",
      toxicities: "• Vincristine + INTRATHECAL route → FATAL paralysis\n• 6-MP + Allopurinol → Fatal myelosuppression (unless dose reduced)\n• Vincristine + Strong Azoles (voriconazole / posaconazole / itraconazole) → Severe neurotoxicity, ileus, seizures\n• HD-Methotrexate + TMP-SMX / NSAIDs / PPIs → Delayed clearance & severe renal/marrow toxicity\n• Rasburicase or Dapsone + G6PD deficiency → Severe oxidative hemolysis\n• Routine PRBCs + Hyperleukocytosis (WBC >100k) → Leukostasis/stroke",
      monitor: "Double-check every new antimicrobial, prophylaxis, or pain med against the active chemo roadmap BEFORE signing.",
      rescue: "When in doubt, pause and ask oncology pharmacy — especially before prescribing azoles, Bactrim, NSAIDs, or allopurinol."
    }
  ],

  supportive: [
    {
      id: "transfusions",
      title: "Blood Transfusion Thresholds & Products",
      badge: "IRRADIATED",
      summary: "General pediatric oncology thresholds (always check patient-specific orders and active bleeding!):",
      points: [
        "PRBCs: Typically Hb <7 g/dL (stable), or <8–9 g/dL if symptomatic, active chemo/radiation, or respiratory/cardiac illness. Dose: 10–15 mL/kg (slower if severe chronic anemia!).",
        "HOLD routine PRBCs in hyperleukocytosis (WBC >100k) unless unstable — raises blood viscosity!",
        "Platelets: <10,000/µL (prophylactic), <20,000/µL (fever/mucositis/infection/lumbar puncture varies — many use <50k for LP!), <50,000/µL (active bleeding or surgery), <100,000/µL (CNS bleeding).",
        "ALWAYS order LEUKOREDUCED + IRRADIATED products to prevent alloimmunization and fatal Transfusion-Associated GVHD!",
        "Transfusion reaction? STOP immediately, keep IV open with saline, check vitals, notify blood bank & senior."
      ]
    },
    {
      id: "antiemetics",
      title: "Antiemetics & Nausea (CINV)",
      badge: "MATCH EMETIC RISK",
      summary: "Prevent nausea BEFORE it starts — anticipatory nausea is much harder to fix once a child vomits.",
      points: [
        "High Emetic Risk (e.g., Cisplatin, Cyclo, Doxorubicin): 5-HT3 antagonist (ondansetron/palonosetron) + Dexamethasone (unless contraindicated, e.g., brain tumor/ALL protocol) + Aprepitant (NK1 blocker) ± Olanzapine.",
        "Moderate/Low Risk: Scheduled 5-HT3 antagonist ± dexamethasone.",
        "Breakthrough options: Lorazepam (great for anticipatory anxiety/nausea!), metoclopramide (watch for dystonia/EPS — treat with diphenhydramine!), olanzapine.",
        "Avoid unnecessary dexamethasone if it conflicts with leukemia induction or neuro-oncology protocols."
      ]
    },
    {
      id: "mucositis",
      title: "Mucositis & GI Care",
      badge: "ORAL CARE",
      summary: "Painful breakdown of mouth/gut lining lets oral bacteria (e.g., Strep viridans!) enter the bloodstream.",
      points: [
        "Gentle oral hygiene: soft toothbrush, alcohol-free saline/bicarb rinses q4–6h.",
        "Pain control: systemic analgesics (often IV opioid/PCA for severe grade 3–4 mucositis!) — 'magic mouthwash' is limited/optional.",
        "Check for superinfection: white plaques (Candida/thrush → nystatin/fluconazole) or punched-out painful ulcers (HSV → acyclovir!).",
        "STRICT RULE: NO rectal temperatures, NO rectal suppositories, NO enemas during neutropenia or thrombocytopenia!"
      ]
    },
    {
      id: "pain",
      title: "Pain Management Basics",
      badge: "BELIEVE THE CHILD",
      summary: "Oncology pain can be cancer-related, chemo-induced (neuropathy, mucositis), or procedural.",
      points: [
        "Mild: Acetaminophen (⚠️ CAUTION: can mask a fever in neutropenic patients — check temp BEFORE giving and follow unit policy!).",
        "AVOID NSAIDs (ibuprofen/ketorolac) if thrombocytopenia, AKI, mucositis/GI bleed risk, or during HD-Methotrexate!",
        "Moderate-Severe: Scheduled opioids (morphine, hydromorphone) or PCA. ALWAYS prescribe a scheduled laxative with opioids (and with vincristine!).",
        "Neuropathic pain (vincristine jaw/leg/foot pain): Gabapentin or duloxetine per team.",
        "Procedural pain (LP, port access, marrow): Topical lidocaine/EMLA + distraction/child life + sedation when indicated."
      ]
    },
    {
      id: "prophylaxis",
      title: "Standard Prophylaxis",
      badge: "PROPHYLAXIS",
      summary: "Routine protective meds you will see on almost every oncology chart:",
      points: [
        "PJP (Pneumocystis) Prophylaxis: TMP-SMX (Bactrim) typically 2–3 days/week (e.g., weekends). HOLD during high-dose methotrexate! Alternatives: pentamidine, dapsone (check G6PD!), or atovaquone.",
        "Antifungal Prophylaxis: Essential in AML, relapsed ALL, and HSCT (prolonged deep neutropenia) — mold-active agents like posaconazole/voriconazole/micafungin (⚠️ BIG interactions with vincristine!).",
        "HSV Prophylaxis: Acyclovir for high-risk seropositive patients (AML/HSCT).",
        "Bowel Regimen: PEG-3350 (MiraLAX) ± senna whenever on vincristine or opioids!"
      ]
    },
    {
      id: "vaccines",
      title: "Vaccines & Family Safety Rules",
      badge: "NO LIVE VACCINES!",
      summary: "Parents ALWAYS ask about vaccines, school, pets, and sick siblings on Day 1.",
      points: [
        "NO LIVE vaccines (MMR, Varicella, Rotavirus, oral polio, intranasal flu) during chemo and typically for 3–6+ months after therapy ends!",
        "Inactivated (killed) seasonal flu shot IS safe and recommended for the patient and entire household.",
        "Household siblings can usually get MMR/varicella (rare rash precaution) — avoid oral polio/smallpox; wash hands strictly after rotavirus vaccine diaper changes.",
        "Urgent fever rule for parents: T ≥38.3°C once (or ≥38.0°C × 1h) → come to ER/clinic IMMEDIATELY, do NOT give acetaminophen first to 'watch and wait'!"
      ]
    },
    {
      id: "markers-lines",
      title: "Tumor Markers & Central Line Safety",
      badge: "QUICK REFERENCE",
      summary: "Two high-yield Day-1 cheat sheets you will check constantly:",
      points: [
        "AFP: Hepatoblastoma & Yolk sac tumor (note: newborns naturally have higher AFP!).",
        "β-hCG: Choriocarcinoma & some germ cell tumors (check pregnancy test in teens before chemo!).",
        "Urine VMA / HVA: Neuroblastoma (~90% elevated). LDH: Burkitt lymphoma, TLS tumor burden, dysgerminoma.",
        "Ferritin (very high >500–10,000+): HLH red flag! (Also track iron overload in heavily transfused patients.)",
        "CVC Rules: NEVER force-flush a blocked line! Always confirm blood return before vesicant chemo (doxorubicin, vincristine, dactinomycin). Broken/cut external line? Clamp immediately toward the patient & call senior."
      ]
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
        "Verify allergies, G6PD status (before rasburicase/dapsone), & home PJP prophylaxis",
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
        "Check bowel movement count (especially on vincristine/opioids!)",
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
    },
    {
      id: "transfusion-check",
      title: "Pre-Transfusion Safety Check",
      items: [
        "Confirm patient identity & active type/screen (crossmatch)",
        "Verify special product orders: LEUKOREDUCED + IRRADIATED",
        "Check if WBC >100k (avoid routine PRBCs in hyperleukocytosis!)",
        "Verify correct volume (typically 10–15 mL/kg PRBC; check max rate)",
        "Baseline vitals before start, then q15 min initially & per policy",
        "Know reaction stop rule: fever/chills/hives/wheeze → STOP immediately"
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
    { term: "Intrathecal (IT)", def: "Chemo injected directly into the spinal fluid (via lumbar puncture) to kill or prevent hidden cancer cells in the CNS. NEVER vincristine!" },
    { term: "G-CSF", def: "Granulocyte colony-stimulating factor (filgrastim) — stimulates the bone marrow to recover neutrophils faster." },
    { term: "Rasburicase", def: "Enzyme that rapidly breaks down uric acid into soluble allantoin. CONTRAINDICATED in G6PD deficiency (hemolysis!)." },
    { term: "PJP Prophylaxis", def: "Prevention for Pneumocystis jirovecii pneumonia (usually TMP-SMX / Bactrim on weekends) given during intense chemo." },
    { term: "Irradiated Blood", def: "Red cells/platelets treated with radiation to prevent transfusion-associated GVHD in immunocompromised oncology patients." },
    { term: "Leucovorin", def: "Folinic acid rescue given after High-Dose Methotrexate to protect healthy bone marrow and gut cells." },
    { term: "Mesna", def: "Bladder-protecting antidote given with cyclophosphamide/ifosfamide to prevent hemorrhagic cystitis." },
    { term: "Dexrazoxane", def: "Cardioprotective drug given before doxorubicin to reduce long-term heart damage." },
    { term: "VOD / SOS", def: "Veno-occlusive disease (Sinusoidal Obstruction Syndrome) — liver injury from dactinomycin/HSCT (↑weight, hepatomegaly, ↑bili, ↓platelets)." },
    { term: "Typhlitis", def: "Neutropenic enterocolitis — dangerous cecal inflammation (Fever + Neutropenia + RLQ pain). Needs bowel rest + anaerobic antibiotics!" },
    { term: "CVST", def: "Cerebral Venous Sinus Thrombosis — blood clot in brain veins (classic complication of asparaginase/steroids!). Suspect with new severe headache." },
    { term: "DIC", def: "Disseminated Intravascular Coagulation — simultaneous clotting & bleeding (↓platelets, ↓fibrinogen, ↑PT/PTT, ↑D-dimer)." },
    { term: "ATRA", def: "All-trans retinoic acid — emergency life-saving therapy for APL (AML-M3) that forces immature blasts to mature and stops deadly DIC." },
    { term: "AFP / β-hCG", def: "Tumor markers! AFP: Hepatoblastoma & Yolk sac tumor. β-hCG: Choriocarcinoma & some germ cell tumors." },
    { term: "VMA / HVA", def: "Urine catecholamine breakdown products elevated in ~90% of Neuroblastoma cases." },
    { term: "MIBG Scan", def: "Special nuclear medicine scan used to stage and track Neuroblastoma (taken up by sympathetic nerve cells)." },
    { term: "PRETEXT", def: "Pre-treatment extent of disease staging system used for pediatric liver tumors (Hepatoblastoma)." },
    { term: "Extravasation", def: "Leakage of IV chemo out of the vein into surrounding tissue. STOP infusion, aspirate drug before pulling cannula, check warm vs cold!" },
    { term: "Vesicant", def: "A chemo drug (e.g., doxorubicin, vincristine, dactinomycin) that causes severe tissue blistering/necrosis if it leaks outside a vein." },
    { term: "HLH", def: "Hemophagocytic Lymphohistiocytosis — life-threatening hyper-inflammatory storm (fever, splenomegaly, cytopenias, sky-high ferritin, ↓fibrinogen, ↑triglycerides)." },
    { term: "Ferritin", def: "Iron-storage protein & acute-phase marker. Levels in the thousands (especially >10,000 ng/mL) are a major red flag for HLH!" },
    { term: "Galactomannan", def: "Fungal cell wall antigen blood/BAL test used to screen for invasive Aspergillus in persistent febrile neutropenia." },
    { term: "FOXO1", def: "Key fusion gene marker (PAX3/PAX7-FOXO1) defining high-risk alveolar Rhabdomyosarcoma." },
    { term: "Botryoid", def: "'Grape-like' polypoid tumor appearance classic for embryonal Rhabdomyosarcoma arising in bladder, vagina, or nasal passages." }
  ],

  flashcards: [
    { cat: "Emergencies", q: "What defines Febrile Neutropenia (FN)?", a: "Single temp ≥38.3°C (101°F) OR ≥38.0°C (100.4°F) sustained ≥1 hour, PLUS ANC <500/µL (or expected to drop <500 in 48h)." },
    { cat: "Emergencies", q: "Antibiotic time-to-needle goal in Febrile Neutropenia?", a: "Within 60 minutes of triage/presentation. Draw blood cultures first, but NEVER delay antibiotics waiting for labs or a peripheral draw." },
    { cat: "Emergencies", q: "What are the 4 classic electrolyte abnormalities in TLS?", a: "↑ Potassium, ↑ Phosphate, ↑ Uric Acid, and ↓ Calcium (phosphate binds calcium)." },
    { cat: "Drugs", q: "Before giving Rasburicase, what MUST you screen for?", a: "G6PD deficiency! It can cause life-threatening oxidative hemolysis and methemoglobinemia." },
    { cat: "Diseases", q: "Key difference between COG and SIOP approach to Wilms tumor?", a: "COG typically performs UPFRONT nephrectomy first. SIOP gives PRE-OP chemotherapy first to shrink the tumor before surgery." },
    { cat: "Diseases", q: "How do you distinguish Wilms tumor from Neuroblastoma on exam?", a: "Wilms: smooth, unilateral, rarely crosses midline, child looks well. Neuroblastoma: firm, irregular, CROSSES midline, child often looks ill." },
    { cat: "Emergencies", q: "What should you NEVER do to a child with a large mediastinal mass (SVC syndrome)?", a: "Do NOT lay them flat and do NOT sedate/paralyze them — loss of airway tone can cause fatal complete airway collapse." },
    { cat: "Emergencies", q: "Which leukemia has higher risk of leukostasis: AML or ALL?", a: "AML — myeloblasts are larger and stickier than lymphoblasts, so they sludge in brain/lung vessels at lower WBC counts." },
    { cat: "Supportive", q: "Why NO rectal temps or suppositories in oncology patients?", a: "Tiny mucosal tears allow gut bacteria straight into the bloodstream (sepsis) or trigger bleeding during thrombocytopenia." },
    { cat: "Math", q: "What is the Mosteller formula for BSA (m²)?", a: "√( (Height in cm × Weight in kg) / 3600 )." },
    { cat: "Drugs", q: "Which chemo drug is FATAL if injected intrathecally (IT)?", a: "Vincristine! It causes devastating ascending paralysis and death if ever given into the spinal fluid." },
    { cat: "Drugs", q: "What rescue drug protects normal cells after High-Dose Methotrexate?", a: "Leucovorin (folinic acid) — plus IV hydration and alkaline urine (pH ≥7.0)." },
    { cat: "Drugs", q: "Which drug causes hemorrhagic cystitis, and what prevents it?", a: "Cyclophosphamide & Ifosfamide. Prevented with MESNA + aggressive IV hydration." },
    { cat: "Drugs", q: "Why check a patient's urine turning red/orange on Doxorubicin?", a: "Harmless expected discoloration from the drug itself — reassure parents! Real danger is cumulative cardiotoxicity (monitor Echo)." },
    { cat: "Drugs", q: "What bedside neuro exam do you do BEFORE every High-Dose Cytarabine dose?", a: "Cerebellar exam (finger-to-nose, gait, speech, nystagmus) — plus give steroid eye drops for conjunctivitis!" },
    { cat: "Drugs", q: "Major drug-drug danger with 6-MP (ALL maintenance)?", a: "ALLOPURINOL blocks 6-MP breakdown and causes life-threatening myelosuppression unless 6-MP dose is drastically reduced!" },
    { cat: "Drugs", q: "Top 3 serious toxicities of Pegaspargase / L-Asparaginase?", a: "Anaphylaxis, Thrombosis (like CVST!), and Pancreatitis (also hyperglycemia & ↓fibrinogen)." },
    { cat: "Emergencies", q: "Classic triad of Typhlitis (neutropenic enterocolitis)?", a: "Fever + Neutropenia + Right Lower Quadrant (RLQ) abdominal pain. Needs bowel rest + anaerobic antibiotic coverage!" },
    { cat: "Emergencies", q: "First-line life-saving drug for chemo anaphylaxis?", a: "IM Epinephrine (0.01 mg/kg into mid-outer thigh) — AFTER stopping the infusion immediately!" },
    { cat: "Emergencies", q: "What is Cushing's Triad (late sign of increased ICP/herniation)?", a: "Hypertension + Bradycardia + Irregular respirations. Do NOT do an LP!" },
    { cat: "Diseases", q: "Classic X-ray finding: Osteosarcoma vs Ewing Sarcoma?", a: "Osteosarcoma: metaphysis, 'sunburst' + Codman triangle (radioresistant). Ewing: diaphysis, 'onion-skin', t(11;22) (radiosensitive!)." },
    { cat: "Diseases", q: "Most common presenting sign of Retinoblastoma?", a: "Leukocoria (white pupillary reflex in flash photos) and strabismus. Never biopsy the eye!" },
    { cat: "Diseases", q: "What tumor marker is sky-high in Hepatoblastoma & Yolk Sac tumors?", a: "AFP (Alpha-fetoprotein)!" },
    { cat: "Diseases", q: "Classic CD marker + gene mutation in Langerhans Cell Histiocytosis (LCH)?", a: "CD1a+ / Langerin (CD207)+ histiocytes, often with BRAF V600E mutation." },
    { cat: "Supportive", q: "Why must blood products be IRRADIATED for pediatric oncology patients?", a: "To kill donor lymphocytes and prevent fatal Transfusion-Associated Graft-vs-Host Disease (TA-GVHD)." },
    { cat: "Supportive", q: "Which vaccines are strictly AVOIDED during active chemo?", a: "ALL LIVE vaccines (MMR, Varicella, Rotavirus, oral polio, intranasal flu). Killed flu shot IS safe!" },
    { cat: "Emergencies", q: "Extravasation: WARM vs COLD compress?", a: "Vincas (vincristine) → WARM compress (+ hyaluronidase). Anthracyclines (doxorubicin) → COLD compress (+ dexrazoxane). Always STOP & aspirate BEFORE pulling the cannula!" },
    { cat: "Emergencies", q: "Febrile neutropenia STILL febrile on Day 4–5+ — what must you think of?", a: "Invasive fungal infection (mold/Aspergillus, Candida)! Re-examine skin/sinuses/CVC/perianal, get chest CT + galactomannan, and discuss empiric antifungal." },
    { cat: "Drugs", q: "Why avoid Voriconazole/Posaconazole during Vincristine therapy?", a: "Azoles strongly inhibit CYP3A4 → toxic vincristine buildup → severe neuropathy, paralytic ileus, SIADH, or seizures!" },
    { cat: "Diseases", q: "Embryonal vs Alveolar Rhabdomyosarcoma (RMS)?", a: "Embryonal: younger kids, head/neck/GU ('botryoid' grape-like!), better prognosis. Alveolar: teens, extremities, FOXO1 fusion, worse prognosis." },
    { cat: "Diseases", q: "Classic lab clues for HLH (Hemophagocytic Lymphohistiocytosis)?", a: "Prolonged fever + splenomegaly + ≥2 cytopenias + SKY-HIGH ferritin + ↑triglycerides + ↓fibrinogen + ↑sIL-2R." },
    { cat: "Math", q: "When do pediatric chemo protocols often avoid BSA and use mg/kg instead?", a: "Infants (<10 kg or <1 year old)! Young infants have higher body-water/BSA ratios — always check protocol dosing rules and BSA caps." }
  ],

  quiz: [
    {
      q: "A 4-year-old on ALL induction comes to the ER with T 38.5°C and ANC 220/µL. He looks comfortable and smiling. What is the single most important time-critical action?",
      options: [
        "Reassure and send home with oral amoxicillin",
        "Wait for CBC/CRP/CXR results before giving antibiotics",
        "Draw blood cultures and start IV anti-pseudomonal antibiotics within 60 minutes",
        "Give acetaminophen and recheck temp in 2 hours"
      ],
      ans: 2,
      exp: "Smiling does NOT rule out sepsis in neutropenia! Fever ≥38.3°C + ANC <500 = Febrile Neutropenia: cultures + broad-spectrum IV beta-lactam within 60 minutes."
    },
    {
      q: "A teen with Burkitt lymphoma starts chemo and develops K+ 6.1, Phos 7.8, Uric acid 12.4, and Ca 6.9. Which drug directly breaks down EXISTING uric acid?",
      options: ["Allopurinol", "Rasburicase", "Leucovorin", "Mesna"],
      ans: 1,
      exp: "Rasburicase breaks down existing uric acid into soluble allantoin (screen for G6PD deficiency first!). Allopurinol only prevents NEW uric acid from forming."
    },
    {
      q: "A 2-year-old has a painless, smooth right flank mass that does NOT cross the midline. The child looks healthy. What is the classic COG vs SIOP difference?",
      options: [
        "COG gives radiation first; SIOP observes only",
        "COG does upfront nephrectomy; SIOP gives pre-op chemo first",
        "COG uses MIBG scan; SIOP checks urinary VMA/HVA",
        "There is no difference — both biopsy the mass through the belly"
      ],
      ans: 1,
      exp: "This is Wilms tumor! COG (North America) performs upfront nephrectomy before chemo, whereas SIOP (Europe/International) gives pre-op chemo first to shrink the tumor."
    },
    {
      q: "Which medication order should immediately trigger a safety stop if written as 'INTRATHECAL (IT)'?",
      options: ["Methotrexate", "Cytarabine", "Hydrocortisone", "Vincristine"],
      ans: 3,
      exp: "NEVER give Vincristine intrathecally — it is uniformly fatal! Only methotrexate, cytarabine, and hydrocortisone are given IT."
    },
    {
      q: "A child with T-cell ALL has a huge anterior mediastinal mass and can only breathe while leaning forward. He needs a tissue diagnosis. What is the safest rule?",
      options: [
        "Give general anesthesia and lie flat for a fast CT scan",
        "Give IV midazolam so he stops crying before biopsy",
        "Keep him UPRIGHT, avoid sedation, and seek the least-invasive diagnostic sample",
        "Start high-dose ibuprofen to shrink the mass"
      ],
      ans: 2,
      exp: "Sedation or lying flat can cause complete airway collapse in SVC/mediastinal syndrome. Keep upright and avoid anesthesia!"
    },
    {
      q: "A 6-year-old receiving High-Dose Methotrexate has a rising creatinine and acidic urine (pH 5.5). What rescue drug and supportive steps are critical?",
      options: [
        "Mesna + restrict fluids",
        "Leucovorin + IV hydration + urine alkalinization (pH ≥7.0)",
        "Dexrazoxane + steroid eye drops",
        "Allopurinol + calcium infusion"
      ],
      ans: 1,
      exp: "Methotrexate precipitates in acidic urine! Alkalinize urine (≥7.0), hyperhydrate, and give Leucovorin rescue until levels clear."
    },
    {
      q: "Which drug-toxicity-rescue pairing is CORRECT?",
      options: [
        "Doxorubicin → Cardiomyopathy → Mesna",
        "Cyclophosphamide → Hemorrhagic cystitis → Dexrazoxane",
        "High-dose Cytarabine → Conjunctivitis → Steroid eye drops",
        "Cisplatin → Thrombosis → Leucovorin"
      ],
      ans: 2,
      exp: "High-dose Cytarabine (Ara-C) causes chemical conjunctivitis (prevented with steroid eye drops!) and cerebellar toxicity (do a neuro exam before every dose!)."
    },
    {
      q: "A 9-year-old with AML (ANC 50/µL) develops fever and severe right lower quadrant (RLQ) pain with guarding. Best next management concept?",
      options: [
        "Give loperamide and a cleansing enema",
        "Treat as suspected Typhlitis: NPO, abdominal US/CT, and add anaerobic antibiotic coverage",
        "Check rectal temperature to confirm fever",
        "Send home with oral cephalexin"
      ],
      ans: 1,
      exp: "Fever + Neutropenia + RLQ pain = Typhlitis until proven otherwise. Keep NPO, image (US first-line), and add anaerobic coverage (e.g., metronidazole if on cefepime). Never give enemas or rectal temps!"
    },
    {
      q: "A patient mid-infusion of Pegaspargase suddenly develops wheezing, hives, and BP 68/40. What is the FIRST drug to administer?",
      options: ["IV Diphenhydramine", "IV Hydrocortisone", "IM Epinephrine (0.01 mg/kg)", "Nebulized normal saline"],
      ans: 2,
      exp: "Stop the infusion immediately and give IM Epinephrine FIRST! Antihistamines and steroids are secondary adjuncts and do not reverse airway collapse or shock."
    },
    {
      q: "A 14-year-old boy has 6 weeks of night-time distal femur pain. X-ray shows a 'sunburst' pattern. What is the most common site of metastasis to check?",
      options: ["Lungs (CT chest)", "Spleen", "Thyroid", "Pancreas"],
      ans: 0,
      exp: "Osteosarcoma classically hits the metaphysis near the knee during the teen growth spurt and spreads hematogenously to the LUNGS first."
    },
    {
      q: "A 18-month-old has an abdominal mass, normal kidneys, and AFP >50,000 ng/mL. What is the top diagnosis?",
      options: ["Wilms Tumor", "Neuroblastoma", "Hepatoblastoma", "Hodgkin Lymphoma"],
      ans: 2,
      exp: "Hepatoblastoma classically occurs under age 3 with a sky-high AFP (also seen in yolk sac germ cell tumors). Neuroblastoma elevates urinary VMA/HVA."
    },
    {
      q: "A newly diagnosed AML patient presents with WBC 210,000/µL and Hb 6.8 g/dL, currently breathing comfortably. Why should you HOLD a routine PRBC transfusion?",
      options: [
        "AML blasts destroy donated red blood cells immediately",
        "Raising hematocrit increases blood viscosity and can trigger fatal leukostasis/stroke",
        "PRBCs cause hypercalcemia in AML",
        "Red blood cells cannot be irradiated for AML patients"
      ],
      ans: 1,
      exp: "In hyperleukocytosis, blood is already thick sludge. Transfusing RBCs sharply spikes viscosity and worsens brain/lung sludging unless the patient is hemodynamically unstable."
    },
    {
      q: "Which vaccine should a 5-year-old on active ALL maintenance therapy RECEIVE this season?",
      options: ["MMR booster", "Live intranasal flu mist", "Inactivated (killed) injected flu shot", "Varicella vaccine"],
      ans: 2,
      exp: "All LIVE vaccines (MMR, varicella, intranasal flu, rotavirus, oral polio) are contraindicated during active chemo. The killed flu shot is safe and recommended!"
    },
    {
      q: "Which blood product modification prevents fatal Transfusion-Associated GVHD in oncology patients?",
      options: ["Irradiation", "Double warming", "Splitting into aliquots", "Adding calcium"],
      ans: 0,
      exp: "Irradiating cellular blood products (PRBCs & platelets) inactivates donor T-lymphocytes so they cannot attack the immunosuppressed child."
    },
    {
      q: "A child on ALL maintenance takes daily oral 6-MP. Which medication causes dangerous 6-MP buildup & severe marrow suppression if added without dose reduction?",
      options: ["Ondansetron", "Allopurinol", "PEG-3350 (MiraLAX)", "Nystatin"],
      ans: 1,
      exp: "Allopurinol inhibits xanthine oxidase, which breaks down 6-MP. Combining them at full dose causes severe, potentially fatal myelosuppression!"
    },
    {
      q: "During a peripheral IV infusion of Vincristine, the child cries with sudden burning and swelling at the IV site. What is the FIRST bedside action?",
      options: [
        "Pull the IV cannula straight out immediately",
        "Flush the IV briskly with normal saline to dilute the drug",
        "STOP the infusion, leave the cannula in place to aspirate leftover drug, and notify senior (warm compress for vincas!)",
        "Put an ice pack on it and continue the infusion in 10 minutes"
      ],
      ans: 2,
      exp: "For vesicant extravasation: STOP infusion immediately, leave cannula in to gently aspirate residual drug, mark margins, and call senior! Vincas use WARM compress + hyaluronidase (whereas doxorubicin uses COLD compress + dexrazoxane)."
    },
    {
      q: "A patient with AML remains febrile on Day 5 of broad-spectrum IV antibiotics with ANC <100/µL and negative blood cultures. What major infection class must you evaluate & cover?",
      options: [
        "Stop all antibiotics and observe",
        "Invasive fungal infection (e.g., Aspergillus/Candida) — consider chest CT, galactomannan, and empiric antifungal",
        "Give a live MMR vaccine to boost immunity",
        "Switch to oral amoxicillin"
      ],
      ans: 1,
      exp: "Persistent fever ≥4–5 days during prolonged severe neutropenia (>7 days, especially AML/HSCT) triggers invasive fungal workup (HRCT chest, galactomannan/β-D-glucan) and empiric antifungal therapy per center guideline."
    },
    {
      q: "A child with ALL on weekly Vincristine is started on Voriconazole for a lung fungal infection. Why is this a dangerous drug pair?",
      options: [
        "Voriconazole causes acute renal stones with vincristine",
        "Azole antifungals strongly block CYP3A4, causing severe vincristine neurotoxicity, ileus, and seizures",
        "Vincristine turns voriconazole into heparin",
        "They cause instant red urine"
      ],
      ans: 1,
      exp: "Strong azoles (voriconazole, posaconazole, itraconazole) inhibit vincristine breakdown and can trigger catastrophic neuropathy, paralytic ileus, SIADH, or seizures! Consider micafungin/amphotericin alternatives per protocol."
    },
    {
      q: "A 14-month-old has 10 days of persistent fever, massive splenomegaly, Hb 7.2, Plt 38k, ANC 400, fibrinogen 95, triglycerides 420, and ferritin 18,000 ng/mL. Top diagnosis to rule out urgently?",
      options: [
        "Simple viral URI",
        "Wilms Tumor",
        "HLH (Hemophagocytic Lymphohistiocytosis)",
        "Benign iron deficiency anemia"
      ],
      ans: 2,
      exp: "Persistent fever + splenomegaly + ≥2 cytopenias + low fibrinogen/high triglycerides + SKY-HIGH ferritin screams HLH — a life-threatening hyper-inflammatory emergency!"
    }
  ]
};
