import type { SyllabusUnit } from '../../types/study';

export const BIOLOGY_PART2_UNITS: SyllabusUnit[] = [
  {
    id: 'bio_u4',
    number: 4,
    title: 'Respiration, Excretion & Homeostasis',
    description:
      'Aerobic/anaerobic respiration, oxygen debt, kidney nephrons, nervous reflex arcs, mammalian eye, hormones & thermoregulation.',
    topics: [
      {
        id: 'bio_4_1_resp',
        unitId: 'bio_u4',
        code: 'B4.1',
        title: 'Respiration & Oxygen Debt',
        subtitle:
          'Aerobic (C₆H₁₂O₆ + 6O₂), anaerobic lactic acid/yeast ethanol, respirometer & oxygen debt repayment',
        estimatedMinutes: 16,
        learningObjectives: [
          'State word and balanced chemical equations for aerobic respiration and compare ATP yield with anaerobic respiration.',
          'Compare anaerobic respiration in mammalian muscles (lactic acid) and yeast (ethanol + CO₂).',
          'Explain oxygen debt after vigorous exercise and how lactic acid is cleared in the liver.',
        ],
        keyTerms: [
          {
            term: 'Oxygen Debt',
            definition:
              'Extra oxygen required after vigorous exercise to oxidise accumulated lactic acid back into glucose/CO₂ + H₂O in the liver.',
          },
          {
            term: 'Aerobic Respiration',
            definition:
              'Chemical reactions in cells using oxygen to break down nutrient molecules (glucose) and release large amounts of energy.',
          },
          {
            term: 'Anaerobic Respiration',
            definition:
              'Release of relatively small amounts of energy from glucose without oxygen (producing lactic acid in muscles or ethanol + CO₂ in yeast).',
          },
          {
            term: 'Respirometer',
            definition:
              'Apparatus with soda lime (absorbs CO₂) used to measure oxygen consumption rate by germinating seeds or invertebrates.',
          },
        ],
        notes: [
          {
            heading: 'Aerobic vs Anaerobic Respiration',
            summary:
              'Cells transfer energy from glucose continuously for active transport, protein synthesis, muscle contraction, cell division, and keeping body temperature constant.',
            comparison: {
              headers: ['Type', 'Balanced / Word Equation', 'Energy & Location'],
              rows: [
                [
                  'Aerobic (most cells)',
                  'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
                  'High energy yield; completes inside mitochondria',
                ],
                [
                  'Anaerobic (mammalian muscle)',
                  'Glucose → Lactic acid (NO CO₂ produced)',
                  'Low energy yield; occurs in cytoplasm during oxygen shortage',
                ],
                [
                  'Anaerobic (yeast & plants)',
                  'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
                  'Low energy yield; used in bread-making (CO₂) and brewing (ethanol)',
                ],
              ],
            },
          },
          {
            heading: 'Repaying Oxygen Debt & Seed/Soil Respiration',
            summary:
              'During sprinting, oxygen delivery cannot keep pace with ATP demand; afterwards heart and breathing rates stay elevated to repay oxygen debt.',
            points: [
              'Lactic acid lowers muscle pH causing fatigue and cramp; it diffuses into blood plasma and travels to the liver.',
              'Extra oxygen taken in during deep fast recovery breathing is used by liver cells to aerobically respire part of the lactic acid and convert the rest back into glucose/glycogen.',
              'Soil decomposers & germinating seeds (CIE MS 1.1 Q5 & 1.2 Q1): Germinating seeds respire rapidly using warm moisture and oxygen; soil bacteria and fungi respire dead matter releasing CO₂ into the atmosphere.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_respiration_oxygen_debt.svg',
              alt: 'Comparison of aerobic respiration in mitochondria versus anaerobic respiration in human muscle and yeast, with a 4-step oxygen debt recovery strip',
              caption: 'Respiration & Oxygen Debt: equations, ATP release, yeast fermentation, and how the liver repays lactic acid.',
            },
            examinerTip:
              'Never write that respiration "produces energy" or "creates energy"—say it RELEASES energy (from glucose) for cellular processes.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b4_1r',
            topicId: 'bio_4_1_resp',
            category: 'Application',
            front: 'Where and how is lactic acid removed after sprint exercise?',
            back: 'Transported in blood plasma to the liver, where it is broken down aerobically using extra oxygen (repaying oxygen debt).',
          },
          {
            id: 'fc_b4_1r_2',
            topicId: 'bio_4_1_resp',
            category: 'Formula',
            front: 'Write the balanced chemical equation for aerobic respiration.',
            back: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (+ energy released).',
          },
          {
            id: 'fc_b4_1r_3',
            topicId: 'bio_4_1_resp',
            category: 'Application',
            front: 'Why does soda lime sit inside a simple respirometer tube containing woodlice?',
            back: 'Soda lime absorbs all CO₂ released by respiration so any drop in gas volume measures O₂ uptake directly.',
          },
          {
            id: 'fc_b4_1r_4',
            topicId: 'bio_4_1_resp',
            category: 'Definition',
            front: 'Does anaerobic respiration in human muscle produce carbon dioxide?',
            back: 'No! Glucose is converted into lactic acid only (whereas yeast anaerobic respiration produces ethanol + CO₂).',
          },
          {
            id: 'fc_b4_1r_5',
            topicId: 'bio_4_1_resp',
            category: 'Application',
            front: 'Why do heart rate and breathing rate remain high for several minutes after finishing a 400 m race?',
            back: 'To supply extra oxygen to the liver to oxidise lactic acid (repay oxygen debt) and maintain blood transport of lactic acid and CO₂.',
          },
        ],
        questions: [
          {
            id: 'q_b4_1r',
            topicId: 'bio_4_1_resp',
            unitId: 'bio_u4',
            difficulty: 'Core',
            question: 'What are the products of anaerobic respiration in yeast?',
            options: [
              'Lactic acid only',
              'Ethanol and carbon dioxide',
              'Glucose and oxygen',
              'Water and carbon dioxide',
            ],
            correctIndex: 1,
            explanation: 'Yeast ferments glucose into ethanol and CO₂.',
            marks: 1,
          },
          {
            id: 'q_b4_1r_2',
            topicId: 'bio_4_1_resp',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Which organ breaks down lactic acid produced during vigorous anaerobic muscle activity?',
            options: ['Kidney', 'Pancreas', 'Liver', 'Spleen'],
            correctIndex: 2,
            explanation:
              'Lactic acid is transported via blood to the liver where it is oxidised using the oxygen debt.',
            marks: 1,
          },
          {
            id: 'q_b4_1r_3',
            topicId: 'bio_4_1_resp',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'In a respirometer containing germinating peas and soda lime, a coloured oil drop moves 18 mm toward the tube in 6 minutes. Why does it move?',
            options: [
              'Peas release oxygen gas',
              'Peas absorb oxygen for respiration while released CO₂ is absorbed by soda lime, reducing gas volume',
              'Soda lime evaporates water',
              'Anaerobic respiration releases nitrogen',
            ],
            correctIndex: 1,
            explanation:
              'Because CO₂ is absorbed by soda lime, oxygen uptake reduces internal gas pressure and pulls the drop inward.',
            marks: 2,
          },
          {
            id: 'q_b4_1r_4',
            topicId: 'bio_4_1_resp',
            unitId: 'bio_u4',
            difficulty: 'Core',
            question:
              'Why is aerobic respiration much more efficient per glucose molecule than anaerobic respiration?',
            options: [
              'Glucose is completely oxidised to CO₂ and H₂O instead of partially broken down to lactic acid or ethanol',
              'Anaerobic respiration uses mitochondria faster',
              'Aerobic respiration happens only in plants',
              'Oxygen turns lactic acid into starch',
            ],
            correctIndex: 0,
            explanation:
              'Complete oxidation extracts far more chemical energy per mole of glucose than incomplete breakdown.',
            marks: 2,
          },
          {
            id: 'q_b4_1r_5',
            topicId: 'bio_4_1_resp',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'In dough making, why does yeast cause bread dough to rise before baking, and why does alcohol disappear during baking?',
            options: [
              'Lactic acid gas expands the dough; baking condenses ethanol back into glucose',
              'Anaerobic CO₂ bubbles inflate dough; ethanol evaporates at oven temperatures',
              'Aerobic O₂ bubbles inflate dough; baking turns ethanol into carbon dioxide',
              'Water vapour bubbles inflate dough; yeast converts ethanol back into starch',
            ],
            correctIndex: 1,
            explanation: 'Trapped CO₂ gas makes bread rise while oven heat evaporates ethanol and kills yeast.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_4_2',
        unitId: 'bio_u4',
        code: 'B4.2',
        title: 'Excretion, Liver & Kidneys',
        subtitle:
          'Deamination of excess amino acids to urea, ultrafiltration in glomerulus, selective reabsorption & osmoregulation',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish excretion from egestion and list lungs, kidneys, and skin excretory roles.',
          'Explain deamination in the liver converting excess amino acids into ammonia → urea + carbohydrates.',
          'Trace nephron ultrafiltration (Bowman’s capsule), selective reabsorption of glucose, and water reabsorption.',
        ],
        keyTerms: [
          {
            term: 'Deamination',
            definition:
              'Removal of the nitrogen-containing amino group from excess amino acids in the liver to form urea (for excretion) and a carbohydrate store/respiratory fuel.',
          },
          {
            term: 'Excretion',
            definition:
              'Removal of toxic materials, metabolic waste products (e.g. urea, CO₂), and substances in excess of requirements.',
          },
          {
            term: 'Ultrafiltration',
            definition:
              'High-pressure filtration of small molecules (water, glucose, urea, ions) from glomerulus capillaries into Bowman’s capsule.',
          },
          {
            term: 'Selective Reabsorption',
            definition:
              'Active transport of all glucose and needed ions/water back from the nephron tubule into surrounding capillaries.',
          },
        ],
        notes: [
          {
            heading: 'Liver Deamination & Assimilation',
            summary:
              'Excess amino acids cannot be stored in the body, so the liver breaks them down safely before toxic ammonia accumulates.',
            points: [
              'Deamination splits off the nitrogenous –NH₂ group, converting toxic ammonia immediately into less toxic urea.',
              'The remaining carbon skeleton is converted into glucose/glycogen for respiration or storage.',
              'Urea travels dissolved in blood plasma from the liver (hepatic vein) to the kidneys (renal artery) for excretion in urine.',
            ],
          },
          {
            heading: 'Nephron Filtering & Selective Reabsorption',
            summary:
              'Each kidney contains millions of nephrons balancing blood water potential and clearing urea.',
            points: [
              'Glomerulus & Bowman’s capsule: narrower efferent arteriole creates high blood pressure forcing water, glucose, urea, and mineral ions into filtrate; large plasma proteins and RBCs stay in blood.',
              'Proximal convoluted tubule: 100% of glucose is reabsorbed into blood by active transport (so healthy urine contains zero glucose).',
              'Loop of Henle & Collecting Duct: water and salts are reabsorbed according to blood water potential (controlled by ADH) leaving concentrated urea, excess salts, and water as urine.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_kidney_nephron.svg',
              alt: 'Illustrated kidney nephron showing ultrafiltration, selective reabsorption, loop of Henle, collecting duct, liver deamination, and ADH osmoregulation',
              caption: 'Kidney Nephron & Excretion: blood filtering, total glucose reabsorption, liver urea production, and ADH water control.',
            },
            examinerTip:
              'CIE MS 2.3 Q4 rules: Write "hepatic portal vein" in full (REJECT "HPV"). Define deamination as removal of the amino group / –NH₂ / nitrogen-containing part (REJECT "nitrogen" unqualified) → ammonia → urea. Never confuse excretion with egestion (faeces).',
          },
        ],
        flashcards: [
          {
            id: 'fc_b4_2',
            topicId: 'bio_4_2',
            category: 'Definition',
            front: 'Which organ produces urea and which organ excretes it?',
            back: 'Produced by the liver (by deamination of excess amino acids); excreted by the kidneys in urine.',
          },
          {
            id: 'fc_b4_2b',
            topicId: 'bio_4_2',
            category: 'Application',
            front: 'Why are red blood cells and plasma proteins absent from glomerular filtrate?',
            back: 'They are too large to pass through the capillary basement membrane pores during ultrafiltration.',
          },
          {
            id: 'fc_b4_2c',
            topicId: 'bio_4_2',
            category: 'Application',
            front: 'Why does a healthy person’s urine contain urea and salts but ZERO glucose?',
            back: 'All filtered glucose is selectively reabsorbed back into capillaries in the kidney nephron by active transport.',
          },
          {
            id: 'fc_b4_2d',
            topicId: 'bio_4_2',
            category: 'Definition',
            front: 'Distinguish excretion from egestion.',
            back: 'Excretion removes metabolic wastes (CO₂, urea); egestion removes undigested food (faeces) from the anus.',
          },
          {
            id: 'fc_b4_2e',
            topicId: 'bio_4_2',
            category: 'Application',
            front: 'What happens to urine volume and concentration on a hot dry day when drinking little water?',
            back: 'More water is reabsorbed in kidney tubules, producing a smaller volume of darker, more concentrated urine.',
          },
        ],
        questions: [
          {
            id: 'q_b4_2',
            topicId: 'bio_4_2',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Which substances are normally reabsorbed 100% in the kidney tubule of a healthy person?',
            options: ['Urea', 'Glucose', 'Excess salts', 'Creatinine'],
            correctIndex: 1,
            explanation:
              'All filtered glucose is reabsorbed by active transport so none appears in urine.',
            marks: 1,
          },
          {
            id: 'q_b4_2_2',
            topicId: 'bio_4_2',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Where does deamination of excess amino acids take place, and what nitrogenous waste is formed?',
            options: [
              'Kidney cortex; uric acid',
              'Liver; urea',
              'Small intestine; amino acids',
              'Bladder; ammonia gas',
            ],
            correctIndex: 1,
            explanation: 'Liver hepatocytes deaminate excess amino acids to form urea.',
            marks: 1,
          },
          {
            id: 'q_b4_2_3',
            topicId: 'bio_4_2',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Compared with the renal artery entering the kidney, blood leaving in the renal vein has:',
            options: [
              'Higher urea and higher oxygen',
              'Lower urea and lower oxygen',
              'Higher glucose and higher urea',
              'More red blood cells and higher carbon dioxide',
            ],
            correctIndex: 1,
            explanation:
              'Kidneys excrete urea into urine and consume O₂ in active transport, so renal vein blood has less urea and less O₂.',
            marks: 2,
          },
          {
            id: 'q_b4_2_4',
            topicId: 'bio_4_2',
            unitId: 'bio_u4',
            difficulty: 'Core',
            question:
              'Which pair of organs both excrete carbon dioxide or urea produced by cellular metabolism?',
            options: [
              'Rectum and pancreas',
              'Lungs (CO₂) and kidneys (urea)',
              'Gall bladder and trachea',
              'Oesophagus and bladder',
            ],
            correctIndex: 1,
            explanation: 'Lungs excrete respiratory CO₂; kidneys excrete metabolic urea.',
            marks: 1,
          },
          {
            id: 'q_b4_2_5',
            topicId: 'bio_4_2',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Why is high hydrostatic blood pressure essential inside the glomerulus?',
            options: [
              'To force water, glucose, urea, and ions across capillary walls into Bowman’s capsule',
              'To push red blood cells into urine',
              'To denature plasma proteins',
              'To convert glucose into glycogen inside the nephron',
            ],
            correctIndex: 0,
            explanation: 'Ultrafiltration relies on high pressure driven by the narrower efferent arteriole.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_4_3',
        unitId: 'bio_u4',
        code: 'B4.3',
        title: 'Nervous System, Eye, Hormones & Homeostasis',
        subtitle:
          'Reflex arc, synapse neurotransmitters, pupil reflex, distant/near accommodation, rods vs cones, insulin/glucagon & skin',
        estimatedMinutes: 20,
        learningObjectives: [
          'Trace a reflex arc (receptor → sensory → relay → motor neurone → effector) and neurotransmitter diffusion across synapses.',
          'Explain pupil reflex (circular vs radial iris muscles), retina rods vs cones, and lens accommodation (distant vs near focus).',
          'Explain blood glucose negative feedback (insulin vs glucagon) and thermoregulation (vasodilation vs vasoconstriction).',
        ],
        keyTerms: [
          {
            term: 'Negative Feedback',
            definition:
              'Homeostatic control mechanism where deviation from a set point triggers corrective responses returning conditions to normal.',
          },
          {
            term: 'Vasodilation',
            definition:
              'Widening of skin arterioles so more warm blood flows through surface capillaries, increasing heat loss by radiation.',
          },
          {
            term: 'Accommodation',
            definition:
              'Changing lens shape via ciliary muscles and suspensory ligaments to focus rays from near or distant objects onto the retina/fovea.',
          },
          {
            term: 'Synapse',
            definition:
              'Microscopic junction between two neurones where electrical impulses trigger neurotransmitter release to diffuse across the cleft and bind complementary receptors.',
          },
        ],
        notes: [
          {
            heading: 'Nervous Reflex Arc, Synapses & Hormones',
            summary:
              'Nerves coordinate rapid, short-lived, localised electrical responses; hormones travel slower in blood plasma for widespread, longer-lasting control.',
            points: [
              'Reflex arc: Stimulus → Receptor → Sensory neurone → Relay neurone (CNS) → Motor neurone → Effector (muscle/gland) → involuntary rapid protective response.',
              'Synapse directionality: Vesicles containing neurotransmitter sit only on the presynaptic side and complementary receptor proteins only on the postsynaptic membrane → impulses travel in ONE direction only.',
              'Blood glucose control (CIE MS 2.3 Q4): High glucose → pancreas secretes INSULIN → liver/muscle enzymes convert absorbed glucose to insoluble GLYCOGEN; Low glucose → GLUCAGON → liver breaks glycogen back to glucose. (Penalise if calling insulin/glucagon "enzymes" or writing "starch" instead of "glycogen"!)',
            ],
          },
          {
            heading: 'Mammalian Eye: Pupil Reflex, Rods/Cones & Accommodation (Topic 1.3 Q5)',
            summary:
              'Exam questions frequently test antagonistic iris muscles, nocturnal vision (rods vs cones), and distant vs near focusing mechanics.',
            comparison: {
              headers: ['Eye Adjustment', 'Distant Object / Bright Light', 'Near Object / Dim Light'],
              rows: [
                [
                  'Accommodation (Focusing)',
                  'Ciliary muscles RELAX → suspensory ligaments pulled TAUT → lens becomes THINNER (less convex) → less refraction onto fovea',
                  'Ciliary muscles CONTRACT → suspensory ligaments SLACKEN → lens becomes FATTER (more convex) → greater refraction',
                ],
                [
                  'Pupil Reflex (Iris)',
                  'Bright light: circular muscles CONTRACT, radial RELAX → smaller/narrow pupil protects rods & cones from damage',
                  'Dim light: radial muscles CONTRACT, circular RELAX → dilated/wide pupil admits maximum light',
                ],
                [
                  'Photoreceptors',
                  'Cones (concentrated at fovea): require bright light, detect colour (red/green/blue) and fine detail',
                  'Rods: sensitive in dim light for black-and-white vision (animals with NO colour vision have rods only, no cones)',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_reflex_arc_eye.svg',
              alt: 'Illustrated reflex arc pathway, cutaway of the human eye showing cornea/lens/retina light focusing, and negative feedback blood glucose control',
              caption: 'Reflex Arc, Eye & Homeostasis: fast automatic nerve pathways, eye focusing, and insulin/glucagon feedback.',
            },
            examinerTip:
              'CIE Mark Scheme rule (MS 1.3 Q5): In accommodation, NEVER say "the lens contracts" or "suspensory ligaments relax". State: ciliary muscles relax → suspensory ligaments pull taut/tight → lens stretches thinner → refracts light less.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b4_3',
            topicId: 'bio_4_3',
            category: 'Application',
            front: 'How does insulin lower high blood glucose?',
            back: 'Stimulates liver and muscle cells to absorb glucose from blood and convert it into insoluble glycogen (also increases respiration).',
          },
          {
            id: 'fc_b4_3b',
            topicId: 'bio_4_3',
            category: 'Application',
            front: 'Explain how the eye focuses on a distant object (Topic 1.3 Q5).',
            back: 'Ciliary muscles relax → suspensory ligaments pull taut/tight → lens becomes thinner/less convex → light is refracted less onto the fovea.',
          },
          {
            id: 'fc_b4_3c',
            topicId: 'bio_4_3',
            category: 'Application',
            front: 'Why does the pupil narrow in bright light, and which iris muscles cause this?',
            back: 'Circular iris muscles contract and radial muscles relax, constricting the pupil to reduce light entering and protect retinal rods and cones from damage.',
          },
          {
            id: 'fc_b4_3d',
            topicId: 'bio_4_3',
            category: 'Evaluation',
            front: 'If a nocturnal mammal has NO colour vision, what does this tell you about its retina?',
            back: 'Its retina contains rod cells only and lacks cone cells (cones detect colour).',
          },
          {
            id: 'fc_b4_3e',
            topicId: 'bio_4_3',
            category: 'Definition',
            front: 'Why can nerve impulses cross a synapse in only one direction?',
            back: 'Neurotransmitter vesicles exist only in the presynaptic bulb and complementary receptor proteins exist only on the postsynaptic membrane.',
          },
          {
            id: 'fc_b4_3f',
            topicId: 'bio_4_3',
            category: 'Application',
            front: 'How do arterioles and sweat glands cool the body when overheated?',
            back: 'Skin arterioles vasodilate so more warm blood flows near skin surface (radiation heat loss); sweat glands secrete sweat whose evaporation absorbs latent heat.',
          },
        ],
        questions: [
          {
            id: 'q_b4_3',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question: 'During cold weather, how do skin arterioles conserve body heat?',
            options: [
              'Vasodilation brings blood closer to the epidermis',
              'Vasoconstriction narrows arterioles so less blood flows near the skin surface',
              'Sweat glands release extra water',
              'Capillaries sink deeper',
            ],
            correctIndex: 1,
            explanation:
              'Vasoconstriction reduces blood flow near the skin surface, lowering heat loss by radiation.',
            marks: 2,
          },
          {
            id: 'q_b4_3_2',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'When a wild mammal shifts gaze from a close branch to a distant predator, what changes occur in the eye to focus the image?',
            options: [
              'Ciliary muscles contract, suspensory ligaments tighten, lens thickens',
              'Ciliary muscles relax, suspensory ligaments become taut, lens becomes thinner and refracts light less',
              'Radial iris muscles contract and lens swells',
              'Cornea flattens and cones convert into rods',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.3 Q5: Distant focus requires relaxed ciliary muscles, taut suspensory ligaments, thinner/less convex lens, and less refraction.',
            marks: 2,
          },
          {
            id: 'q_b4_3_3',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Scientists discover a nocturnal mammal species that cannot distinguish red, green, or blue colours. Which retinal structure does it lack?',
            options: ['Optic nerve', 'Rods', 'Cones', 'Suspensory ligaments'],
            correctIndex: 2,
            explanation: 'Cones provide colour vision in bright light; rods detect only black-and-white in dim light.',
            marks: 1,
          },
          {
            id: 'q_b4_3_4',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Why does intense bright light trigger circular iris muscles to contract and shrink pupil diameter?',
            options: [
              'To bend light rays further onto the blind spot',
              'To prevent excessive light energy from damaging light-sensitive rods and cones on the retina',
              'To relax the ciliary muscles',
              'To stimulate adrenaline secretion',
            ],
            correctIndex: 1,
            explanation:
              'Constricting the pupil limits light intensity hitting photoreceptors so the retina is not bleached or damaged (CIE MS 1.3 Q5).',
            marks: 2,
          },
          {
            id: 'q_b4_3_5',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Core',
            question:
              'What is the correct order of structures in a spinal withdrawal reflex arc?',
            options: [
              'Effector → Motor → Relay → Sensory → Receptor',
              'Receptor → Sensory neurone → Relay neurone → Motor neurone → Effector',
              'Receptor → Motor neurone → Synapse → Sensory neurone',
              'Brain → Relay → Receptor → Muscle',
            ],
            correctIndex: 1,
            explanation: 'Sensory neurones carry impulses to CNS relay neurones, then motor neurones trigger effectors.',
            marks: 1,
          },
          {
            id: 'q_b4_3_6',
            topicId: 'bio_4_3',
            unitId: 'bio_u4',
            difficulty: 'Extended',
            question:
              'Between meals, blood glucose concentration drops below normal. How does negative feedback restore it?',
            options: [
              'Pancreas secretes insulin so liver stores glycogen',
              'Pancreas secretes glucagon which stimulates liver cells to break down glycogen into glucose',
              'Kidneys excrete excess glucose in urine',
              'Adrenal glands absorb starch from the blood',
            ],
            correctIndex: 1,
            explanation: 'Glucagon promotes glycogenolysis in hepatocytes, releasing glucose back into blood.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u5',
    number: 5,
    title: 'Reproduction, Mitosis & Genetics',
    description:
      'Wind vs insect pollination, pollen tube fertilisation, seed germination, placenta & amniotic fluid, menstrual hormones, mitosis/meiosis & Mendelian genetics.',
    topics: [
      {
        id: 'bio_5_1',
        unitId: 'bio_u5',
        code: 'B5.1',
        title: 'Plant & Human Reproduction',
        subtitle:
          'Wind vs insect stigmas, pollen tube fertilisation, seed testa & germination, placenta/amniotic fluid & menstrual cycle',
        estimatedMinutes: 20,
        learningObjectives: [
          'Compare insect-pollinated vs wind-pollinated flowers (especially stigma structure) and weigh self- vs cross-pollination.',
          'Trace pollen tube growth down the style to the micropyle and fusion with the egg nucleus, plus seed germination conditions.',
          'Explain placenta exchange/hormone/antibody roles, amniotic fluid functions, and FSH/LH/oestrogen/progesterone.',
        ],
        keyTerms: [
          {
            term: 'Progesterone',
            definition:
              'Hormone secreted by the corpus luteum and later the placenta to maintain the thickened vascular uterus lining.',
          },
          {
            term: 'Pollination vs Fertilisation',
            definition:
              'Pollination is transfer of pollen grains from anther to stigma; fertilisation is fusion of a haploid male pollen nucleus with a haploid female egg nucleus.',
          },
          {
            term: 'Placenta',
            definition:
              'Organ exchanging O₂/nutrients and CO₂/urea by diffusion between maternal and fetal blood, transferring antibodies, and secreting oestrogen/progesterone.',
          },
          {
            term: 'Amniotic Fluid',
            definition:
              'Fluid inside the amniotic sac that cushions the fetus against mechanical shock, maintains constant temperature, allows movement, and prevents dehydration.',
          },
        ],
        notes: [
          {
            heading: 'Flower Pollination, Fertilisation & Seeds (Topics 1.2 & 1.5)',
            summary:
              'Flower morphology reflects pollination vector, while hard seed coats protect embryos during animal dispersal.',
            comparison: {
              headers: ['Feature', 'Insect-Pollinated Flower', 'Wind-Pollinated Flower'],
              rows: [
                ['Petals & Scent', 'Large brightly coloured petals, scented, nectar present', 'Small, dull green/brown or absent petals, no scent or nectar'],
                ['Stigma & Anthers', 'Small sticky stigma inside flower; firm enclosed anthers', 'Large FEATHERY / hairy stigma hanging outside flower to catch airborne pollen; dangling loose anthers'],
                ['Pollen grains', 'Large, sticky/spiky, produced in smaller numbers', 'Light, smooth, small, produced in vast quantities'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_flower_reproduction.svg',
              alt: 'Labelled insect-pollinated flower cross-section, 28-day menstrual cycle hormone graph, and fertilisation to placenta exchange summary',
              caption: 'Plant & Human Reproduction: flower parts, menstrual cycle hormones (oestrogen, LH, progesterone), and placenta exchange.',
            },
            examinerTip:
              'CIE Mark Scheme rules: Describe wind-pollinated stigmas as "feathery/hairy and hanging outside flower" (REJECT "branched" in MS 1.5 Q2!). In fertilisation (MS 1.2 Q5), state the pollen tube grows down the style into the ovule via the micropyle and the male nucleus fuses with the EGG NUCLEUS.',
          },
          {
            heading: 'Self-Pollination Trade-offs & Seed Germination',
            summary:
              'Self-pollination guarantees fertilisation in isolation, while seed coats (testa) protect seeds until water, oxygen, and warmth trigger germination.',
            points: [
              'Self-pollination advantages: preserves well-adapted traits, needs no external pollinator or nearby mate, wastes less pollen. Disadvantages: reduces genetic variation, increases homozygosity and expression of harmful recessive alleles, poor adaptability to environmental change.',
              'Seed passage through cassowary gut (CIE MS 1.2 Q1): Hard thick testa (seed coat) resists crushing and birds lack enzymes to digest it, so viable seeds are dispersed undamaged in faeces.',
              'Germination requirements: Water (activates enzymes & swells tissues), Oxygen (aerobic respiration for growth ATP), Warmth (~15–30°C for enzyme kinetic energy). Note: CIE ignores "humidity".',
            ],
          },
          {
            heading: 'Placenta, Amniotic Fluid & Menstrual Hormones (Topic 1.4 Q1)',
            summary:
              'Mammalian gestation relies on placental barrier exchange plus hormonal coordination of the uterine lining.',
            points: [
              'Placenta roles: transfers O₂, glucose, amino acids, vitamins, water, and maternal antibodies (passive immunity) TO fetus; removes CO₂ and urea FROM fetus; prevents high maternal blood pressure rupturing delicate fetal capillaries and stops mixing of incompatible blood groups; secretes progesterone & oestrogen.',
              'Menstrual cycle: Pituitary FSH matures egg follicle → follicle secretes OESTROGEN to thicken uterus wall & inhibit FSH → LH surge triggers ovulation (~day 14) → corpus luteum secretes PROGESTERONE to maintain lining.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_b5_1',
            topicId: 'bio_5_1',
            category: 'Definition',
            front: 'Which hormone surge triggers ovulation around day 14?',
            back: 'Luteinising hormone (LH) secreted by the pituitary gland.',
          },
          {
            id: 'fc_b5_1b',
            topicId: 'bio_5_1',
            category: 'Application',
            front: 'How is the stigma of a wind-pollinated flower adapted, and what CIE term is rejected?',
            back: 'Large, feathery/hairy, and hanging outside the flower to trap airborne pollen from a wide area (avoid writing "branched").',
          },
          {
            id: 'fc_b5_1c',
            topicId: 'bio_5_1',
            category: 'Application',
            front: 'Trace fertilisation from pollen landing on a stigma to zygote formation.',
            back: 'Pollen grain grows a pollen tube down the style → enters ovule through the micropyle → male nucleus fuses with female egg nucleus to form a diploid zygote.',
          },
          {
            id: 'fc_b5_1d',
            topicId: 'bio_5_1',
            category: 'Evaluation',
            front: 'State two disadvantages of continuous self-pollination in crop plants.',
            back: 'Reduces genetic variation and increases homozygosity, making harmful recessive alleles more likely to be expressed and lowering disease/climate resilience.',
          },
          {
            id: 'fc_b5_1e',
            topicId: 'bio_5_1',
            category: 'Definition',
            front: 'List three functions of the placenta and three functions of amniotic fluid.',
            back: 'Placenta: diffuses O₂/nutrients & CO₂/urea, transfers maternal antibodies, secretes progesterone/oestrogen. Amniotic fluid: cushions mechanical shock, keeps constant temperature, allows fetal movement/prevents drying.',
          },
          {
            id: 'fc_b5_1f',
            topicId: 'bio_5_1',
            category: 'Application',
            front: 'Why do hard seeds pass unharmed through a frugivorous bird’s digestive tract?',
            back: 'The thick tough testa (seed coat) resists mechanical damage and the bird lacks enzymes capable of digesting the coat.',
          },
        ],
        questions: [
          {
            id: 'q_b5_1',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Core',
            question: 'Which feature is typical of wind-pollinated flowers?',
            options: [
              'Large brightly coloured petals',
              'Sweet nectar glands',
              'Feathery exposed stigmas and light smooth pollen',
              'Sticky heavy pollen',
            ],
            correctIndex: 2,
            explanation: 'Feathery stigmas hanging outside the flower catch airborne pollen (CIE MS 1.5 Q2).',
            marks: 1,
          },
          {
            id: 'q_b5_1_2',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Which path accurately describes how the male gamete reaches and fertilises the female gamete in soybean (Glycine max)?',
            options: [
              'Pollen grain swims down xylem to the sepal',
              'Pollen tube grows down the style into the ovule via the micropyle so the male nucleus fuses with the egg nucleus',
              'Stigma pushes the anther into the ovary wall',
              'Pollen dissolves in nectar and enters root hairs',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.2 Q5: Pollen tube grows through style to ovule/micropyle and male nucleus fuses with egg nucleus.',
            marks: 2,
          },
          {
            id: 'q_b5_1_3',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Which statement explains why self-pollination can weaken a wild plant population if a new fungal disease arrives?',
            options: [
              'Self-pollination increases mutation rates dramatically',
              'Reduced genetic variation means few individuals carry resistant alleles, risking population wipeout',
              'Self-pollinated flowers produce haploid seeds with no testa',
              'Pollen tubes cannot enter the micropyle',
            ],
            correctIndex: 1,
            explanation:
              'Self-pollination lowers genetic diversity and heterozygosity, reducing evolutionary adaptability.',
            marks: 2,
          },
          {
            id: 'q_b5_1_4',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Which set of functions is carried out by the mammalian placenta?',
            options: [
              'Pumps maternal RBCs directly into the fetal aorta and stores bile',
              'Transfers O₂, glucose, and maternal antibodies while removing fetal CO₂ and urea, and secretes progesterone',
              'Produces sperm and breaks down lactic acid',
              'Replaces amniotic fluid with air before birth',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.4 Q1: Placenta handles diffusion exchange, passive antibody transfer, blood pressure isolation, and progesterone/oestrogen secretion.',
            marks: 2,
          },
          {
            id: 'q_b5_1_5',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Core',
            question:
              'Which three environmental conditions are essential for virtually all seeds to germinate?',
            options: [
              'Light, carbon dioxide, and soil nitrates',
              'Water, oxygen, and suitable warmth (temperature)',
              'Humidity, chlorophyll, and wind',
              'Sunlight, starch, and acidic pH 2',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.2 Q1: Seeds need water, oxygen, and warmth (light is not required by most seeds; humidity is ignored).',
            marks: 1,
          },
          {
            id: 'q_b5_1_6',
            topicId: 'bio_5_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Why is it essential that maternal blood and fetal blood do NOT mix directly across the placenta?',
            options: [
              'Maternal blood contains no glucose',
              'High maternal blood pressure would burst delicate fetal capillaries and incompatible blood groups could agglutinate',
              'Fetal red blood cells contain nuclei that destroy maternal antibodies',
              'Urea only diffuses across mixed blood',
            ],
            correctIndex: 1,
            explanation:
              'The placental barrier protects fragile fetal vessels from high maternal pressure and prevents immune agglutination.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_5_2',
        unitId: 'bio_u5',
        code: 'B5.2',
        title: 'Mitosis, Meiosis, Sexual vs Asexual & Protein Synthesis',
        subtitle:
          'Diploid vs haploid, meiosis genetic variation, asexual vs sexual trade-offs, stem cells & mRNA/ribosome translation',
        estimatedMinutes: 17,
        learningObjectives: [
          'Contrast mitosis (2 genetically identical diploid cells) with meiosis (4 genetically distinct haploid gametes).',
          'Evaluate advantages and disadvantages of asexual vs sexual reproduction in animals and flowering plants (Lilium).',
          'Outline transcription of DNA into mRNA in the nucleus and translation at cytoplasmic ribosomes.',
        ],
        keyTerms: [
          {
            term: 'Meiosis',
            definition:
              'Reduction division halving chromosome number (diploid → haploid) to produce four genetically distinct gametes for sexual reproduction.',
          },
          {
            term: 'Mitosis',
            definition:
              'Nuclear division producing genetically identical diploid daughter cells for growth, repair of damaged tissues, replacement of cells, and asexual reproduction.',
          },
          {
            term: 'Asexual Reproduction',
            definition:
              'Process involving one parent producing genetically identical offspring by mitosis without gamete fusion.',
          },
          {
            term: 'mRNA',
            definition:
              'Single-stranded messenger RNA copied from a gene in the nucleus that carries the base sequence code to a ribosome.',
          },
        ],
        notes: [
          {
            heading: 'Mitosis vs Meiosis & Sexual vs Asexual Trade-offs (Topics 1.1 Q4 & 1.4 Q3)',
            summary:
              'Meiosis maintains constant species chromosome number across generations and generates variation essential for adaptation.',
            comparison: {
              headers: ['Feature', 'Asexual (Mitosis)', 'Sexual (Meiosis + Fertilisation)'],
              rows: [
                ['Parents & Gametes', 'One parent; no gametes or fertilisation', 'Usually two parents; haploid gametes fuse at fertilisation'],
                ['Offspring Genetics', 'Genetically identical clones (2n → 2n)', 'Genetically varied (meiosis halves 2n → n & reshuffles alleles)'],
                ['Advantages', 'Rapid population growth; no mate needed; keeps successful adapted traits', 'Creates genetic variation → better survival/adaptation if habitat or disease changes'],
                ['Disadvantages', 'Little/no variation; bad traits inherited; single disease or climate shift can wipe out entire population', 'Slower; requires finding a mate/pollinator; greater energy cost'],
              ],
            },
          },
          {
            heading: 'Protein Synthesis: Genes → Amino Acid Sequence',
            summary:
              'A gene is a length of DNA that codes for a specific protein; only the genes needed in a specialised cell are expressed.',
            points: [
              '1) In the nucleus, the gene unzips and an mRNA copy is transcribed from the DNA base sequence (DNA itself stays inside the nucleus).',
              '2) mRNA leaves through nuclear pores into the cytoplasm and binds to a ribosome.',
              '3) Ribosome assembles amino acids in the exact order specified by the mRNA base sequence → polypeptide folds into a specific 3D protein (e.g. an enzyme active site, receptor, or antibody).',
            ],
            diagram: {
              src: '/assets/diagrams/bio_dna_structure.svg',
              alt: 'Cartoon diagram of DNA double helix, complementary A-T and C-G base pairing, and protein synthesis steps',
              caption: 'Base sequence along DNA (A–T, C–G) dictates mRNA codons and the amino acid order of each protein.',
            },
            examinerTip:
              'When asked why meiosis is essential in lizards or plants (MS 1.1 Q4), give TWO clear marks: (1) reduction division halves chromosome number from diploid to haploid so fertilisation restores diploid number; (2) creates genetically different gametes producing variation for natural selection.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b5_2',
            topicId: 'bio_5_2',
            category: 'Definition',
            front: 'How do daughter cells from mitosis differ from meiosis?',
            back: 'Mitosis produces 2 genetically identical diploid cells; meiosis produces 4 genetically different haploid gametes.',
          },
          {
            id: 'fc_b5_2b',
            topicId: 'bio_5_2',
            category: 'Evaluation',
            front: 'Why is a population reproducing purely asexually vulnerable to new diseases?',
            back: 'All offspring are genetically identical clones with no variation; if none possess resistance alleles, one pathogen can wipe out the whole population.',
          },
          {
            id: 'fc_b5_2c',
            topicId: 'bio_5_2',
            category: 'Application',
            front: 'Why must gamete formation use meiosis rather than mitosis?',
            back: 'Meiosis halves chromosome number (diploid → haploid) so zygote chromosome number stays constant after fertilisation, and creates genetic variation.',
          },
          {
            id: 'fc_b5_2d',
            topicId: 'bio_5_2',
            category: 'Definition',
            front: 'How does DNA base sequence determine an enzyme’s active site shape?',
            back: 'DNA sequence dictates mRNA sequence → specifies exact amino acid order assembled at ribosomes → determines how the protein folds into its 3D active site.',
          },
          {
            id: 'fc_b5_2e',
            topicId: 'bio_5_2',
            category: 'Application',
            front: 'State two advantages of asexual reproduction in stable habitats (e.g. Lilium bulbs).',
            back: 'Rapid colonisation without needing a mate or pollinator, and guaranteed preservation of traits already well suited to that habitat.',
          },
        ],
        questions: [
          {
            id: 'q_b5_2',
            topicId: 'bio_5_2',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Which molecule carries the genetic code from the nucleus to a ribosome in the cytoplasm?',
            options: ['tRNA', 'mRNA', 'Starch', 'Lipase'],
            correctIndex: 1,
            explanation:
              'Messenger RNA (mRNA) is transcribed from DNA and exits through nuclear pores to ribosomes.',
            marks: 1,
          },
          {
            id: 'q_b5_2_2',
            topicId: 'bio_5_2',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'A lizard species has 36 chromosomes in its muscle cells. How many chromosomes are present in its gametes produced by meiosis, and why?',
            options: [
              '36, to keep cells identical',
              '18, because meiosis is a reduction division halving diploid to haploid so fertilisation restores 36',
              '72, so zygotes gain extra DNA',
              '9, to remove recessive alleles',
            ],
            correctIndex: 1,
            explanation: 'Meiosis halves diploid (36) to haploid (18) gametes (CIE MS 1.1 Q4).',
            marks: 2,
          },
          {
            id: 'q_b5_2_3',
            topicId: 'bio_5_2',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Compare asexual bulb reproduction in Lilium tigrinum with sexual seed reproduction. Which statement is an advantage of asexual reproduction?',
            options: [
              'Produces genetically varied offspring able to adapt to climate warming',
              'Faster multiplication using only one parent when habitat conditions remain stable',
              'Eliminates all harmful mutations from the nucleus',
              'Requires wind-pollinated feathery stigmas',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.4 Q3: Asexual reproduction needs one parent, no pollinators, and rapidly propagates well-adapted genotypes.',
            marks: 2,
          },
          {
            id: 'q_b5_2_4',
            topicId: 'bio_5_2',
            unitId: 'bio_u5',
            difficulty: 'Core',
            question: 'Which biological process relies on MITOSIS rather than meiosis?',
            options: [
              'Producing pollen nuclei in anthers',
              'Healing a skin cut and growing a shoot tip',
              'Producing ova in mammalian ovaries',
              'Generating variation in gametes',
            ],
            correctIndex: 1,
            explanation: 'Mitosis produces identical diploid cells for growth, tissue repair, and cell replacement.',
            marks: 1,
          },
          {
            id: 'q_b5_2_5',
            topicId: 'bio_5_2',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'A muscle cell and a pancreas cell in the same mammal contain identical DNA. Why does only the pancreas cell secrete insulin?',
            options: [
              'Muscle cells destroy insulin genes during mitosis',
              'Only specific genes are switched on (expressed/transcribed to mRNA) in each specialised cell type',
              'Insulin diffuses from red blood cells into the nucleus',
              'Ribosomes are absent in muscle cells',
            ],
            correctIndex: 1,
            explanation: 'Cell specialisation depends on selective gene expression, not deleting DNA.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_4_1',
        unitId: 'bio_u5',
        code: 'B5.3',
        title: 'Inheritance, Codominance & Sex Linkage',
        subtitle:
          'Punnett squares, 3:1 & 1:1 test crosses, ABO codominance (I^A, I^B, I^O) & X-linked recessive disorders',
        estimatedMinutes: 16,
        learningObjectives: [
          'Draw complete genetic diagrams for monohybrid crosses and test crosses.',
          'Apply codominance and multiple alleles to human ABO blood group inheritance (I^A, I^B, I^O).',
          'Predict inheritance ratios for sex determination (XX/XY) and X-linked disorders (haemophilia, colour blindness).',
        ],
        keyTerms: [
          {
            term: 'Codominance',
            definition:
              'Both alleles are equally expressed together in a heterozygote’s phenotype (e.g. I^A I^B produces blood group AB).',
          },
          {
            term: 'Homozygous vs Heterozygous',
            definition:
              'Homozygous has two identical alleles (BB or bb); heterozygous has two different alleles (Bb) for a gene.',
          },
          {
            term: 'Sex-Linked Characteristic',
            definition:
              'Gene located on a sex chromosome (usually X) making recessive conditions far more common in XY males than XX females.',
          },
          {
            term: 'Test Cross',
            definition:
              'Crossing an organism showing a dominant phenotype with a homozygous recessive individual to determine whether it is homozygous dominant or heterozygous.',
          },
        ],
        notes: [
          {
            heading: 'Genetic Diagram & Test Cross Rules',
            summary:
              'Always present genetic diagrams step-by-step: Parental Phenotypes → Parental Genotypes → Gametes (circled) → Punnett Square → Offspring Genotypes → Offspring Phenotype Ratio.',
            points: [
              'Monohybrid F1 cross (Bb × Bb): Genotypes 1 BB : 2 Bb : 1 bb; Phenotypes 3 dominant : 1 recessive.',
              'Test cross (unknown B_ × bb): If ANY offspring shows the recessive trait (bb), the parent MUST be heterozygous (Bb); if all offspring show dominant trait (large sample), parent is likely BB.',
              'ABO Blood Groups: I^A and I^B are codominant with each other and both dominant over I^O. Parents I^A I^O × I^B I^O can produce ALL four blood groups (A, B, AB, O).',
            ],
          },
          {
            heading: 'Sex Linkage (e.g. Colour Blindness & Haemophilia)',
            summary:
              'The Y chromosome is much shorter and lacks matching alleles for many genes carried on the X chromosome.',
            points: [
              'Always write alleles as superscripts on X and Y: e.g. X^H X^h (carrier female), X^h Y (affected male).',
              'Males inherit their single X chromosome ONLY from their mother and pass Y to sons—so an affected father cannot pass an X-linked trait to his sons, only make daughters carriers.',
              'A single recessive allele (X^h Y) causes the condition in males because there is no second X allele to mask it.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_punnett_inheritance.svg',
              alt: 'Punnett square for monohybrid Bb x Bb cross showing 3:1 phenotype ratio, XX x XY sex determination grid, and ABO blood group codominance cards',
              caption: 'Inheritance & Punnett Squares: monohybrid 3:1 ratios, sex determination (50:50), ABO codominance, and sex linkage.',
            },
            examinerTip:
              'In sex-linkage questions, never write plain letters like "hh" or "Hh" without X and Y chromosomes—CIE reserves marks for showing X^H / X^h / Y notation.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b4_1',
            topicId: 'bio_4_1',
            category: 'Application',
            front: 'Phenotypic ratio from crossing two heterozygotes (Tt × Tt)?',
            back: '3 dominant : 1 recessive.',
          },
          {
            id: 'fc_b4_1_2',
            topicId: 'bio_4_1',
            category: 'Application',
            front: 'Can a father with blood group A and a mother with blood group B have a child with blood group O? Explain.',
            back: 'Yes—if both parents are heterozygous (I^A I^O × I^B I^O), there is a 25% chance of I^O I^O (group O).',
          },
          {
            id: 'fc_b4_1_3',
            topicId: 'bio_4_1',
            category: 'Evaluation',
            front: 'Why are X-linked recessive disorders such as red-green colour blindness much rarer in females than males?',
            back: 'Females (XX) need two recessive alleles (X^r X^r) to express the condition, whereas males (XY) only have one X chromosome so a single X^r allele expresses it.',
          },
          {
            id: 'fc_b4_1_4',
            topicId: 'bio_4_1',
            category: 'Application',
            front: 'How does a breeder test whether a black rabbit (B_) is homozygous BB or heterozygous Bb?',
            back: 'Cross it with a homozygous recessive white rabbit (bb); if any white offspring appear, the black parent is Bb.',
          },
          {
            id: 'fc_b4_1_5',
            topicId: 'bio_4_1',
            category: 'Definition',
            front: 'What determines biological sex in humans, and what is the probability of a girl on each pregnancy?',
            back: 'Sperm carry X or Y (egg always X); XX = female, XY = male → 50% (1:1) chance each pregnancy.',
          },
        ],
        questions: [
          {
            id: 'q_b4_1',
            topicId: 'bio_4_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'Two heterozygous brown-eyed parents (Bb × Bb) have a child. Probability of blue eyes (bb)?',
            options: ['0%', '25%', '50%', '75%'],
            correctIndex: 1,
            explanation: 'Bb × Bb produces BB, Bb, Bb, bb → 1/4 = 25% bb.',
            marks: 2,
          },
          {
            id: 'q_b4_1_2',
            topicId: 'bio_4_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'A woman with blood group AB (I^A I^B) and a man with blood group O (I^O I^O) have a child. What blood groups are possible?',
            options: [
              'AB and O only',
              'A and B only (50% A, 50% B)',
              'A, B, AB, and O',
              'AB only',
            ],
            correctIndex: 1,
            explanation:
              'Gametes I^A, I^B combine with I^O to produce I^A I^O (group A) and I^B I^O (group B) only.',
            marks: 2,
          },
          {
            id: 'q_b4_1_3',
            topicId: 'bio_4_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'A carrier mother (X^H X^h) and a normal father (X^H Y) have a son. What is the probability their son has haemophilia (X^h Y)?',
            options: ['0%', '25%', '50%', '100%'],
            correctIndex: 2,
            explanation:
              'Given the child is a son (received Y from father), he has a 50% chance of inheriting X^h vs X^H from his mother.',
            marks: 2,
          },
          {
            id: 'q_b4_1_4',
            topicId: 'bio_4_1',
            unitId: 'bio_u5',
            difficulty: 'Core',
            question:
              'In pea plants, tall (T) is dominant to dwarf (t). Crossing Tt × tt produces 400 seedlings. Roughly how many are expected to be dwarf?',
            options: ['100', '200', '300', '400'],
            correctIndex: 1,
            explanation: 'Tt × tt yields 1 Tt : 1 tt → 50% of 400 = 200 dwarf.',
            marks: 1,
          },
          {
            id: 'q_b4_1_5',
            topicId: 'bio_4_1',
            unitId: 'bio_u5',
            difficulty: 'Extended',
            question:
              'In a pedigree chart, two unaffected parents have a daughter with a genetic disorder. What does this prove about the allele?',
            options: [
              'The disorder allele is dominant',
              'The disorder allele is recessive and both parents are heterozygous carriers',
              'The allele is carried only on the Y chromosome',
              'The trait is caused purely by continuous environmental variation',
            ],
            correctIndex: 1,
            explanation:
              'Unaffected parents producing an affected child prove the allele is recessive (masked in both heterozygotes).',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u6',
    number: 6,
    title: 'Variation, Selection, Ecology & Biotechnology',
    description:
      'Continuous/discontinuous variation, warning mimicry, cichlid & reed warbler selection, food webs, carbon/nitrogen cycles, bioindicators, plastics & genetic engineering.',
    topics: [
      {
        id: 'bio_6_1',
        unitId: 'bio_u6',
        code: 'B6.1',
        title: 'Variation, Mimicry & Natural Selection',
        subtitle:
          'Continuous vs discontinuous traits, stabilising selection (reed warblers), hoverfly mimicry, cichlid vision & antibiotic resistance',
        estimatedMinutes: 19,
        learningObjectives: [
          'Distinguish continuous variation (quantitative range, genes + environment, e.g. wing length/mass) vs discontinuous variation (discrete categories, single genes).',
          'Explain natural selection and stabilising selection using real exam contexts (reed warblers, Lake Victoria cichlids, hoverfly mimicry, antibiotic resistance).',
          'Compare natural selection with selective (artificial) breeding.',
        ],
        keyTerms: [
          {
            term: 'Continuous Variation',
            definition:
              'Quantitative variation across a range with intermediates controlled by many genes plus environmental factors (e.g. crab mass, reed warbler wing length, spike count).',
          },
          {
            term: 'Warning Mimicry',
            definition:
              'Harmless species (e.g. hoverfly Chrysotoxum cautum) evolving bright warning patterns resembling dangerous stinging species (Vespula wasps) so predators avoid eating them.',
          },
          {
            term: 'Stabilising Selection',
            definition:
              'Natural selection favouring intermediate phenotypes (e.g. 66–67 mm warbler wings) while individuals with extreme traits suffer higher mortality and leave fewer offspring.',
          },
          {
            term: 'Natural Selection',
            definition:
              'Genetic variation → selection pressure → better-adapted individuals survive and breed → pass advantageous alleles to offspring → allele frequency increases.',
          },
        ],
        notes: [
          {
            heading: 'Continuous vs Discontinuous Variation (Topics 1.2 & 1.4)',
            summary:
              'Continuous traits can be measured on a numerical scale with intermediates; discontinuous traits fall into distinct non-overlapping categories.',
            comparison: {
              headers: ['Feature', 'Continuous Variation', 'Discontinuous Variation'],
              rows: [
                ['Examples (CIE 1.2 / 1.4)', 'Crab body mass, claw/wing length, number of spines/hairs (measured with balance, ruler, calipers)', 'ABO blood group, sex, presence/absence of horns (count of walking legs in crabs is fixed, NOT continuous!)'],
                ['Control & Graph', 'Polygenic + strong environmental influence → normal bell curve histogram', 'Single/few genes, little environment effect → distinct bar chart categories'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_natural_selection.svg',
              alt: 'Five-step natural selection cartoon using antibiotic resistance alongside continuous variation bell curve and discontinuous variation bar chart',
              caption: 'Natural Selection & Variation: mutation → selection → survival → reproduction → evolution, plus bell curve vs bar chart.',
            },
            examinerTip:
              'CIE Mark Scheme trap (MS 1.2 Q2): Never give "number of crab legs" or unqualified "colour/shape" as examples of continuous variation! Give measurable continuous features like mass, carapace width, or wing length (1.4 Q4).',
          },
          {
            heading: 'Evolution Case Studies: Mimicry, Cichlids & Stabilising Selection',
            summary:
              'Topics 1.2, 1.3, and 1.4 all test applying the 5-step natural selection model to unfamiliar organisms.',
            points: [
              'Hoverfly mimicry (MS 1.2 Q4): Chrysotoxum cautum evolved black-and-yellow stripes resembling stinging Vespula wasps. Call this WARNING MIMICRY (REJECT "camouflage"!). Predators associate stripes with painful stings and avoid hoverflies → striped flies survive, breed, and pass on stripe alleles.',
              'Lake Victoria cichlid fish (MS 1.3 Q1): Mutation created blue shallow-water and red deep-water cichlids occupying different depths (reducing competition). When cloudy pollution blocked blue light, blue females failed to recognise blue mates → blue alleles declined while red cichlids spread.',
              'Reed warbler wing length (MS 1.4 Q4): Birds with wings around 66–67 mm survive best and raise more chicks; birds with very short or very long wings die younger → stabilising selection keeps mean wing length constant.',
              'Antibiotic resistance: Random mutation gives a bacterium resistance → antibiotic kills non-resistant bacteria → resistant mutants face zero competition, reproduce rapidly by binary fission, and pass resistance plasmid/allele on.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_b6_1',
            topicId: 'bio_6_1',
            category: 'Evaluation',
            front: 'How does artificial (selective) breeding differ from natural selection?',
            back: 'Humans deliberately choose individuals with desired traits to breed over generations rather than environmental survival pressures selecting individuals.',
          },
          {
            id: 'fc_b6_1b',
            topicId: 'bio_6_1',
            category: 'Application',
            front: 'Why does a harmless hoverfly have wasp-like yellow and black stripes? (Name the correct term and rejected word.)',
            back: 'Warning mimicry (NOT camouflage): predators avoid stinging wasps and mistakenly avoid striped hoverflies, giving striped mutants higher survival and reproduction.',
          },
          {
            id: 'fc_b6_1c',
            topicId: 'bio_6_1',
            category: 'Application',
            front: 'Explain why reed warbler average wing length stays near 66–67 mm over many generations.',
            back: 'Stabilising selection: birds with intermediate 66–67 mm wings survive better and produce more offspring, whereas extreme wing lengths suffer higher mortality.',
          },
          {
            id: 'fc_b6_1d',
            topicId: 'bio_6_1',
            category: 'Application',
            front: 'How did cloudy pollution reduce blue cichlid diversity in Lake Victoria?',
            back: 'Cloudy water filtered out blue light so blue females could not spot blue mates to breed; red cichlids still mated and outcompeted blue alleles.',
          },
          {
            id: 'fc_b6_1e',
            topicId: 'bio_6_1',
            category: 'Definition',
            front: 'Why is crab carapace width continuous variation whereas crab leg count (10 legs) is not?',
            back: 'Carapace width shows a continuous quantitative range with intermediates influenced by environment + genes; decapod leg number is fixed.',
          },
          {
            id: 'fc_b6_1f',
            topicId: 'bio_6_1',
            category: 'Application',
            front: 'Outline the 5 exam steps explaining how antibiotic resistance evolves in bacteria.',
            back: '1) Random mutation gives resistance allele; 2) Antibiotic acts as selection pressure killing susceptible cells; 3) Resistant bacteria survive; 4) Divide rapidly; 5) Pass resistance allele to offspring.',
          },
        ],
        questions: [
          {
            id: 'q_b6_1',
            topicId: 'bio_6_1',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'Why does antibiotic resistance spread rapidly when patients stop finishing prescribed courses?',
            options: [
              'Antibiotics cause mutations directly',
              'Partially resistant bacteria survive, reproduce, and pass resistance alleles on',
              'Viruses absorb antibiotics',
              'Human cells become immune',
            ],
            correctIndex: 1,
            explanation: 'Surviving mutant bacteria face reduced competition and multiply.',
            marks: 2,
          },
          {
            id: 'q_b6_1_2',
            topicId: 'bio_6_1',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'The harmless hoverfly Chrysotoxum cautum has yellow-and-black stripes almost identical to the stinging wasp Vespula rufa. Which evolutionary explanation is correct?',
            options: [
              'Camouflage helps the hoverfly hide inside green leaves',
              'Warning mimicry evolved via mutation and natural selection because predators avoid stinging wasps and therefore avoid striped hoverflies',
              'Hoverflies and wasps interbreed to produce fertile offspring',
              'Eating wasps turns hoverfly wings yellow',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.2 Q4 explicitly credits warning mimicry (rejecting camouflage) plus mutation → predator avoidance → higher survival & reproduction.',
            marks: 2,
          },
          {
            id: 'q_b6_1_3',
            topicId: 'bio_6_1',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'In a survey of reed warblers, wing lengths range smoothly from 60 mm to 72 mm, with 66–67 mm birds showing the lowest annual death rate. What does this demonstrate?',
            options: [
              'Discontinuous variation caused by a single gene',
              'Continuous variation undergoing stabilising selection around the intermediate mean',
              'Artificial selection by ornithologists',
              'Asexual cloning of wings',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.4 Q4: Wing length is continuous quantitative variation and survival peaks at the intermediate phenotype (66–67 mm).',
            marks: 2,
          },
          {
            id: 'q_b6_1_4',
            topicId: 'bio_6_1',
            unitId: 'bio_u6',
            difficulty: 'Core',
            question:
              'Which crab feature shows CONTINUOUS variation that a marine biologist can measure with calipers or a balance?',
            options: [
              'Having 5 pairs of jointed legs',
              'Carapace width and body mass',
              'Presence of an exoskeleton',
              'Possessing stalked compound eyes',
            ],
            correctIndex: 1,
            explanation:
              'Width and mass vary continuously with intermediate values (CIE MS 1.2 Q2 rejects fixed leg count).',
            marks: 1,
          },
          {
            id: 'q_b6_1_5',
            topicId: 'bio_6_1',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'How did murky water pollution cause a drop in blue-coloured Lake Victoria cichlid fish?',
            options: [
              'Murky water poisoned only blue haemoglobin',
              'Blue light could not penetrate cloudy water, so blue fish failed to recognise mates and blue alleles declined',
              'Red fish mutated into amphibians',
              'Blue fish dissolved their cell walls',
            ],
            correctIndex: 1,
            explanation: 'CIE MS 1.3 Q1: Reduced mate recognition under blue-light loss prevented blue cichlids breeding.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_6_2',
        unitId: 'bio_u6',
        code: 'B6.2',
        title: 'Ecosystems, Food Webs & Nutrient Cycles',
        subtitle:
          'Food webs vs chains, trophic levels, carrying capacity (birth = death), ~10% energy pyramids, carbon & nitrogen cycles',
        estimatedMinutes: 18,
        learningObjectives: [
          'Interpret food webs, count trophic levels accurately, and explain advantages of food webs over simple food chains.',
          'Explain sigmoid population growth, carrying capacity (birth rate = death rate), and ~10% energy transfer between trophic levels.',
          'Trace carbon cycle (including soil bacterial/fungal respiration) and nitrogen cycle (nitrogen-fixing, nitrifying, denitrifying bacteria).',
        ],
        keyTerms: [
          {
            term: 'Nitrifying Bacteria',
            definition:
              'Aerobic soil bacteria converting ammonium ions (NH₄⁺) into nitrites and nitrates (NO₃⁻) for plant absorption.',
          },
          {
            term: 'Carrying Capacity',
            definition:
              'Maximum stable population size an environment can sustain where birth rate equals death rate due to limiting factors.',
          },
          {
            term: 'Trophic Level',
            definition:
              'Feeding position of an organism in a food chain/web (1st = producer, 2nd = primary consumer, 3rd = secondary consumer).',
          },
          {
            term: 'Decomposers',
            definition:
              'Soil bacteria and fungi breaking down dead organic matter and excreta, respiring aerobically to return CO₂ to the air and mineral ions to soil.',
          },
        ],
        notes: [
          {
            heading: 'Food Webs, Trophic Levels & Energy Transfer (Topics 1.3 Q7 & 1.5 Q3)',
            summary:
              'Food webs show realistic feeding interactions, omnivory, and competitive resilience better than single food chains.',
            points: [
              'Why food webs are better than food chains (MS 1.3 Q7): Shows organisms eating more than one prey (omnivory / alternative food sources), having multiple predators, and feeding at multiple trophic levels.',
              'Trophic level example (MS 1.5 Q3): Plant (producer, 1st) → Beetle/Spider (primary consumer, 2nd) → Bufo toad (secondary consumer, 3rd trophic level). Common toads outcompete Natterjack toads partly by eating a broader variety of prey.',
              'Why food chains rarely exceed 4–5 levels: ~90% of energy at each level is lost via respiration (heat), movement, uneaten parts, and undigested faeces/excretion—leaving too little energy to support higher predators.',
              'Constant adult crab population (MS 1.2 Q2): Even when crabs lay thousands of eggs, adult numbers stay steady when birth rate equals death rate due to predation, disease, and food limits (high juvenile mortality).',
            ],
          },
          {
            heading: 'Carbon Cycle & Nitrogen Cycle (Topic 1.1 Q5)',
            summary:
              'Decomposers link carbon and nitrogen back into inorganic forms usable by producers.',
            points: [
              'Carbon cycle: Photosynthesis fixes atmospheric CO₂ into plant biomass; feeding transfers carbon; plant, animal, and SOIL BACTERIAL/FUNGAL DECOMPOSER RESPIRATION returns CO₂ to air; fossilisation & combustion release locked carbon.',
              'Nitrogen cycle: 1) Nitrogen-fixing bacteria (root nodules of legumes & free soil bacteria) + lightning convert N₂ → NH₄⁺/nitrates; 2) Decomposers break proteins/urea → ammonium; 3) Nitrifying bacteria oxidise NH₄⁺ → NO₃⁻ (needs aerated soil); 4) Denitrifying bacteria convert NO₃⁻ → N₂ gas in waterlogged anaerobic soils.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_food_web_energy.svg',
              alt: 'Illustrated 10 percent energy pyramid showing ~90 percent loss per trophic level, key nitrogen cycle bacteria, and three types of ecological pyramids',
              caption: 'Energy Pyramid & Nitrogen Cycle: why energy drops ~90% per level, fixing/nitrifying/denitrifying bacteria, and pyramid types.',
            },
            examinerTip:
              'In pyramids of biomass, the bottom producer bar is almost always widest even in oak forests where one giant tree supports thousands of caterpillars (inverted pyramid of numbers).',
          },
        ],
        flashcards: [
          {
            id: 'fc_b6_2',
            topicId: 'bio_6_2',
            category: 'Definition',
            front: 'Why are pyramids of biomass almost always pyramid-shaped unlike pyramids of numbers?',
            back: 'Biomass uses total dry mass at each trophic level rather than counting one huge oak tree equal to one tiny aphid.',
          },
          {
            id: 'fc_b6_2b',
            topicId: 'bio_6_2',
            category: 'Application',
            front: 'How do soil bacteria and fungi return carbon from dead leaves back to the atmosphere? (Topic 1.1 Q5)',
            back: 'They secrete enzymes to decompose dead organic matter, absorb carbon compounds, and release CO₂ back to the air via respiration.',
          },
          {
            id: 'fc_b6_2c',
            topicId: 'bio_6_2',
            category: 'Application',
            front: 'Why does a wild crab population remain roughly constant despite females laying thousands of eggs?',
            back: 'Birth rate equals death rate at carrying capacity; most larvae/juveniles die from predation, disease, or limited food/shelter.',
          },
          {
            id: 'fc_b6_2d',
            topicId: 'bio_6_2',
            category: 'Definition',
            front: 'Contrast nitrogen-fixing, nitrifying, and denitrifying bacteria.',
            back: 'Nitrogen-fixing: air N₂ → ammonium; Nitrifying: ammonium → nitrites → nitrates (aerobic); Denitrifying: nitrates → N₂ gas (anaerobic waterlogged soil).',
          },
          {
            id: 'fc_b6_2e',
            topicId: 'bio_6_2',
            category: 'Evaluation',
            front: 'Give two pieces of information shown by a food web that a single food chain cannot show.',
            back: '1) Organisms feeding on multiple prey species; 2) Organisms eaten by multiple predators or occupying more than one trophic level.',
          },
          {
            id: 'fc_b6_2f',
            topicId: 'bio_6_2',
            category: 'Application',
            front: 'Why is only ~10% of energy passed from primary consumers to secondary consumers?',
            back: 'Energy is lost in respiration (heat/movement), uneaten bones/roots, and undigested faeces/excreted urea.',
          },
        ],
        questions: [
          {
            id: 'q_b6_2',
            topicId: 'bio_6_2',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'Which bacteria convert nitrates back into atmospheric nitrogen gas in waterlogged soil?',
            options: [
              'Nitrogen-fixing bacteria',
              'Nitrifying bacteria',
              'Denitrifying bacteria',
              'Decomposers',
            ],
            correctIndex: 2,
            explanation: 'Anaerobic denitrifying bacteria reduce nitrates to N₂ gas.',
            marks: 1,
          },
          {
            id: 'q_b6_2_2',
            topicId: 'bio_6_2',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'In a woodland soil food web, soil fungi and bacteria break down fallen leaves and dead myriapods. How does this directly help living trees?',
            options: [
              'They pump liquid water directly into stomata',
              'They respire carbon compounds to release CO₂ for photosynthesis and recycle nitrate/mineral ions into soil',
              'They convert cellulose into chitin inside leaves',
              'They eat herbivorous birds',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.1 Q5: Decomposers respire releasing CO₂ for photosynthesis and release mineral ions.',
            marks: 2,
          },
          {
            id: 'q_b6_2_3',
            topicId: 'bio_6_2',
            unitId: 'bio_u6',
            difficulty: 'Core',
            question:
              'In the dune food chain: Marram grass → Sand beetle → Natterjack toad (Bufo calamita) → Grass snake, which trophic level does the Natterjack toad occupy?',
            options: [
              'Producer (1st trophic level)',
              'Primary consumer (2nd trophic level)',
              'Secondary consumer (3rd trophic level)',
              'Tertiary consumer (4th trophic level)',
            ],
            correctIndex: 2,
            explanation:
              'CIE MS 1.5 Q3: Grass (1st), beetle (2nd), toad = secondary consumer (3rd trophic level).',
            marks: 1,
          },
          {
            id: 'q_b6_2_4',
            topicId: 'bio_6_2',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'A shore crab lays 50,000 eggs per year yet the adult crab population on the rocky shore stays constant over 10 years. Why?',
            options: [
              'Adult crabs lose the ability to reproduce after completing one breeding cycle',
              'High juvenile mortality from predators and competition balances the birth rate',
              'Tidal salinity changes prevent most fertilised eggs from forming zygotes',
              'Migration of adult crabs off the rocky shore removes exactly half each year',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.2 Q2: Population stays stable at carrying capacity when birth rate balances death rate.',
            marks: 2,
          },
          {
            id: 'q_b6_2_5',
            topicId: 'bio_6_2',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'Why is it more sustainable for humans to obtain calories directly from grain crops rather than beef fed on grain?',
            options: [
              'Grain contains fewer minerals so less energy is needed to digest starch',
              'Shorter food chains avoid ~90% energy lost via cattle respiration and waste',
              'Cattle convert more light energy directly into muscle tissue than plants do',
              'Beef protein has a lower energy yield per gram than cellulose fibre',
            ],
            correctIndex: 1,
            explanation: 'Shorter food chains avoid large respiratory and heat energy losses at each extra step.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_6_3',
        unitId: 'bio_u6',
        code: 'B6.3',
        title: 'Conservation, Bioindicators, Pollution & Genetic Engineering',
        subtitle:
          'Endangerment & succession (Bufo calamita), invasive species, mussel bioindicators, plastics, eutrophication & recombinant insulin',
        estimatedMinutes: 20,
        learningObjectives: [
          'Explain causes of endangerment (habitat destruction, climate change, alien species, succession, roadkill, disease) and conservation methods.',
          'Explain why mussels act as continuous water bioindicators and why non-biodegradable plastics harm aquatic ecosystems.',
          'Trace eutrophication step-by-step and outline genetic modification using restriction enzymes, plasmids, and DNA ligase.',
        ],
        keyTerms: [
          {
            term: 'Bioindicator (e.g. Mytilus)',
            definition:
              'Filter-feeding organism whose tissue toxin levels or survival reveal continuous long-term pollution without continuous lab testing.',
          },
          {
            term: 'Invasive Alien Species',
            definition:
              'Introduced non-native species (e.g. zebra mussel) lacking local predators or pathogens that outcompetes natives and reduces biodiversity.',
          },
          {
            term: 'Restriction Enzyme',
            definition:
              'Enzyme cutting DNA at specific base sequences to isolate a target gene and open a plasmid with complementary sticky ends.',
          },
          {
            term: 'DNA Ligase',
            definition:
              'Enzyme joining the sticky ends of a human gene (e.g. insulin) into a cut bacterial plasmid to form recombinant DNA.',
          },
        ],
        notes: [
          {
            heading: 'Endangerment, Invasive Species & Conservation (Topics 1.1, 1.3, 1.4, 1.5)',
            summary:
              'Biodiversity conservation protects food webs, genetic diversity, potential medicines, tourism, and ethical duties to future generations.',
            points: [
              'Why amphibians/reptiles/mussels become endangered (MS 1.1 Q3/Q4, 1.5 Q3): Habitat destruction/deforestation, pollution & acid rain, climate change, fungal disease, roadkill, hunting/poaching, invasive alien predators/competitors, and ecological succession (e.g. open sandy dunes growing into shaded woodland cools habitat and endangers sun-loving Natterjack toads Bufo calamita).',
              'Invasive zebra mussel (MS 1.4 Q2): Introduced into new lakes with NO natural predators or diseases → multiplies exponentially, outcompetes native mussels for food/space, and lowers native biodiversity.',
              'Conservation strategies: Protected nature reserves/national parks, clearing invading trees on sand dunes to maintain open warm pools, legal bans on poaching/collecting, captive breeding & reintroduction programmes, seed banks, and public education.',
            ],
          },
          {
            heading: 'Plastics, Bioindicators & Eutrophication (Topics 1.4 Q2 & Syllabus)',
            summary:
              'Filter-feeding mussels accumulate toxins continuously, while non-biodegradable plastics and excess nitrate fertilisers severely disrupt aquatic food webs.',
            points: [
              'Mussels as bioindicators (MS 1.4 Q2): Filter large volumes of water, accumulate heavy metals/toxins continuously over months, cheap & simple without expensive lab instruments.',
              'Harm from non-biodegradable plastics: Persist for decades; eaten and block digestive tracts causing starvation; entangle/suffocate animals; shade submerged plants blocking photosynthesis; leach oil-soluble toxins; block river flow lowering dissolved O₂.',
              'Eutrophication sequence: Nitrate/phosphate fertiliser leaching → algal bloom blocks sunlight → submerged plants die → saprotrophic bacteria decompose dead plants/algae and respire aerobically → dissolved O₂ drops sharply → fish/invertebrates suffocate.',
            ],
          },
          {
            heading: 'Genetic Engineering, Bacteria & Fermented Foods (CIE MS 2.3 Q5)',
            summary:
              'Bacteria rapidly reproduce recombinant plasmids in controlled fermenters to produce human insulin and washing-powder enzymes.',
            points: [
              'Recombinant insulin steps: Isolate human insulin gene using restriction enzyme → cut bacterial plasmid with the SAME restriction enzyme (complementary sticky ends) → join with DNA ligase → insert recombinant plasmid into bacteria → culture in sterile fermenter with controlled temperature (water jacket), pH buffer, nutrients, and oxygen.',
              'Why bacteria are ideal for genetic engineering (MS 2.3 Q5): Fast reproduction rate, identical cloned offspring, single cells with small number of genes, and plasmids act as easy vectors to transfer foreign genes.',
              'Traditional biotechnology foods: yoghurt, cheese, sour milk, bread, alcohol, Quorn/mycoprotein, tofu, soya sauce, sauerkraut, vinegar, tempeh, and kimchee.',
              'Antibiotic resistance Reject rules (MS 2.3 Q5): REJECT "bacteria become immune" and REJECT "antibiotics cause mutation"! Random mutation gives stronger/less permeable cell wall or antibiotic-destroying enzyme; antibiotic acts as selective agent killing susceptible cells.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_genetic_engineering.svg',
              alt: 'Five-step cartoon of genetic engineering human insulin into bacteria using restriction enzymes and ligase, plus six-step eutrophication chain',
              caption: 'Genetic Engineering & Eutrophication: making recombinant insulin in fermenters and why algal blooms suffocate fish.',
            },
            examinerTip:
              'When asked why large flightless birds (cassowaries) or rare amphibians need large reserves (MS 1.2 Q1 / 1.5 Q3), mention maintaining large population sizes for genetic diversity and reducing inbreeding.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b6_3',
            topicId: 'bio_6_3',
            category: 'Application',
            front: 'What enzyme joins human insulin DNA into a bacterial plasmid?',
            back: 'DNA ligase (after both were cut with the same restriction enzyme to produce complementary sticky ends).',
          },
          {
            id: 'fc_b6_3b',
            topicId: 'bio_6_3',
            category: 'Application',
            front: 'Why did open sandy dunes turning into shaded woodland endanger Natterjack toads (Bufo calamita)? (Topic 1.5 Q3)',
            back: 'Tree shade cools the microhabitat and dries/alters breeding pools; Natterjacks require warm open sandy heathland/dunes, so conservationists clear invading trees.',
          },
          {
            id: 'fc_b6_3c',
            topicId: 'bio_6_3',
            category: 'Evaluation',
            front: 'Why are filter-feeding mussels (Mytilus) better bioindicators than occasional river water samples?',
            back: 'Mussels filter water continuously over weeks/months and accumulate toxins in tissues, detecting intermittent pollution pulses without constant expensive lab gear.',
          },
          {
            id: 'fc_b6_3d',
            topicId: 'bio_6_3',
            category: 'Application',
            front: 'State three distinct ways non-biodegradable plastics harm aquatic ecosystems.',
            back: '1) Swallowed and block digestive tracts causing starvation; 2) Entangle/suffocate animals; 3) Shade underwater plants, leach toxins, or block river flow lowering dissolved O₂.',
          },
          {
            id: 'fc_b6_3e',
            topicId: 'bio_6_3',
            category: 'Application',
            front: 'Why do invasive zebra mussels explode in number after entering a non-native river?',
            back: 'They lack natural predators, parasites, or diseases in the new habitat and outcompete native species for phytoplankton and attachment space.',
          },
          {
            id: 'fc_b6_3f',
            topicId: 'bio_6_3',
            category: 'Evaluation',
            front: 'Give four reasons why conserving endangered amphibians and reptiles is important.',
            back: 'Maintains biodiversity & stable food webs, preserves genetic diversity, protects potential medicines/scientific research, and supports ethical/ecotourism value.',
          },
        ],
        questions: [
          {
            id: 'q_b6_3',
            topicId: 'bio_6_3',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'In eutrophication, what directly causes the sharp drop in dissolved oxygen?',
            options: [
              'Algae absorbing all oxygen',
              'Aerobic respiration by rapidly multiplying decomposer bacteria',
              'Sunlight heating the pond',
              'Fish swimming faster',
            ],
            correctIndex: 1,
            explanation:
              'Decomposer bacteria respire aerobically while breaking down dead algae and plants.',
            marks: 2,
          },
          {
            id: 'q_b6_3_2',
            topicId: 'bio_6_3',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'Natural succession turns open coastal sand dunes into shaded birch woodland. Why does this threaten the Natterjack toad (Bufo calamita), and what is the best habitat management?',
            options: [
              'Woodland overheats the sand; flood dunes with sewage',
              'Shading cools the dunes and reduces warm open breeding pools; conservationists clear invading trees and protect open dune reserves',
              'Trees produce insulin that kills toads; introduce zebra mussels',
              'Woodland increases blue light; add herbicides to rivers',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.5 Q3: Woodland shade cools the open dune habitat Natterjacks require; clearing invading scrub/trees preserves suitable reserves.',
            marks: 2,
          },
          {
            id: 'q_b6_3_3',
            topicId: 'bio_6_3',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'Why do environmental agencies monitor tissue toxin levels in Mytilus mussels rather than relying solely on single weekly water samples?',
            options: [
              'Mussels photosynthesise heavy metals into starch',
              'Mussels filter water continuously and bioaccumulate pollutants over time, revealing intermittent spills without complex apparatus',
              'Mussels swim upstream to sewage pipes',
              'Mussels neutralise acid rain completely',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.4 Q2: Filter-feeding bioindicators integrate continuous exposure cheaply.',
            marks: 2,
          },
          {
            id: 'q_b6_3_4',
            topicId: 'bio_6_3',
            unitId: 'bio_u6',
            difficulty: 'Core',
            question:
              'Which statement explains why non-biodegradable plastic bags persist as a serious hazard in rivers and oceans?',
            options: [
              'Decomposer bacteria lack enzymes to break down synthetic plastic polymers, so plastics block guts, entangle animals, and shade aquatic plants',
              'Plastics turn immediately into nitrate fertilisers causing algal blooms',
              'Plastics dissolve into harmless glucose within days',
              'Plastics increase dissolved oxygen levels rapidly',
            ],
            correctIndex: 0,
            explanation:
              'CIE MS 1.4 Q2: Lack of enzymatic breakdown makes plastics persist to cause gut blockage, entanglement, shading, and toxin leaching.',
            marks: 2,
          },
          {
            id: 'q_b6_3_5',
            topicId: 'bio_6_3',
            unitId: 'bio_u6',
            difficulty: 'Extended',
            question:
              'When producing human insulin in bacteria, why must the SAME restriction enzyme cut both the human DNA and the bacterial plasmid?',
            options: [
              'To denature the bacterial cell wall',
              'To create complementary sticky ends so DNA ligase can join the insulin gene cleanly into the plasmid',
              'To make the bacterium multicellular',
              'To convert mRNA back into glucose',
            ],
            correctIndex: 1,
            explanation:
              'Cutting both with the same restriction enzyme yields matching complementary sticky ends joined by DNA ligase.',
            marks: 2,
          },
        ],
      },
    ],
  },
];
