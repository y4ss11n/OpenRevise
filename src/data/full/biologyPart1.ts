import type { SyllabusUnit } from '../../types/study';

export const BIOLOGY_PART1_UNITS: SyllabusUnit[] = [
  {
    id: 'bio_u1',
    number: 1,
    title: 'Cells, Classification & Membrane Transport',
    description:
      'Cell ultrastructure, tissues vs organs, CIE 0610 classification & keys, kingdoms, viruses & membrane transport.',
    topics: [
      {
        id: 'bio_1_1',
        unitId: 'bio_u1',
        code: 'B1.1',
        title: 'Cell Structure, Organisation & Magnification',
        subtitle:
          'Animal, plant & prokaryotic cells (Vibrio cholerae), tissues vs organs & I = A × M calculations',
        estimatedMinutes: 18,
        learningObjectives: [
          'Compare animal, plant, and prokaryotic bacterial cells, stating the exact chemical nature of bacterial cell walls.',
          'State functions of nucleus, mitochondria, rough ER, ribosomes, chloroplasts, and cell wall.',
          'Distinguish cells, tissues, organs (e.g. a leaf), and organ systems.',
          'Calculate actual size and magnification using I = A × M (1 mm = 1000 µm) and read rate/graph differences accurately.',
        ],
        keyTerms: [
          {
            term: 'Prokaryote (e.g. Vibrio cholerae)',
            definition:
              'Unicellular organism lacking a true nucleus or membrane-bound organelles, with a naked circular loop of DNA, plasmids, 70S ribosomes, and a peptidoglycan/murein cell wall.',
          },
          {
            term: 'Mitochondrion',
            definition:
              'Site of aerobic respiration releasing ATP energy for active transport, muscle contraction, and protein synthesis.',
          },
          {
            term: 'Organ (e.g. Leaf)',
            definition:
              'A structure composed of several different tissue types (palisade, spongy mesophyll, xylem, phloem, epidermis) working together to carry out specific functions.',
          },
          {
            term: 'Ribosome',
            definition:
              'Site of protein synthesis (translation of mRNA into polypeptide chains from amino acids).',
          },
        ],
        notes: [
          {
            heading: 'Animal vs Plant vs Bacterial (Prokaryotic) Cells',
            summary:
              'While animal and plant cells are eukaryotic (membrane-bound nucleus and mitochondria), bacteria such as Vibrio cholerae are prokaryotic and much smaller.',
            comparison: {
              headers: ['Feature', 'Plant & Animal (Eukaryotic)', 'Bacterium (Prokaryotic)'],
              rows: [
                [
                  'DNA & Nucleus',
                  'Linear DNA enclosed inside a nuclear membrane',
                  'Single circular loop of naked DNA in cytoplasm + plasmids; no nucleus',
                ],
                [
                  'Organelles',
                  'Mitochondria, ER, 80S ribosomes (+ chloroplasts in plant)',
                  'No mitochondria or chloroplasts; smaller 70S ribosomes',
                ],
                [
                  'Cell Wall',
                  'Plant: cellulose; Animal: absent',
                  'Present, made of peptidoglycan / murein (NEVER cellulose)',
                ],
                [
                  'Special Features',
                  'Plant: permanent central vacuole; Animal: glycogen granules',
                  'May have flagellum for swimming and protective slime capsule',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_cell_structure.svg',
              alt: 'Illustrated comparison of animal cell and plant cell organelles with boxed labels',
              caption: 'Animal vs Plant Cell: shared organelles in the centre, plant-only extras on the right.',
            },
            examinerTip:
              'CIE Mark Scheme rule (Topic 1.1): Never write that bacteria have a "cellulose cell wall". State peptidoglycan/murein cell wall, loop of DNA / no nuclear membrane, and no membrane-bound organelles.',
          },
          {
            heading: 'Tissues, Organs & Specialised Cells (Topics 2.1–2.3)',
            summary:
              'A tissue is a group of cells with similar structure working together to perform a specific function; multiple tissues combine into an organ.',
            points: [
              'Plant vs animal features (CIE MS 2.2/2.3): State chloroplast (REJECT "chlorophyll"), (large/sap) vacuole / tonoplast (REJECT "sap" unqualified), cellulose cell wall, and starch grains / amyloplasts (REJECT "starch" unqualified). Shared with bacteria: cell membrane, cytoplasm, ribosomes, and chromosomes/strands of DNA (REJECT "DNA" unqualified).',
              'Red blood cell (erythrocyte): transports O₂/CO₂; lacks a nucleus giving more space for haemoglobin (greater oxygen-carrying capacity) and a flexible biconcave shape to squeeze through capillaries.',
              'Root hair cell paired adaptations (vs palisade cell: no chloroplasts, not column-shaped): (1) long extension/large surface area → maximise absorption; (2) carrier proteins → active transport; (3) high vacuolar solute concentration → lower water potential for osmosis; (4) thin cell wall → short diffusion path; (5) many mitochondria → release ATP (REJECT "produce energy") for active transport.',
              'Ciliated epithelial cells (trachea): goblet cell mucus traps dust, bacteria, spores, and viruses; cilia beat/waft mucus upward away from lungs to reduce pathogen entry.',
              'Why is a leaf an organ? Contains multiple distinct tissues (epidermis, palisade mesophyll, spongy mesophyll, xylem, phloem) performing photosynthesis, gas exchange, and transport.',
            ],
            examinerTip:
              'In Topic 2.3 MS: Never write "root hair cells have hairs" or "cell membrane protects the cell" (say controls movement of named substances like O₂/CO₂/nutrients in and out). For nucleus, avoid "brain of the cell"—state it controls cell activities and contains chromosomes/genes/DNA.',
          },
          {
            heading: 'Magnification & Unit Conversions',
            summary:
              'Always convert image size (I) and actual size (A) into the same unit (µm or mm) before applying I = A × M.',
            formula: {
              label: 'Magnification & Unit Scale',
              expression: 'Magnification = Image Size ÷ Actual Size  |  1 mm = 1,000 µm',
              example:
                '45 mm image of 90 µm cell: 45,000 ÷ 90 = ×500. Topic 2.3 examples: 100 mm ÷ 0.1 mm = ×1,000; 120 mm ÷ 0.06 mm = ×2,000 (allow ±1 mm ruler reading).',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_b1_1',
            topicId: 'bio_1_1',
            category: 'Formula',
            front: 'How many micrometres (µm) are in 1 millimetre (mm)?',
            back: '1,000 µm.',
          },
          {
            id: 'fc_b1_1b',
            topicId: 'bio_1_1',
            category: 'Definition',
            front: 'Which three structures do plant cells have that animal cells lack?',
            back: 'Cellulose cell wall, chloroplasts, and a permanent large central vacuole.',
          },
          {
            id: 'fc_b1_1c',
            topicId: 'bio_1_1',
            category: 'Definition',
            front: 'What material forms a bacterial cell wall, and what DNA structures do bacteria contain?',
            back: 'Peptidoglycan (murein) cell wall—NOT cellulose. DNA exists as a naked circular loop plus small rings called plasmids.',
          },
          {
            id: 'fc_b1_1d',
            topicId: 'bio_1_1',
            category: 'Application',
            front: 'Why is a leaf classified as an organ rather than a tissue?',
            back: 'It contains several distinct tissue types (palisade mesophyll, spongy mesophyll, epidermis, xylem, phloem) working together for multiple functions.',
          },
          {
            id: 'fc_b1_1e',
            topicId: 'bio_1_1',
            category: 'Application',
            front: 'What is the function of the flagellum on Vibrio cholerae?',
            back: 'Rotates/beats to propel the bacterium (swimming/movement) through intestinal fluid.',
          },
          {
            id: 'fc_b1_1f',
            topicId: 'bio_1_1',
            category: 'Formula',
            front: 'A micrograph has actual cell diameter 25 µm and image length 50 mm. Calculate magnification.',
            back: '50 mm = 50,000 µm; M = 50,000 ÷ 25 = ×2,000.',
          },
          {
            id: 'fc_b1_1g',
            topicId: 'bio_1_1',
            category: 'Evaluation',
            front: 'Which organelles are absent in prokaryotic bacterial cells compared with animal cells?',
            back: 'True nucleus (nuclear membrane), mitochondria, and endoplasmic reticulum (plus chloroplasts vs plants).',
          },
          {
            id: 'fc_b1_1h',
            topicId: 'bio_1_1',
            category: 'Application',
            front: 'Give two structural adaptations of a mature human red blood cell (erythrocyte).',
            back: 'Lacks a nucleus so there is more space for haemoglobin (greater O₂-carrying capacity) and has a flexible biconcave shape to pass through narrow capillaries.',
          },
          {
            id: 'fc_b1_1i',
            topicId: 'bio_1_1',
            category: 'Evaluation',
            front: 'Name three exact CIE 2.3 Reject traps when comparing plant, animal, and bacterial cells.',
            back: '1) Write "chloroplasts" (reject chlorophyll); 2) Write "large/sap vacuole" or "starch grains" (reject sap/starch unqualified); 3) Write "chromosomes / strands of DNA" (reject DNA unqualified).',
          },
        ],
        questions: [
          {
            id: 'q_b1_1',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'A drawing is 30 mm long and the specimen actual length is 0.06 mm. What is the magnification?',
            options: ['×50', '×180', '×500', '×1800'],
            correctIndex: 2,
            explanation: '30 ÷ 0.06 = ×500.',
            marks: 2,
          },
          {
            id: 'q_b1_1_2',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which combination of features correctly describes the cholera bacterium Vibrio cholerae?',
            options: [
              'Cellulose cell wall, mitochondria, circular DNA loop',
              'Peptidoglycan cell wall, naked loop of DNA, plasmids, no mitochondria',
              'Protein coat only, RNA core, no cytoplasm',
              'Chitin cell wall, hyphae, multiple nuclei',
            ],
            correctIndex: 1,
            explanation:
              'Bacteria are prokaryotes with a peptidoglycan/murein cell wall, naked DNA loop, plasmids, and no membrane-bound organelles (CIE MS 1.1 rejects cellulose cell wall).',
            marks: 2,
          },
          {
            id: 'q_b1_1_3',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'Which statement correctly explains why a plant leaf is classified as an organ?',
            options: [
              'All cells in a leaf are identical palisade cells',
              'It contains only dead xylem tubes',
              'It consists of several different tissue types working together for photosynthesis, transport, and gas exchange',
              'It has a cellulose cell wall around the entire structure',
            ],
            correctIndex: 2,
            explanation:
              'An organ is made of multiple distinct tissues (mesophyll, vascular bundles, epidermis) performing coordinated functions.',
            marks: 2,
          },
          {
            id: 'q_b1_1_4',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'An electron micrograph shows a mitochondrion measuring 42 mm wide at a magnification of ×14,000. What is its actual width in micrometres (µm)?',
            options: ['0.3 µm', '3.0 µm', '30 µm', '300 µm'],
            correctIndex: 1,
            explanation: 'Image = 42 mm = 42,000 µm; Actual = 42,000 ÷ 14,000 = 3.0 µm.',
            marks: 2,
          },
          {
            id: 'q_b1_1_5',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which organelle is responsible for aerobic respiration and is abundant in root hair cells carrying out active ion uptake?',
            options: ['Ribosome', 'Chloroplast', 'Mitochondrion', 'Golgi vesicle'],
            correctIndex: 2,
            explanation:
              'Mitochondria release ATP via aerobic respiration needed by carrier proteins for active transport.',
            marks: 1,
          },
          {
            id: 'q_b1_1_6',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'Which level of biological organisation correctly orders structures from simplest to most complex?',
            options: [
              'Tissue → Cell → Organ → Organ system',
              'Cell → Tissue → Organ → Organ system',
              'Organ → Tissue → Cell → Organism',
              'Cell → Organ → Tissue → Organ system',
            ],
            correctIndex: 1,
            explanation: 'Cells form tissues, tissues form organs, and organs form organ systems.',
            marks: 1,
          },
          {
            id: 'q_b1_1_7',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'A diagram of a liver cell measures 120 mm across; its actual diameter is 0.06 mm. What is its magnification? (CIE 2.3 MS Q4)',
            options: ['×200', '×720', '×2,000', '×20,000'],
            correctIndex: 2,
            explanation: '120 mm ÷ 0.06 mm = ×2,000 (both already in mm; 12 cm ÷ 0.006 cm also gives ×2,000).',
            marks: 2,
          },
          {
            id: 'q_b1_1_8',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which paired statement correctly links a root hair cell feature to its exact function? (CIE 2.3 MS Q1)',
            options: [
              'Many chloroplasts → active transport of mineral ions',
              'Many mitochondria → release ATP for active transport of mineral ions',
              'Thick waxy wall → rapid diffusion of oxygen',
              'Column shape → stores insoluble starch grains',
            ],
            correctIndex: 1,
            explanation: 'Mitochondria release ATP (reject "produce energy") needed for active transport; high vacuolar solutes lower water potential for osmosis.',
            marks: 2,
          },
          {
            id: 'q_b1_1_9',
            topicId: 'bio_1_1',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'Which structure is shared by BOTH a plant palisade cell and a bacterial cell? (CIE 2.3 MS Q5)',
            options: ['Mitochondrion', 'Cellulose cell wall', 'Ribosome', 'Nuclear membrane'],
            correctIndex: 2,
            explanation: 'Both share cell membrane, cytoplasm, ribosomes, and DNA/chromosomes; bacteria lack nucleus, mitochondria, and cellulose walls.',
            marks: 1,
          },
        ],
      },
      {
        id: 'bio_1_2',
        unitId: 'bio_u1',
        code: 'B1.2',
        title: 'Classification, Kingdoms, Arthropods & Keys',
        subtitle:
          'MRS GREN, growth vs development, binomial naming, vertebrates, molluscs, arthropods, monocots/dicots, fungi & DNA barcoding',
        estimatedMinutes: 22,
        learningObjectives: [
          'Distinguish all seven characteristics of living organisms (MRS GREN), separating growth from development.',
          'Apply binomial nomenclature rules accurately (Capitalised Genus + lowercase species).',
          'Classify the 5 kingdoms, 5 vertebrate classes, 4 arthropod groups, molluscs, viruses, monocots, and dicots.',
          'Construct and use dichotomous keys and explain how DNA sequencing/barcoding improves classification.',
        ],
        keyTerms: [
          {
            term: 'Binomial System',
            definition:
              'Universal two-part Latin naming: Capitalised Genus followed by lowercase species (e.g. Bufo calamita, Glycine max).',
          },
          {
            term: 'Development vs Growth',
            definition:
              'Growth is a permanent increase in size and dry mass; development is an increase in complexity involving cell differentiation/specialisation and new organs.',
          },
          {
            term: 'DNA Barcoding',
            definition:
              'Sequencing a short standard gene (often mitochondrial DNA) to identify species accurately when morphological keys fail.',
          },
          {
            term: 'Species',
            definition:
              'A group of organisms that can reproduce together to produce fertile offspring.',
          },
        ],
        notes: [
          {
            heading: 'Five Kingdoms, Fungi & Viruses',
            summary:
              'CIE recognises five kingdoms (Animals, Plants, Fungi, Prokaryotes, Protoctists); viruses are non-cellular and sit outside the five kingdoms.',
            comparison: {
              headers: ['Group', 'Key Cellular & Structural Features', 'CIE Exam Trap / Reject Rule'],
              rows: [
                [
                  'Fungi (e.g. Mucor)',
                  'Nuclei present, chitin cell wall, hyphae mycelium, produce spores from sporangia',
                  'Use "feeding hyphae SECRETE enzymes" for extracellular digestion—REJECT "roots" and REJECT "excrete"!',
                ],
                [
                  'Prokaryotes (Bacteria)',
                  'Unicellular, peptidoglycan wall, naked DNA loop + plasmids, may have slime capsule',
                  'Have capsule and plasmids; lack nucleus, hyphae, and spores.',
                ],
                [
                  'Viruses',
                  'Protein coat enclosing DNA or RNA; replicate only inside living host cells',
                  'No cytoplasm, no cell membrane, no organelles, no spores.',
                ],
              ],
            },
          },
          {
            heading: 'Vertebrates, Molluscs & Arthropods (Paper 4 Rules)',
            summary:
              'Examiners test exact diagnostic features from tables and specimen photographs. Memorise both positive features and absent structures.',
            comparison: {
              headers: ['Animal Group', 'Diagnostic Features', 'Strict CIE Mark Scheme Note'],
              rows: [
                [
                  'Vertebrate Classes',
                  'Mammals (hair/fur, external pinnae, mammary glands); Birds (feathers, beak, leg scales); Reptiles (dry scales); Amphibians (moist scaleless skin); Bony fish (wet scales, fins)',
                  'For unique visible bird features state feathers & beak (REJECT wings alone!). Amphibians have moist skin without scales or pinnae.',
                ],
                [
                  'Arthropods',
                  'All share: segmented body, jointed limbs, exoskeleton. Insects (6 legs, 2 pairs of wings); Arachnids (8 legs, no antennae); Crustaceans (carapace, >4 pairs legs, 2 pairs antennae); Myriapods (≥10 jointed legs, 1–2 pairs/segment)',
                  'Spell "arthropod" correctly (REJECT "anthropod"). State insects have TWO PAIRS of wings (4 wings)—REJECT "two wings"!',
                ],
                [
                  'Molluscs (e.g. Limax, Mytilus, Octopus)',
                  'Soft unsegmented body, muscular foot, mantle, visceral mass, radula, mucus/slime; shell may be external, internal, or absent',
                  'State "muscular foot" (IGNORE "feet/legs"). Mytilus attaches via byssus threads and closes shell against desiccation.',
                ],
              ],
            },
          },
          {
            heading: 'Flowering Plants (Monocots vs Dicots) & DNA Barcoding',
            summary:
              'Monocots and dicots are distinguished in diagrams by visible leaf venation, leaf width, and petal counts, while DNA sequencing resolves cryptic species.',
            points: [
              'Monocots (e.g. Lilium tigrinum): parallel leaf veins, narrow strap-like leaves, flower parts in multiples of 3 (or 6), fibrous roots.',
              'Dicots (e.g. Glycine max, Ranunculus): network/branched (reticulate) veins, broad leaves, flower parts in 4s or 5s, taproot.',
              'Binomial traps: In Glycine max, the genus is Glycine (REJECT "Glycine max" as genus!). In Bufo bufo and Bufo calamita, shared genus Bufo shows close evolutionary relationship; species name always begins lowercase.',
              'DNA barcoding & cladograms (MS 2.2 Q4): Most cell DNA is in the nucleus, while mitochondria hold a small circular gene ideal for barcoding. Cladograms map evolutionary relationships and DNA similarity—closer branch points indicate more closely related clades.',
              'Insect & arthropod Reject rules (MS 2.2 Q4): Spell arthropod with "arthr" (REJECT "anthropod"). For insects, state body divided into three parts (head, thorax, abdomen)—REJECT "segmented body" unqualified!',
              'Diploid vs development (MS 2.1 Q4): Diploid means two sets / pairs of chromosomes (one set from each haploid gamete—ignore unqualified "2n"). Development means increase in complexity and cell differentiation (REJECT "increase in cell number/size").',
            ],
            diagram: {
              src: '/assets/diagrams/bio_classification_arthropods.svg',
              alt: 'Illustrated guide comparing the four arthropod classes, a dichotomous key flow, and the five kingdoms plus viruses',
              caption: 'Arthropods & 5 Kingdoms: legs/antennae rules, how dichotomous keys split choices, and binomial naming.',
            },
            examinerTip:
              'If a question asks for VISIBLE features of a flowering shoot showing it is a monocot or dicot, write parallel vs network veins, narrow vs broad leaves, or petal multiples (3 vs 4/5). REJECT "one/two cotyledons" because cotyledons are inside seeds and not visible on a shoot!',
          },
        ],
        flashcards: [
          {
            id: 'fc_b1_2',
            topicId: 'bio_1_2',
            category: 'Definition',
            front: 'What defines organisms belonging to the same species?',
            back: 'They can reproduce together to produce fertile offspring.',
          },
          {
            id: 'fc_b1_2b',
            topicId: 'bio_1_2',
            category: 'Evaluation',
            front: 'Two binomial rules tested in CIE Paper 4 for Glycine max and Bufo calamita?',
            back: '1) First word is the Genus (Glycine / Bufo) with a capital letter—never give the full two-word name as the genus. 2) Second word is the species and MUST start lowercase.',
          },
          {
            id: 'fc_b1_2c',
            topicId: 'bio_1_2',
            category: 'Definition',
            front: 'State three diagnostic features of molluscs (e.g. slugs, mussels, snails).',
            back: 'Soft unsegmented body, muscular foot (not "legs"), mantle, visceral mass, mucus/slime, and radula.',
          },
          {
            id: 'fc_b1_2d',
            topicId: 'bio_1_2',
            category: 'Application',
            front: 'How do fungi feed on bread or dead organic matter? (Include CIE Reject rule)',
            back: 'Branched feeding hyphae (NEVER "roots") SECRETE (NEVER "excrete") digestive enzymes for extracellular digestion, then absorb soluble glucose/nutrients.',
          },
          {
            id: 'fc_b1_2e',
            topicId: 'bio_1_2',
            category: 'Application',
            front: 'Which visible shoot features distinguish a monocot from a dicot? (What is rejected?)',
            back: 'Monocot: parallel veins, narrow leaves, flower parts in 3s/6s. Dicot: network/branched veins, broad leaves, flower parts in 4s/5s. (Cotyledon count is rejected for shoot diagrams.)',
          },
          {
            id: 'fc_b1_2f',
            topicId: 'bio_1_2',
            category: 'Definition',
            front: 'Compare insects, arachnids, crustaceans, and myriapods.',
            back: 'Insects: 6 legs, 2 pairs wings; Arachnids: 8 legs, no antennae; Crustaceans: calcified carapace, >4 pairs legs, 2 pairs antennae; Myriapods: ≥10 legs on segmented body.',
          },
          {
            id: 'fc_b1_2g',
            topicId: 'bio_1_2',
            category: 'Application',
            front: 'Why is mitochondrial DNA barcoding used alongside dichotomous keys?',
            back: 'Provides fast, cheap, objective species identification even when morphological keys fail (e.g. damaged tissue, juvenile larvae, or cryptic species).',
          },
          {
            id: 'fc_b1_2h',
            topicId: 'bio_1_2',
            category: 'Definition',
            front: 'Distinguish growth from development in living organisms.',
            back: 'Growth is a permanent increase in size and dry mass; development is an increase in complexity via cell specialisation/differentiation and formation of new organs.',
          },
        ],
        questions: [
          {
            id: 'q_b1_2',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question: 'How many pairs of legs do insects have compared with arachnids?',
            options: [
              'Insects 3 pairs, arachnids 4 pairs',
              'Insects 4 pairs, arachnids 3 pairs',
              'Both have 3 pairs',
              'Insects 5 pairs, arachnids 4 pairs',
            ],
            correctIndex: 0,
            explanation: 'Insects have 6 legs (3 pairs); arachnids (spiders, ticks) have 8 legs (4 pairs).',
            marks: 1,
          },
          {
            id: 'q_b1_2_2',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which row correctly matches structures present (✓) or absent (✗) in a bacterium, a virus, and a fungus?',
            options: [
              'Spores: bacterium ✗, virus ✗, fungus ✓ | Capsule: bacterium ✓ | Nucleus: fungus ✓',
              'Spores: bacterium ✓, virus ✗, fungus ✓ | Hyphae: virus ✓ | Nucleus: bacterium ✓',
              'Capsule: fungus ✓ | Hyphae: bacterium ✓ | Spores: virus ✓',
              'Nucleus: bacterium ✓, virus ✓, fungus ✓ | Spores: fungus ✗',
            ],
            correctIndex: 0,
            explanation:
              'CIE MS 1.3 Q3: Fungi produce spores, hyphae, and nuclei; bacteria can have a slime capsule (no nucleus/hyphae/spores); viruses lack all four.',
            marks: 2,
          },
          {
            id: 'q_b1_2_3',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'A student inspects a flowering shoot diagram of Lilium tigrinum and identifies it as a monocotyledon. Which visible feature earns full marks?',
            options: [
              'Single cotyledon inside the seed',
              'Parallel leaf veins and flower parts in multiples of 3',
              'Branched network venation and broad leaves',
              'Presence of vascular bundles in a ring',
            ],
            correctIndex: 1,
            explanation:
              'Parallel venation, narrow leaves, and petal/stamen multiples of 3 or 6 are visible monocot shoot features (CIE MS 1.4 Q3 rejects cotyledon count when unseen).',
            marks: 2,
          },
          {
            id: 'q_b1_2_4',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'The soybean plant has the binomial name Glycine max. Which statement is correct?',
            options: [
              'The genus is Glycine max and the species is Glycine',
              'The genus is Glycine and the species name begins with a lowercase letter',
              'Both genus and species must begin with capital letters',
              'max indicates it belongs to the kingdom Fungi',
            ],
            correctIndex: 1,
            explanation:
              'Genus comes first and is capitalised (Glycine); species epithet follows and always starts with a lowercase letter.',
            marks: 1,
          },
          {
            id: 'q_b1_2_5',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which statement accurately explains fungal extracellular nutrition?',
            options: [
              'Fungal roots excrete bile salts onto starch',
              'Feeding hyphae secrete digestive enzymes onto food and absorb soluble glucose and amino acids',
              'Chloroplasts in sporangia carry out photosynthesis',
              'Hyphae engulf solid food particles by phagocytosis',
            ],
            correctIndex: 1,
            explanation:
              'CIE MS 1.3 Q3 requires "feeding hyphae" (rejecting roots) and "secrete enzymes" (rejecting excrete).',
            marks: 2,
          },
          {
            id: 'q_b1_2_6',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which vertebrate pair correctly matches diagnostic skin and external features?',
            options: [
              'Amphibians: dry scaly skin and external pinnae',
              'Mammals: hair/fur, external pinnae (ears), and mammary glands',
              'Birds: moist scaleless skin and wings only',
              'Reptiles: feathers on legs and mammary glands',
            ],
            correctIndex: 1,
            explanation:
              'Mammals possess hair/fur, external pinnae, and mammary glands; amphibians have moist skin, reptiles dry scales, and birds feathers + beak.',
            marks: 2,
          },
          {
            id: 'q_b1_2_7',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Why is DNA barcoding increasingly used alongside dichotomous keys to classify myriapods and rare amphibians?',
            options: [
              'It eliminates the need for ribosomes in cells',
              'Mitochondrial DNA base sequences accurately distinguish look-alike or damaged specimens',
              'It converts discontinuous traits into continuous traits',
              'It forces different species to interbreed',
            ],
            correctIndex: 1,
            explanation:
              'Sequencing mitochondrial barcoding genes gives rapid, objective identification even when morphological keys fail.',
            marks: 2,
          },
          {
            id: 'q_b1_2_8',
            topicId: 'bio_1_2',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Which visible body description earns full CIE marks for distinguishing an insect from other arthropods? (MS 2.2 Q4)',
            options: [
              'Segmented body only',
              'Body divided into three parts (head, thorax, abdomen), one pair of antennae, and three pairs of legs',
              'Four pairs of legs and no antennae',
              'Two wings and a calcified carapace',
            ],
            correctIndex: 1,
            explanation: 'CIE MS 2.2 Q4 rejects unqualified "segmented body"; insects have head, thorax, abdomen, 1 pair of antennae, 3 pairs of legs, compound eyes, and 2 pairs of wings.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_1_3',
        unitId: 'bio_u1',
        code: 'B1.3',
        title: 'Diffusion, Osmosis & Active Transport',
        subtitle:
          'Concentration gradients, water potential, turgor/plasmolysis, root hair uptake & Vibrio cholerae chloride ion pumps',
        estimatedMinutes: 17,
        learningObjectives: [
          'Compare passive diffusion and osmosis with energy-requiring active transport.',
          'Explain turgid, flaccid, and plasmolysed plant cells using water potential gradients.',
          'Apply active transport and osmosis together to root hair mineral uptake and cholera diarrhoea.',
        ],
        keyTerms: [
          {
            term: 'Osmosis',
            definition:
              'Net movement of water molecules from a region of higher water potential to lower water potential across a partially permeable membrane.',
          },
          {
            term: 'Active Transport',
            definition:
              'Movement of particles through membrane carrier proteins against a concentration gradient using ATP energy from respiration.',
          },
          {
            term: 'Plasmolysis',
            definition:
              'Condition in concentrated solution where water leaves a plant cell by osmosis and the cytoplasm/cell membrane pulls away from the cell wall.',
          },
          {
            term: 'Turgor Pressure',
            definition:
              'Outward pressure of cell contents against the inelastic cellulose cell wall in dilute solution, supporting non-woody stems.',
          },
        ],
        notes: [
          {
            heading: 'Diffusion vs Osmosis vs Active Transport',
            summary:
              'Diffusion and osmosis are passive processes driven by kinetic energy down gradients; active transport moves ions/molecules against a concentration gradient.',
            comparison: {
              headers: ['Process', 'Particles & Direction', 'Energy & Membrane Needed'],
              rows: [
                [
                  'Diffusion',
                  'Any gas/solute particles down concentration gradient (high → low)',
                  'Passive (no ATP); membrane not always required',
                ],
                [
                  'Osmosis',
                  'Water molecules only, high → low water potential',
                  'Passive (no ATP); requires partially permeable membrane',
                ],
                [
                  'Active Transport',
                  'Mineral ions / glucose against concentration gradient (low → high)',
                  'Requires ATP from respiration + specific carrier protein pumps',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_osmosis_transport.svg',
              alt: 'Illustrated two-step beaker diagram showing osmosis across a partially permeable membrane',
              caption: 'Water molecules pass freely from dilute to concentrated side; large solute molecules are blocked.',
            },
          },
          {
            heading: 'Water Potential & Cholera Mechanism (Topic 1.1 Link)',
            summary:
              'Osmosis explains both plant turgor and the severe watery diarrhoea caused by Vibrio cholerae toxins in the small intestine.',
            points: [
              'Plant cells in pure water: water enters by osmosis → vacuole swells → cell becomes turgid; inelastic cellulose cell wall prevents bursting.',
              'Animal cells (e.g. red blood cells) in pure water: swell and burst (lysis) because they lack a cell wall.',
              'Cholera mechanism (CIE MS 1.1 Q1): Cholera toxin activates chloride ion pumps → Cl⁻ ions move into the small intestine lumen by active transport (requiring ATP) → lowers water potential in lumen → water moves out of blood/gut epithelial cells by osmosis → watery diarrhoea.',
              'Red blood cell & potato isotonic data (CIE MS 2.1 Q2 & MS 3 Q1/Q3): RBCs remain normal biconcave (isotonic, no net water movement) at 0.15 mol dm⁻³ (always include units!) and shrink/crenate at 0.20 mol dm⁻³. Potato sticks are isotonic at ~1.0 mol dm⁻³ NaCl; always blot/pat dry before weighing to remove excess surface water (REJECT "dry mass"). Boiling/cooking potatoes denatures membrane proteins (REJECT "killed proteins") and destroys the cell membrane so no osmosis occurs.',
              'Visking tubing starch & iodine test (CIE MS 3 Q2): Iodine molecules are small enough to diffuse through membrane pores into the bag and stain starch blue-black; starch molecules are too large to diffuse out (ignore "osmosis" for iodine/starch!).',
              'CO₂ diffusion paths (CIE MS 3 Q2): From muscle cell mitochondrion → cytoplasm/tissue fluid/blood plasma → capillary wall → vena cava → heart → pulmonary artery → lungs → alveoli → exhaled. Into leaf: stoma → spongy mesophyll air spaces → palisade cell → chloroplast (ignore "chlorophyll").',
            ],
            formula: {
              label: 'Percentage Change in Mass (Osmosis Experiments, MS 3 Q3)',
              expression: '% Change = (Final Mass − Start Mass) ÷ Start Mass × 100',
              example:
                'Onion piece drops from 183 g to 175 g: (175 − 183) ÷ 183 × 100 = −4.4% (ALWAYS include the minus sign!). Converting to % allows fair comparison when start masses differ; read isotonic value where curve crosses 0% (e.g. 44 ± 1 g dm⁻³)—never extrapolate past tested concentrations.',
            },
            examinerTip:
              'In every osmosis question, write "water potential gradient" (ignore "water concentration") and "partially permeable membrane". Factors affecting diffusion/transport (MS 3 Q2): temperature, surface area, gradient, molecule size/type, membrane thickness/distance (ignore unqualified "distance"), pressure, carrier proteins, and ATP/mitochondria.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b1_3',
            topicId: 'bio_1_3',
            category: 'Application',
            front: 'Why do root hair cells stop absorbing nitrate ions if cyanide blocks respiration?',
            back: 'Nitrate uptake uses active transport via carrier proteins, which requires ATP energy from aerobic respiration.',
          },
          {
            id: 'fc_b1_3b',
            topicId: 'bio_1_3',
            category: 'Application',
            front: 'Explain how Vibrio cholerae causes watery diarrhoea using active transport and osmosis.',
            back: 'Cholera toxin causes active transport of Cl⁻ ions into the small intestine lumen using ATP, lowering water potential so water exits epithelial cells/blood by osmosis.',
          },
          {
            id: 'fc_b1_3c',
            topicId: 'bio_1_3',
            category: 'Definition',
            front: 'What happens to a plant cell placed in concentrated sucrose solution?',
            back: 'Water exits by osmosis down a water potential gradient; the vacuole shrinks and the cell membrane pulls away from the cell wall (plasmolysis).',
          },
          {
            id: 'fc_b1_3d',
            topicId: 'bio_1_3',
            category: 'Application',
            front: 'Why do red blood cells burst in distilled water while onion epidermal cells do not?',
            back: 'Onion cells have a tough, inelastic cellulose cell wall that resists osmotic expansion (becoming turgid); animal RBCs lack a cell wall.',
          },
          {
            id: 'fc_b1_3e',
            topicId: 'bio_1_3',
            category: 'Evaluation',
            front: 'Why is Oral Rehydration Therapy (ORT) given alongside antibiotics for cholera?',
            back: 'ORT supplies water, sodium, and glucose to replace lost fluids and ions rapidly while preventing fatal dehydration.',
          },
          {
            id: 'fc_b1_3f',
            topicId: 'bio_1_3',
            category: 'Definition',
            front: 'State three factors that increase the rate of passive diffusion across membranes.',
            back: 'Steeper concentration gradient, higher temperature (greater particle kinetic energy), larger surface area, and shorter diffusion distance.',
          },
          {
            id: 'fc_b1_3g',
            topicId: 'bio_1_3',
            category: 'Application',
            front: 'Why are potato sticks blotted dry before weighing, and why do boiled potatoes show no osmosis? (CIE MS 3 Q1)',
            back: 'Blotting removes excess surface water so only potato stick mass is measured (reject "dry mass"). Boiling denatures membrane proteins (reject "killed proteins") and damages the cell membrane so osmosis stops.',
          },
          {
            id: 'fc_b1_3h',
            topicId: 'bio_1_3',
            category: 'Application',
            front: 'In a Visking tubing experiment with starch inside and iodine outside, why does only the inside turn blue-black?',
            back: 'Iodine molecules are small enough to diffuse through membrane pores into the bag to stain starch; starch molecules are too large to diffuse out through the pores.',
          },
          {
            id: 'fc_b1_3i',
            topicId: 'bio_1_3',
            category: 'Formula',
            front: 'An onion disc starts at 183 g and ends at 175 g in sucrose solution. Calculate % mass change and explain why % is plotted.',
            back: '(175 − 183) ÷ 183 × 100 = −4.4% (must keep minus sign). Percentage allows valid/fair comparison when initial masses differ.',
          },
        ],
        questions: [
          {
            id: 'q_b1_3',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'A potato cylinder loses mass after immersion in concentrated sucrose solution. Why?',
            options: [
              'Sucrose entered by active transport',
              'Water moved out by osmosis down a water potential gradient',
              'Cell walls dissolved',
              'Starch diffused out',
            ],
            correctIndex: 1,
            explanation:
              'Water potential is higher inside potato cells than in concentrated sucrose, so water exits across partially permeable membranes by osmosis.',
            marks: 2,
          },
          {
            id: 'q_b1_3_2',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'How does cholera toxin cause rapid water loss into the small intestine lumen?',
            options: [
              'Active transport of chloride ions into the lumen lowers water potential, drawing water out by osmosis',
              'Cholera bacteria photosynthesise using intestinal water',
              'Villi pump starch molecules into the blood',
              'Protein channels allow red blood cells to diffuse into the gut',
            ],
            correctIndex: 0,
            explanation:
              'Cl⁻ ions pumped via active transport (ATP) into the intestinal lumen lower its water potential so water leaves surrounding tissues by osmosis (CIE MS 1.1 Q1).',
            marks: 2,
          },
          {
            id: 'q_b1_3_3',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'Which condition describes a plant cell whose cell membrane has pulled away from its cell wall in concentrated salt solution?',
            options: ['Turgid', 'Plasmolysed', 'Haemolysed', 'Crenated'],
            correctIndex: 1,
            explanation:
              'Water leaves by osmosis, shrinking the protoplast away from the rigid cellulose wall (plasmolysis).',
            marks: 1,
          },
          {
            id: 'q_b1_3_4',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'If oxygen is removed from soil around a root hair cell, why does nitrate uptake fall sharply?',
            options: [
              'Osmosis stops without oxygen',
              'Diffusion requires aerobic respiration',
              'Active transport via carrier proteins stops without ATP from aerobic respiration',
              'Root hair cell walls collapse immediately',
            ],
            correctIndex: 2,
            explanation:
              'Active transport against a concentration gradient needs ATP produced mainly in aerobic respiration.',
            marks: 2,
          },
          {
            id: 'q_b1_3_5',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'A Visking tubing bag filled with 10% glucose solution is placed in pure water. Which direction does water move?',
            options: [
              'From the bag into the pure water',
              'From the pure water into the bag down a water potential gradient',
              'No net movement occurs',
              'Water moves by active transport into the pure water',
            ],
            correctIndex: 1,
            explanation:
              'Pure water has the highest water potential (0), so water diffuses into the lower water potential inside the bag.',
            marks: 1,
          },
          {
            id: 'q_b1_3_6',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Human red blood cells keep their normal biconcave shape in 0.15 mol dm⁻³ salt solution, but appear shrunken/crenated in 0.20 mol dm⁻³ solution. Why? (CIE 2.1 MS Q2)',
            options: [
              'Salt entered the cells by osmosis at 0.20 mol dm⁻³',
              '0.15 mol dm⁻³ is isotonic (no net water movement); 0.20 mol dm⁻³ has lower water potential so water leaves cells by osmosis',
              'At 0.20 mol dm⁻³ red blood cell walls collapse',
              '0.15 mol dm⁻³ triggers active transport of haemoglobin',
            ],
            correctIndex: 1,
            explanation: '0.15 mol dm⁻³ matches blood water potential (include units!); higher solute concentration draws water out causing crenation.',
            marks: 2,
          },
          {
            id: 'q_b1_3_7',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'An onion sample starts at 183 g and drops to 175 g after soaking in sucrose solution. What is its percentage change in mass? (CIE MS 3 Q3)',
            options: ['−8.0%', '−4.4%', '+4.6%', '−4.8%'],
            correctIndex: 1,
            explanation: '(175 − 183) ÷ 183 × 100 = −4.37% ≈ −4.4% (minus sign required for mass loss!).',
            marks: 2,
          },
          {
            id: 'q_b1_3_8',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Extended',
            question:
              'Starch solution is sealed inside Visking tubing suspended in brown iodine solution. After 20 minutes, the inside turns blue-black while the outside stays brown. Why? (CIE MS 3 Q2)',
            options: [
              'Starch moved out by active transport',
              'Iodine diffused in by osmosis',
              'Iodine molecules are small enough to diffuse through membrane pores, while starch molecules are too large to diffuse out',
              'The tubing broke down starch into glucose',
            ],
            correctIndex: 2,
            explanation: 'CIE MS 3 Q2 distinguishes pore size diffusion (ignore "osmosis" for iodine/starch).',
            marks: 2,
          },
          {
            id: 'q_b1_3_9',
            topicId: 'bio_1_3',
            unitId: 'bio_u1',
            difficulty: 'Core',
            question:
              'Why does a cooked/boiled potato stick fail to gain mass when placed in pure water? (CIE MS 3 Q1)',
            options: [
              'Boiling turns all starch reserves inside the potato into insoluble cellulose',
              'Boiling denatures membrane proteins, destroying the partially permeable membrane',
              'High temperature collapses cellulose cell walls so no water can enter cells',
              'Pure water reaches osmotic equilibrium with boiled cytoplasm immediately',
            ],
            correctIndex: 1,
            explanation: 'CIE MS 3 Q1 requires "protein denatured" (reject "killed proteins") and damaged cell membrane.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u2',
    number: 2,
    title: 'Biological Molecules, Enzymes & Nutrition',
    description:
      'Food tests, DNA structure, enzyme kinetics & denaturation, photosynthesis, plant source/sink starch & human digestion.',
    topics: [
      {
        id: 'bio_2_1',
        unitId: 'bio_u2',
        code: 'B2.1',
        title: 'Biological Molecules, Food Tests & Enzymes',
        subtitle:
          'Carbohydrates, proteins, lipids, food tests, enzyme active-site collisions & root starch condensation/hydrolysis',
        estimatedMinutes: 18,
        learningObjectives: [
          'Recall monomers of starch/glycogen (glucose), protein (amino acids), and fats (fatty acids + glycerol) plus DNA A–T / C–G pairing.',
          'Describe Iodine, Benedict’s, Biuret, Ethanol Emulsion, and DCPIP vitamin C tests.',
          'Explain temperature and pH effects on kinetic energy, enzyme-substrate complexes, and denaturation.',
        ],
        keyTerms: [
          {
            term: 'Denaturation',
            definition:
              'Irreversible change in tertiary shape of an enzyme’s active site due to excessive heat or extreme pH so substrate no longer fits.',
          },
          {
            term: 'Enzyme-Substrate Complex',
            definition:
              'Temporary complementary binding between substrate and enzyme active site before products are released.',
          },
          {
            term: 'DCPIP Test',
            definition:
              'Blue indicator dye decolourised to colourless when vitamin C (ascorbic acid) is added.',
          },
          {
            term: 'Condensation Polymerisation',
            definition:
              'Enzyme-catalysed joining of soluble sugars (e.g. sucrose/glucose) into insoluble starch for storage in plant roots.',
          },
        ],
        notes: [
          {
            heading: 'Food Tests & Biological Monomers',
            summary:
              'Every biological macromolecule is built from smaller repeating subunits and tested with a specific colour-change reagent.',
            comparison: {
              headers: ['Nutrient', 'Test & Condition', 'Positive Result'],
              rows: [
                ['Starch', 'Iodine solution (cold)', 'Orange-brown → Blue-black'],
                ['Reducing sugar (glucose)', 'Benedict’s solution + heat (80°C water bath)', 'Blue → Green → Yellow → Brick-red precipitate'],
                ['Protein', 'Biuret reagent (NaOH + CuSO₄, cold)', 'Blue → Lilac / Purple'],
                ['Lipids (fats/oils)', 'Dissolve in ethanol, pour into water', 'Cloudy white emulsion'],
                ['Vitamin C', 'Add drop-by-drop to blue DCPIP', 'Blue → Colourless'],
              ],
            },
          },
          {
            heading: 'Enzyme Temperature Kinetics & Root Starch Enzymes (Topic 1.5 Link)',
            summary:
              'Enzymes catalyse both starch synthesis in summer roots (sink) and starch breakdown in winter roots (source), and show strict temperature/pH curves.',
            points: [
              '10°C → 30°C (rising curve): molecules gain kinetic energy → move faster → more frequent effective collisions between substrate and enzyme active site → faster rate.',
              'Above optimum temperature (e.g. >45–50°C): excess vibration breaks bonds holding active site shape → active site changes shape → enzyme is DENATURED and substrate no longer fits.',
              'Summer vs winter root starch (CIE MS 1.5 Q1): In summer, leaves send sucrose via phloem to roots (sink), where enzymes build insoluble starch; in winter (no leaves/photosynthesis), enzymes break down starch to glucose for respiration to keep root cells alive.',
              'Enzyme graph & lock-and-key wording (CIE MS 2.2 Q2): On catalase O₂-volume curves, state volume rises rapidly then levels off/reaches a plateau and quote exact values WITH UNITS (e.g. 6.2 cm³ O₂ at 90 s; ignore "reaction stops"). Describe active site and substrate as having COMPLEMENTARY shapes (REJECT "same shape"!)—enzyme is unchanged and reusable.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_enzyme_lock_key.svg',
              alt: 'Cartoon diagram of enzyme lock-and-key model, enzyme-substrate complex, and temperature denaturation curve',
              caption: 'Enzymes catalyse reactions via complementary active sites and denature at extreme temperature or pH.',
            },
            examinerTip:
              'CIE Mark Scheme rule (MS 1.5 Q1 & 2.2 Q2): Enzymes are proteins, NOT living organisms! Never write "killed/destroyed" (say DENATURED), and never write substrate and active site are the "same shape" (say COMPLEMENTARY shapes).',
          },
        ],
        flashcards: [
          {
            id: 'fc_b2_1',
            topicId: 'bio_2_1',
            category: 'Application',
            front: 'Why does enzyme reaction rate fall sharply above 50°C?',
            back: 'High thermal energy breaks bonds maintaining the active site shape, denaturing the enzyme so the substrate is no longer complementary.',
          },
          {
            id: 'fc_b2_1b',
            topicId: 'bio_2_1',
            category: 'Evaluation',
            front: 'Why does CIE reject "enzymes are killed above 50°C"?',
            back: 'Enzymes are non-living protein molecules, not cells; say they are denatured (active site shape permanently altered).',
          },
          {
            id: 'fc_b2_1c',
            topicId: 'bio_2_1',
            category: 'Application',
            front: 'Explain why rate increases between 10°C and 30°C in an enzyme-catalysed root reaction.',
            back: 'Higher temperature gives enzyme and substrate molecules more kinetic energy, increasing collision frequency and enzyme-substrate complex formation.',
          },
          {
            id: 'fc_b2_1d',
            topicId: 'bio_2_1',
            category: 'Definition',
            front: 'State the reagent and positive colour change for reducing sugars vs protein.',
            back: 'Reducing sugars: Benedict’s + heat (blue → brick-red). Protein: Biuret reagent cold (blue → purple/lilac).',
          },
          {
            id: 'fc_b2_1e',
            topicId: 'bio_2_1',
            category: 'Application',
            front: 'Why does a winter buttercup root convert stored starch back into glucose?',
            back: 'Without leaves to photosynthesise, root enzymes break starch to glucose so root cells can respire and stay alive until spring.',
          },
          {
            id: 'fc_b2_1f',
            topicId: 'bio_2_1',
            category: 'Definition',
            front: 'What are the complementary base pairs in a DNA double helix?',
            back: 'Adenine pairs with Thymine (A–T), and Cytosine pairs with Guanine (C–G).',
          },
        ],
        questions: [
          {
            id: 'q_b2_1',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question: 'Which reagent turns purple/lilac in the presence of protein?',
            options: ['Iodine solution', 'Benedict’s solution', 'Biuret reagent', 'Ethanol'],
            correctIndex: 2,
            explanation: 'Biuret tests for peptide bonds in proteins (blue → lilac/purple).',
            marks: 1,
          },
          {
            id: 'q_b2_1_2',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'When testing the enzyme that converts sucrose into starch in Ranunculus roots, rate drops to zero at 65°C. What is the precise explanation?',
            options: [
              'Heat permanently destroys all substrate molecules before collisions happen',
              'High temperature makes the substrate stop diffusing toward the active site',
              'The enzyme denatures so its active site is no longer complementary to substrate',
              'Product concentration falls sharply because starch absorbs excess heat energy',
            ],
            correctIndex: 2,
            explanation:
              'CIE MS 1.5 Q1 requires "denatured" and loss of active site complementarity (rejecting "killed").',
            marks: 2,
          },
          {
            id: 'q_b2_1_3',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Increasing temperature from 10°C to 30°C triples enzyme activity primarily because:',
            options: [
              'More enzyme molecules are produced by ribosomes',
              'Molecules gain kinetic energy, resulting in more frequent successful collisions at the active site',
              'The pH rises closer to 12',
              'Activation energy disappears completely',
            ],
            correctIndex: 1,
            explanation:
              'Greater kinetic energy leads to faster movement and more frequent enzyme-substrate collisions.',
            marks: 2,
          },
          {
            id: 'q_b2_1_4',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question:
              'A food sample gives a cloudy white emulsion when shaken with ethanol and poured into water, and stays blue with Benedict’s after heating. What does it contain?',
            options: [
              'Reducing sugar only',
              'Lipids (fats/oils), no reducing sugar',
              'Starch and protein',
              'Vitamin C only',
            ],
            correctIndex: 1,
            explanation:
              'White emulsion indicates lipids; remaining blue in heated Benedict’s indicates absence of reducing sugar.',
            marks: 2,
          },
          {
            id: 'q_b2_1_5',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'If a DNA sample contains 22% adenine (A) bases, what percentage of the DNA bases is guanine (G)?',
            options: ['22%', '28%', '44%', '56%'],
            correctIndex: 1,
            explanation: 'A = T = 22% (44% total), leaving 56% split equally between C and G → G = 28%.',
            marks: 2,
          },
          {
            id: 'q_b2_1_6',
            topicId: 'bio_2_1',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Pepsin works best at pH 2 in the stomach. What happens to pepsin when it enters the alkaline small intestine (pH 8)?',
            options: [
              'It speeds up to digest starch',
              'It becomes denatured because pH 8 alters charges and breaks bonds around its active site',
              'It converts into amylase',
              'It remains active indefinitely',
            ],
            correctIndex: 1,
            explanation: 'Extreme pH away from optimum denatures the enzyme active site.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_2_2',
        unitId: 'bio_u2',
        code: 'B2.2',
        title: 'Plant Nutrition & Leaf Structure',
        subtitle:
          'Photosynthesis equation, limiting factors, leaf cross-section, hydrogencarbonate indicator & mineral deficiencies',
        estimatedMinutes: 17,
        learningObjectives: [
          'State word and balanced symbol equations for photosynthesis and explain glucose fates.',
          'Identify limiting factors (light intensity, CO₂ concentration, temperature) on rate graphs.',
          'Relate waxy cuticle, palisade mesophyll, spongy mesophyll, air spaces, guard cells, and stomata to function.',
          'Explain nitrate and magnesium ion deficiency symptoms.',
        ],
        keyTerms: [
          {
            term: 'Limiting Factor',
            definition:
              'The factor in shortest supply at a given moment that restricts the overall rate of photosynthesis.',
          },
          {
            term: 'Chlorosis',
            definition:
              'Yellowing of leaves caused by magnesium deficiency because Mg²⁺ is needed to synthesise chlorophyll.',
          },
          {
            term: 'Stomata',
            definition:
              'Microscopic pores mostly on the lower epidermis bordered by guard cells that regulate CO₂ entry and water vapour loss.',
          },
          {
            term: 'Hydrogencarbonate Indicator',
            definition:
              'Red indicator that turns purple when CO₂ is absorbed (high photosynthesis) and yellow when CO₂ increases (net respiration).',
          },
        ],
        notes: [
          {
            heading: 'Photosynthesis Equation & Glucose Uses',
            summary:
              'Chlorophyll in chloroplasts transfers light energy into chemical energy stored in glucose molecules.',
            formula: {
              label: 'Photosynthesis Equation',
              expression: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
              example:
                'Glucose is converted into insoluble starch (storage), cellulose (cell walls), sucrose (phloem transport), lipids, and amino acids (with nitrate ions).',
            },
          },
          {
            heading: 'Leaf Tissue Adaptations & Mineral Deficiencies',
            summary:
              'Every tissue layer in a dicot leaf maximises light capture and rapid CO₂ diffusion while minimising water loss.',
            points: [
              'Transparent waxy cuticle & upper epidermis: reduce water evaporation while letting light reach palisade cells.',
              'Palisade mesophyll: tall vertical cells tightly packed near upper surface with abundant chloroplasts.',
              'Spongy mesophyll: loosely packed with interconnected air spaces for rapid CO₂ diffusion to palisade cells (label air/gas space distinctly—MS 2.2 Q2 rejects writing "spongy mesophyll" for the air gap).',
              'Nitrate ions (NO₃⁻): needed to make amino acids → proteins; deficiency causes stunted growth.',
              'Magnesium ions (Mg²⁺) & sucrose export (MS 2.2 Q3): Mg²⁺ makes chlorophyll; deficiency causes yellow leaves (chlorosis/necrosis), stunted growth, ~3–4× lower sucrose transport out of leaves in phloem, and ~10× higher sucrose build-up inside leaves.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_photosynthesis_leaf.svg',
              alt: 'Cartoon cross-section of a leaf showing waxy cuticle, palisade mesophyll, spongy mesophyll, xylem, phloem, and stomata',
              caption: 'Leaf tissue adaptations maximise sunlight capture in palisade cells and rapid CO₂/O₂ diffusion via stomata.',
            },
            examinerTip:
              'On a photosynthesis rate graph, where the curve slopes upward, the x-axis variable is the limiting factor. Where the curve flattens out (plateau), another factor (CO₂ or temperature) has become limiting.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b2_2',
            topicId: 'bio_2_2',
            category: 'Application',
            front: 'Why does a plant deficient in magnesium develop yellow leaves?',
            back: 'Magnesium ions are needed to synthesise chlorophyll; without chlorophyll, leaves turn yellow (chlorosis) and absorb less light.',
          },
          {
            id: 'fc_b2_2b',
            topicId: 'bio_2_2',
            category: 'Formula',
            front: 'Write the balanced chemical equation for photosynthesis.',
            back: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in presence of light and chlorophyll).',
          },
          {
            id: 'fc_b2_2c',
            topicId: 'bio_2_2',
            category: 'Application',
            front: 'What colour does hydrogencarbonate indicator turn in bright light with pondweed vs in the dark?',
            back: 'Bright light: purple (CO₂ consumed > produced). Dark: yellow (only respiration releases CO₂).',
          },
          {
            id: 'fc_b2_2d',
            topicId: 'bio_2_2',
            category: 'Definition',
            front: 'Why is glucose stored as starch in chloroplasts and roots instead of staying as glucose?',
            back: 'Starch is insoluble and compact, so it does not lower cell water potential or cause excessive osmotic water uptake.',
          },
          {
            id: 'fc_b2_2e',
            topicId: 'bio_2_2',
            category: 'Application',
            front: 'How do stomata and spongy mesophyll air spaces assist photosynthesis?',
            back: 'Stomata allow CO₂ gas to diffuse into the leaf and spongy air spaces provide a rapid diffusion pathway with large surface area to mesophyll cells.',
          },
          {
            id: 'fc_b2_2f',
            topicId: 'bio_2_2',
            category: 'Evaluation',
            front: 'Why must a potted plant be destarched in darkness for 48 hours before testing starch production?',
            back: 'To ensure any existing starch is respired or converted, proving new starch formed only under the experimental variable.',
          },
        ],
        questions: [
          {
            id: 'q_b2_2',
            topicId: 'bio_2_2',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Which leaf tissue layer contains the highest density of chloroplasts for light absorption?',
            options: ['Upper epidermis', 'Palisade mesophyll', 'Waxy cuticle', 'Lower epidermis'],
            correctIndex: 1,
            explanation:
              'Column-shaped palisade mesophyll cells sit near the upper surface packed with chloroplasts.',
            marks: 1,
          },
          {
            id: 'q_b2_2_2',
            topicId: 'bio_2_2',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'On a graph of photosynthesis rate vs light intensity at 0.04% CO₂ and 20°C, the curve plateaus at high light intensity. Raising CO₂ to 0.1% increases the plateau height. What limited the original plateau?',
            options: ['Light intensity', 'Carbon dioxide concentration', 'Chlorophyll volume', 'Oxygen concentration'],
            correctIndex: 1,
            explanation:
              'Adding more CO₂ raised the maximum rate, proving CO₂ concentration was the limiting factor along the flat plateau.',
            marks: 2,
          },
          {
            id: 'q_b2_2_3',
            topicId: 'bio_2_2',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question:
              'A pondweed shoot sealed in red hydrogencarbonate indicator is wrapped in black foil for 4 hours. What colour will the indicator turn and why?',
            options: [
              'Purple, because photosynthesis absorbs CO₂',
              'Yellow, because respiration releases CO₂ in darkness',
              'Stays red, because plants do not respire in the dark',
              'Blue-black, because starch leaks out',
            ],
            correctIndex: 1,
            explanation:
              'Without light, photosynthesis stops while respiration continues releasing acidic CO₂, turning the indicator yellow.',
            marks: 2,
          },
          {
            id: 'q_b2_2_4',
            topicId: 'bio_2_2',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question:
              'Why does a seedling grown in nitrate-free mineral solution show severe stunting?',
            options: [
              'Nitrates are needed to form cellulose cell walls',
              'Nitrates supply nitrogen needed to build amino acids and proteins for growth',
              'Nitrates absorb blue wavelengths of sunlight',
              'Nitrates open stomata at night',
            ],
            correctIndex: 1,
            explanation: 'Nitrate ions combine with glucose derivatives to synthesise amino acids and proteins.',
            marks: 2,
          },
          {
            id: 'q_b2_2_5',
            topicId: 'bio_2_2',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Why is a leaf boiled briefly in water and then heated in ethanol in a hot water bath (no naked flame) before adding iodine?',
            options: [
              'Water activates enzymes; ethanol dissolves protein',
              'Boiling water softens cells/kills membranes; ethanol removes green chlorophyll so blue-black starch colour is visible',
              'Ethanol turns starch purple directly',
              'Water oxidises glucose into sucrose',
            ],
            correctIndex: 1,
            explanation:
              'Boiling kills/softens leaf cells and hot ethanol extracts chlorophyll (flammable—keep away from Bunsen flames) so iodine results are clearly seen.',
            marks: 2,
          },
        ],
      },
      {
        id: 'bio_2_3',
        unitId: 'bio_u2',
        code: 'B2.3',
        title: 'Human Diet & Alimentary Canal',
        subtitle:
          'Balanced diet, mechanical/chemical digestion, enzymes, bile emulsification, villi & hepatic assimilation',
        estimatedMinutes: 17,
        learningObjectives: [
          'Relate nutrient requirements to age, pregnancy, activity level, and deficiency diseases (scurvy, rickets).',
          'Describe roles of salivary/pancreatic amylase, maltase, pepsin, trypsin, lipase, HCl, and bile.',
          'Explain adaptations of small intestine villi and microvilli plus roles of hepatic portal vein and lacteals.',
        ],
        keyTerms: [
          {
            term: 'Emulsification',
            definition:
              'Physical breakdown of large lipid droplets into tiny droplets by bile salts, increasing surface area for lipase digestion.',
          },
          {
            term: 'Assimilation',
            definition:
              'Uptake and use of absorbed digested nutrients by body cells (e.g. amino acids built into proteins, glucose respired).',
          },
          {
            term: 'Peristalsis',
            definition:
              'Wave-like contractions of circular and longitudinal smooth muscle pushing food along the alimentary canal.',
          },
          {
            term: 'Lacteal',
            definition:
              'Blind-ending lymphatic capillary inside each villus that absorbs fatty acids and glycerol.',
          },
        ],
        notes: [
          {
            heading: 'Chemical Digestion & Enzyme Compartments',
            summary:
              'Each section of the gut provides a specific pH tailored to its digestive enzymes.',
            comparison: {
              headers: ['Organ & pH', 'Enzyme / Secretion', 'Reaction Catalysed'],
              rows: [
                ['Mouth (pH ~7)', 'Salivary amylase', 'Starch → Maltose (maltase on ileum epithelium → glucose)'],
                ['Stomach (pH 2, HCl)', 'Pepsin (protease) + HCl', 'Proteins → Polypeptides; HCl kills bacteria & gives optimum pH 2'],
                ['Duodenum (pH 8)', 'Bile (liver/gall bladder) + pancreatic amylase, trypsin, lipase', 'Bile neutralises acid & emulsifies fats; trypsin → amino acids; lipase → fatty acids + glycerol'],
              ],
            },
          },
          {
            heading: 'Villi Adaptations & Why Bile Is Not an Enzyme',
            summary:
              'The ileum maximises diffusion and active transport rate using folds, villi, and microvilli.',
            points: [
              'Bile is produced in the liver and stored in the gall bladder: alkaline salts neutralise acidic chyme from the stomach AND emulsify fats (physical breakdown, no chemical bond broken).',
              'Villi adaptations: 1) Villi + microvilli create huge surface area; 2) Epithelium is one cell thick for short diffusion distance; 3) Dense capillary network + lacteals maintain steep concentration gradients.',
              'Deficiency diseases: Vitamin C lack → scurvy (bleeding gums); Vitamin D / Calcium lack → rickets (soft bent bones); Iron lack → anaemia.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_digestive_system.svg',
              alt: 'Step-by-step diagram of the human alimentary canal digestive enzymes paired with a cutaway diagram of one ileum villus',
              caption: 'Alimentary Canal & Villus: journey of food through enzymes, bile emulsification, and absorption via capillaries and lacteals.',
            },
            examinerTip:
              'Never write that bile "digests fats chemically" or "breaks down fats into fatty acids". Bile EMULSIFIES fats physically to increase surface area for LIPASE.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b2_3',
            topicId: 'bio_2_3',
            category: 'Definition',
            front: 'Name three adaptations of villi for nutrient absorption.',
            back: '1) Huge surface area (microvilli), 2) One-cell-thick wall (short diffusion distance), 3) Dense capillary network + lacteal maintaining steep gradients.',
          },
          {
            id: 'fc_b2_3b',
            topicId: 'bio_2_3',
            category: 'Application',
            front: 'State the two functions of hydrochloric acid (HCl) in the stomach.',
            back: '1) Kills ingested bacteria/pathogens in food. 2) Provides the acidic pH (~2) required for optimum pepsin protease activity.',
          },
          {
            id: 'fc_b2_3c',
            topicId: 'bio_2_3',
            category: 'Evaluation',
            front: 'Explain why bile speeds up fat digestion even though it contains NO enzymes.',
            back: 'Bile neutralises stomach acid to create optimum alkaline pH for lipase, and emulsifies large lipid globules into tiny droplets with greater surface area.',
          },
          {
            id: 'fc_b2_3d',
            topicId: 'bio_2_3',
            category: 'Definition',
            front: 'Where is maltase located in the small intestine and what does it digest?',
            back: 'On the membranes of epithelial cells lining the small intestine (ileum); digests maltose into glucose.',
          },
          {
            id: 'fc_b2_3e',
            topicId: 'bio_2_3',
            category: 'Definition',
            front: 'Which blood vessel carries absorbed glucose and amino acids from the ileum directly to the liver?',
            back: 'The hepatic portal vein.',
          },
          {
            id: 'fc_b2_3f',
            topicId: 'bio_2_3',
            category: 'Application',
            front: 'Why is cellulose/dietary fibre essential even though humans lack enzymes to digest it?',
            back: 'Adds bulk to food so smooth gut muscles can push it smoothly along by peristalsis, preventing constipation.',
          },
        ],
        questions: [
          {
            id: 'q_b2_3',
            topicId: 'bio_2_3',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question: 'Where are fatty acids and glycerol absorbed inside a villus?',
            options: ['Blood capillaries', 'Lacteal', 'Goblet cell', 'Hepatic portal vein'],
            correctIndex: 1,
            explanation: 'Lacteals absorb digested lipids into the lymphatic system.',
            marks: 1,
          },
          {
            id: 'q_b2_3_2',
            topicId: 'bio_2_3',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'If the bile duct becomes blocked by a gallstone, which process is most directly impaired in the duodenum?',
            options: [
              'Pepsin digestion of protein in the stomach',
              'Emulsification of lipids and neutralisation of acidic chyme',
              'Salivary amylase breakdown of starch',
              'Water reabsorption in the colon',
            ],
            correctIndex: 1,
            explanation:
              'Without bile entering the duodenum, large fat droplets are not emulsified and acid from the stomach is poorly neutralised.',
            marks: 2,
          },
          {
            id: 'q_b2_3_3',
            topicId: 'bio_2_3',
            unitId: 'bio_u2',
            difficulty: 'Core',
            question:
              'Which vitamin or mineral deficiency causes bleeding gums and slow wound healing (scurvy)?',
            options: ['Vitamin D', 'Iron', 'Vitamin C', 'Calcium'],
            correctIndex: 2,
            explanation: 'Vitamin C is needed for collagen synthesis; deficiency causes scurvy.',
            marks: 1,
          },
          {
            id: 'q_b2_3_4',
            topicId: 'bio_2_3',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Which sequence correctly traces starch digestion to final absorption in the ileum?',
            options: [
              'Starch → sucrose (lipase) → glucose (pepsin) → lacteal',
              'Starch → maltose (amylase) → glucose (maltase) → blood capillaries → hepatic portal vein',
              'Starch → amino acids (trypsin) → glycogen → hepatic vein',
              'Starch → fatty acids (bile) → glucose → capillaries',
            ],
            correctIndex: 1,
            explanation:
              'Amylase hydrolyses starch to maltose; membrane-bound maltase converts maltose to glucose, which enters villus capillaries.',
            marks: 2,
          },
          {
            id: 'q_b2_3_5',
            topicId: 'bio_2_3',
            unitId: 'bio_u2',
            difficulty: 'Extended',
            question:
              'Why is it accurate to describe ingestion of chyme from the stomach into the duodenum as needing alkaline secretions?',
            options: [
              'Trypsin and pancreatic lipase denature at pH 2 and need alkaline conditions (~pH 8)',
              'Starch turns into acid in the ileum',
              'Villi dissolve in neutral water',
              'Pepsin needs pH 9 to function',
            ],
            correctIndex: 0,
            explanation:
              'Pancreatic enzymes have alkaline optima (~pH 8), so bile and pancreatic hydrogencarbonate neutralise stomach HCl.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u3',
    number: 3,
    title: 'Transport, Immunity & Gas Exchange',
    description:
      'Xylem & phloem translocation, plant sinks/sources, heart double circulation, cholera/active/passive immunity, lungs & breathing.',
    topics: [
      {
        id: 'bio_3_1',
        unitId: 'bio_u3',
        code: 'B3.1',
        title: 'Transport in Plants: Xylem, Phloem & Transpiration',
        subtitle:
          'Transpiration pull, potometer variables, wilting & seasonal source-to-sink phloem translocation',
        estimatedMinutes: 17,
        learningObjectives: [
          'Compare xylem (unidirectional water/minerals, dead lignified tubes) and phloem (bidirectional sucrose/amino acids).',
          'Explain transpiration stream cohesion-tension and potometer effects of temperature, humidity, wind, and light.',
          'Explain seasonal reversal of source and sink organs (e.g. Ranunculus roots in summer vs winter).',
        ],
        keyTerms: [
          {
            term: 'Transpiration',
            definition:
              'Loss of water vapour from leaves by evaporation from moist mesophyll cell walls and diffusion out through stomata.',
          },
          {
            term: 'Translocation',
            definition:
              'Movement of dissolved sucrose and amino acids through living phloem sieve tubes from regions of production/release (sources) to regions of use/storage (sinks).',
          },
          {
            term: 'Source vs Sink',
            definition:
              'A source exports sucrose (e.g. photosynthesising summer leaves, or winter storage roots breaking down starch); a sink imports sucrose for growth or storage.',
          },
          {
            term: 'Wilting',
            definition:
              'Drooping of stems and leaves when transpiration water loss exceeds root water uptake, making cells flaccid.',
          },
        ],
        notes: [
          {
            heading: 'Xylem vs Phloem & Potometer Variables',
            summary:
              'Xylem carries water and dissolved minerals upward only; phloem carries sucrose and amino acids both up and down depending on season.',
            comparison: {
              headers: ['Feature', 'Xylem Vessels', 'Phloem Sieve Tubes'],
              rows: [
                ['Substances carried', 'Water and mineral ions (e.g. NO₃⁻, Mg²⁺)', 'Sucrose and amino acids'],
                ['Cell structure', 'Dead hollow tubes, no end walls, thick lignin rings', 'Living sieve tube cells with perforated sieve plates + companion cells'],
                ['Direction of flow', 'Unidirectional (roots → stems → leaves)', 'Bidirectional (source → sink)'],
              ],
            },
          },
          {
            heading: 'Transpiration Factors & Seasonal Root Storage (Topic 1.5 Link)',
            summary:
              'Transpiration rate depends on water vapour concentration gradient and stomatal opening; root cells switch between sink and source seasonally.',
            points: [
              'Higher temperature: increases kinetic energy → faster evaporation from mesophyll surfaces and faster diffusion out of stomata.',
              'Higher wind speed: sweeps away humid boundary air around leaf → maintains steep water vapour gradient.',
              'Higher humidity: saturates outside air with water vapour → flattens gradient → reduces transpiration rate.',
              'Higher light intensity: stimulates guard cells to open stomata for CO₂ uptake → increases transpiration.',
              'Seasonal phloem reversal (CIE MS 1.5 Q1 & 2.3 Q2): In summer, leaves export sucrose in phloem sieve tubes (NOT companion cells; REJECT "glucose/nutrients") to roots (sink) for starch storage; in winter, roots become the source releasing sugars.',
              'Transpiration pull & leaf hairs (CIE MS 2.1 Q3): Evaporation from mesophyll cell surfaces into air spaces (REJECT "evaporation through stomata") lowers leaf water potential → water enters leaf from xylem by osmosis → cohesion/adhesion (polar water molecules sticking together) pulls water column upward under tension. Lower-surface leaf hairs trap a humid boundary layer reducing the water vapour concentration gradient, cutting transpiration and wilting.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_plant_transport.svg',
              alt: 'Comparison of xylem transpiration vessel and phloem sieve tube translocation, four transpiration factors, and stem vs root vascular bundle layout',
              caption: 'Plant Transport: hollow lignified xylem (one-way) vs living phloem sieve tubes (two-way) and environmental factors.',
            },
            examinerTip:
              'Remember water evaporates from MESOPHYLL CELL SURFACES into leaf air spaces first, then DIFFUSES as water vapour out through stomata (REJECT "through stomata" for evaporation).',
          },
        ],
        flashcards: [
          {
            id: 'fc_b3_1',
            topicId: 'bio_3_1',
            category: 'Application',
            front: 'Why does high humidity reduce transpiration rate?',
            back: 'Humid air increases water vapour outside the leaf, lowering the water vapour concentration gradient between leaf air spaces and the air.',
          },
          {
            id: 'fc_b3_1b',
            topicId: 'bio_3_1',
            category: 'Application',
            front: 'Why can the same plant root act as a phloem sink in summer and a source in winter?',
            back: 'In summer, photosynthesising leaves export sucrose to roots for starch storage (sink); in winter, roots hydrolyse starch into sucrose/glucose to supply tissues (source).',
          },
          {
            id: 'fc_b3_1c',
            topicId: 'bio_3_1',
            category: 'Definition',
            front: 'State two structural features of xylem vessels that adapt them for water transport.',
            back: 'Hollow lumen with no cytoplasm or end walls (continuous column of water) and lignified walls to resist collapse under tension.',
          },
          {
            id: 'fc_b3_1d',
            topicId: 'bio_3_1',
            category: 'Application',
            front: 'How does wind speed increase potometer bubble movement?',
            back: 'Moving air blows water vapour away from the leaf exterior, keeping the water vapour concentration gradient steep.',
          },
          {
            id: 'fc_b3_1e',
            topicId: 'bio_3_1',
            category: 'Evaluation',
            front: 'Why does covering the lower epidermis of a leaf with petroleum jelly cut transpiration far more than covering the upper epidermis?',
            back: 'Most stomata are located on the lower epidermis; blocking them prevents water vapour diffusion.',
          },
          {
            id: 'fc_b3_1f',
            topicId: 'bio_3_1',
            category: 'Definition',
            front: 'Which carbohydrate travels in phloem rather than glucose, and why?',
            back: 'Sucrose—because it is less chemically reactive and less likely to be respired during transit.',
          },
        ],
        questions: [
          {
            id: 'q_b3_1',
            topicId: 'bio_3_1',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question: 'Which substances are transported in phloem sieve tubes from source to sink?',
            options: [
              'Water and nitrates only',
              'Sucrose and amino acids',
              'Starch and oxygen',
              'Glucose and carbon dioxide',
            ],
            correctIndex: 1,
            explanation: 'Phloem translocates dissolved sucrose and amino acids.',
            marks: 1,
          },
          {
            id: 'q_b3_1_2',
            topicId: 'bio_3_1',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'In summer, Ranunculus roots are a sink; in early spring before leaves emerge, the roots act as a source. Which statement explains what happens in summer?',
            options: [
              'Xylem pumps starch down from flowers to roots',
              'Phloem translocates sucrose from leaves to roots, where enzymes condense it into insoluble starch',
              'Roots absorb sucrose directly from soil bacteria',
              'Stomata close permanently to keep starch in leaves',
            ],
            correctIndex: 1,
            explanation:
              'Photosynthesising leaves export sucrose down phloem to roots (sink), where enzymes build starch storage (CIE MS 1.5 Q1).',
            marks: 2,
          },
          {
            id: 'q_b3_1_3',
            topicId: 'bio_3_1',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'Which environmental change causes the FASTEST rate of transpiration from a leafy shoot in a potometer?',
            options: [
              'Cold, dark, humid, still air',
              'Warm, bright, dry (low humidity), windy air',
              'Warm, dark, saturated humidity',
              'Cool, bright, enclosed plastic bag around shoot',
            ],
            correctIndex: 1,
            explanation:
              'Light opens stomata, warmth increases evaporation, dry air and wind maintain the steepest water vapour diffusion gradient.',
            marks: 2,
          },
          {
            id: 'q_b3_1_4',
            topicId: 'bio_3_1',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'Why does a woody ring of bark removed around a trunk kill the roots over several weeks even while leaves stay green temporarily?',
            options: [
              'Xylem is destroyed immediately',
              'Phloem just beneath the bark is severed, stopping sucrose translocation to root cells for respiration',
              'Roots cannot absorb water without bark',
              'Mineral ions diffuse downward in phloem',
            ],
            correctIndex: 1,
            explanation:
              'Ringing removes peripheral phloem, starving roots of sucrose while deeper xylem still supplies water upward.',
            marks: 2,
          },
          {
            id: 'q_b3_1_5',
            topicId: 'bio_3_1',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'During midday heat, a potted plant wilts because:',
            options: [
              'Phloem bursts inside the stem',
              'Rate of transpiration exceeds rate of water uptake, making cells flaccid',
              'Lignin dissolves in warm xylem sap',
              'Guard cells pump starch out of roots',
            ],
            correctIndex: 1,
            explanation: 'Net water loss reduces cell turgor pressure until cells become flaccid.',
            marks: 1,
          },
        ],
      },
      {
        id: 'bio_3_2',
        unitId: 'bio_u3',
        code: 'B3.2',
        title: 'Heart, Blood Vessels & Immunity',
        subtitle:
          'Double circulation, valves, arteries/veins/capillaries, cholera vaccination, active vs passive immunity & chitosan clotting',
        estimatedMinutes: 19,
        learningObjectives: [
          'Trace blood flow through right atrium/ventricle → pulmonary artery → lungs → pulmonary vein → left atrium/ventricle → aorta.',
          'Compare arteries, veins, and capillaries and explain coronary heart disease risk factors.',
          'Explain vaccination, active vs passive immunity (including maternal antibodies via placenta), and fibrin blood clotting.',
        ],
        keyTerms: [
          {
            term: 'Active Immunity',
            definition:
              'Long-term defence where lymphocytes produce specific antibodies and memory cells after antigen exposure from infection or vaccination.',
          },
          {
            term: 'Passive Immunity',
            definition:
              'Short-term defence from receiving ready-made antibodies (e.g. across the placenta or in breast milk) without producing memory cells.',
          },
          {
            term: 'Double Circulation',
            definition:
              'Blood passes through the heart twice per complete body circuit: low-pressure pulmonary circuit to lungs and high-pressure systemic circuit to body.',
          },
          {
            term: 'Antigen & Antibody',
            definition:
              'Antigens are specific surface molecules on pathogens; antibodies are complementary proteins secreted by lymphocytes that bind and clump/neutralise pathogens.',
          },
        ],
        notes: [
          {
            heading: 'Heart Chambers, Valves & Blood Vessels',
            summary:
              'Septum separates oxygenated (left) and deoxygenated (right) blood; valves ensure one-way flow.',
            comparison: {
              headers: ['Vessel', 'Wall & Lumen', 'Function & Pressure'],
              rows: [
                ['Artery', 'Thick muscular & elastic wall, narrow lumen, no valves (except semilunar at heart exit)', 'Carries high-pressure blood away from heart; elastic recoil smooths surges'],
                ['Vein', 'Thinner wall, wide lumen, pocket valves along length', 'Returns low-pressure blood to heart; valves prevent backflow'],
                ['Capillary', 'Wall one endothelial cell thick, tiny lumen', 'Slow flow & short diffusion path for O₂, glucose, CO₂, and urea exchange'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_heart_circulation.svg',
              alt: 'Cartoon diagram of the human heart showing four chambers, valves, vena cava, pulmonary artery, pulmonary vein, aorta, and septum',
              caption: 'Double circulation keeps oxygenated (left side, thicker muscle wall) and deoxygenated blood (right side) separated.',
            },
          },
          {
            heading: 'Vaccination, Herd Immunity & Blood Clotting (Topics 1.1 & 1.2)',
            summary:
              'Vaccines train lymphocytes safely before real pathogen attack, while blood clotting seals wounds and blocks pathogen entry.',
            points: [
              'How cholera vaccination works (CIE MS 1.1 Q1): Vaccine introduces dead/attenuated Vibrio cholerae or harmless antigens → lymphocytes recognise complementary antigens → divide to secrete antibodies AND produce memory cells → rapid secondary immune response if live cholera bacteria enter + herd immunity stops transmission.',
              'Passive immunity via placenta & breast milk (CIE MS 1.4 Q1): Maternal antibodies cross placenta giving newborn immediate short-term protection until its own immune system matures.',
              'Blood clotting & chitosan dressings (CIE MS 1.2 Q2 & 2.1 Q2): Platelets release clotting factors (prothrombin → thrombin enzyme + Ca²⁺ ions) converting soluble fibrinogen → insoluble fibrin mesh trapping red blood cells to seal wounds against bacterial entry.',
              'Capillary adaptations (CIE MS 3 Q2): Thin wall / one cell thick (REJECT "thin cell wall"!) for short diffusion distance; small lumen/diameter so many capillaries reach every cell close to RBCs; extensive network for large surface area; pores allowing easy exchange.',
            ],
            examinerTip:
              'Never write that antibodies "engulf" bacteria or that phagocytes make antibodies! Phagocytes ENGULF and digest pathogens; LYMPHOCYTES make complementary antibodies and memory cells.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b3_2',
            topicId: 'bio_3_2',
            category: 'Application',
            front: 'Why is the left ventricle wall thicker than the right ventricle wall?',
            back: 'It must contract more forcefully to pump oxygenated blood at high pressure to the whole body, whereas the right ventricle pumps only to nearby lungs.',
          },
          {
            id: 'fc_b3_2b',
            topicId: 'bio_3_2',
            category: 'Application',
            front: 'Explain step-by-step how a cholera vaccine provides long-term immunity.',
            back: 'Vaccine contains weakened/dead pathogen with unique antigens → lymphocytes produce specific antibodies and memory cells → fast massive antibody response upon later exposure.',
          },
          {
            id: 'fc_b3_2c',
            topicId: 'bio_3_2',
            category: 'Evaluation',
            front: 'Why does passive immunity via maternal antibodies across the placenta last only a few months?',
            back: 'The infant’s own lymphocytes were not stimulated by antigens, so no memory cells were formed and donated antibodies break down over time.',
          },
          {
            id: 'fc_b3_2d',
            topicId: 'bio_3_2',
            category: 'Definition',
            front: 'Outline the chemical conversion that forms a blood clot mesh.',
            back: 'Platelets trigger conversion of soluble plasma protein fibrinogen into insoluble fibrin threads that trap red blood cells.',
          },
          {
            id: 'fc_b3_2e',
            topicId: 'bio_3_2',
            category: 'Application',
            front: 'Why are chitosan bandages useful on serious wounds? (Topic 1.2)',
            back: 'Positively charged chitosan attracts negatively charged red blood cells into a fibrin clot, seals wounds, is antibacterial, and rarely triggers allergy.',
          },
          {
            id: 'fc_b3_2f',
            topicId: 'bio_3_2',
            category: 'Definition',
            front: 'How do arterioles and veins differ from pulmonary artery/vein oxygen content?',
            back: 'Pulmonary artery carries DEOXYGENATED blood to lungs; pulmonary vein carries OXYGENATED blood back to the left atrium.',
          },
        ],
        questions: [
          {
            id: 'q_b3_2',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question: 'Which blood vessel brings oxygenated blood from the lungs to the left atrium?',
            options: ['Aorta', 'Pulmonary artery', 'Pulmonary vein', 'Vena cava'],
            correctIndex: 2,
            explanation: 'The pulmonary vein carries oxygenated blood from lungs to the left atrium.',
            marks: 1,
          },
          {
            id: 'q_b3_2_2',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'How does vaccinating most of a community against cholera protect even unvaccinated infants (herd immunity)?',
            options: [
              'Antibodies pass through drinking water',
              'Vaccinated individuals develop memory cells and destroy the pathogen quickly, reducing transmission to others',
              'Vaccines mutate Vibrio cholerae into fungi',
              'Phagocytes leave the bloodstream into the skin',
            ],
            correctIndex: 1,
            explanation:
              'High vaccination coverage breaks transmission chains because fewer hosts carry and spread live bacteria (CIE MS 1.1 Q1).',
            marks: 2,
          },
          {
            id: 'q_b3_2_3',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'Which statement accurately distinguishes active immunity from passive immunity?',
            options: [
              'Passive immunity produces memory cells; active immunity does not',
              'Active immunity involves lymphocytes making antibodies and memory cells after antigen exposure; passive immunity uses ready-made antibodies with no memory cells',
              'Active immunity wears off in two weeks',
              'Only passive immunity uses specific protein shapes',
            ],
            correctIndex: 1,
            explanation:
              'Only active immunity stimulates clonal memory cell production for long-term protection.',
            marks: 2,
          },
          {
            id: 'q_b3_2_4',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'Which blood component converts soluble fibrinogen into an insoluble mesh of fibrin fibres at a wound?',
            options: [
              'Red blood cells',
              'Clotting enzymes released from platelets',
              'Ciliated epithelial cells',
              'Chitin granules',
            ],
            correctIndex: 1,
            explanation: 'Platelets release factors initiating the cascade from fibrinogen to insoluble fibrin.',
            marks: 1,
          },
          {
            id: 'q_b3_2_5',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'During exercise, heart rate rises and coronary arteries supply extra blood to cardiac muscle. Why is a blockage in a coronary artery life-threatening?',
            options: [
              'Blood cannot reach the brain directly',
              'Cardiac muscle cells lack oxygen and glucose for aerobic respiration and die (heart attack)',
              'The diaphragm stops flattening',
              'Hepatic portal blood clots inside the lungs',
            ],
            correctIndex: 1,
            explanation:
              'Coronary arteries nourish the heart muscle wall itself; blockage starves myocardium of oxygen for ATP.',
            marks: 2,
          },
          {
            id: 'q_b3_2_6',
            topicId: 'bio_3_2',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'Why do veins contain pocket valves while arteries generally do not?',
            options: [
              'Veins carry blood at low pressure and valves prevent backflow toward capillaries',
              'Arteries carry deoxygenated blood',
              'Veins have thicker elastic walls that collapse',
              'Valves pump oxygen into red blood cells',
            ],
            correctIndex: 0,
            explanation: 'Low venous pressure requires valves to maintain unidirectional return to the heart.',
            marks: 1,
          },
        ],
      },
      {
        id: 'bio_3_3',
        unitId: 'bio_u3',
        code: 'B3.3',
        title: 'Gas Exchange & Breathing',
        subtitle:
          'Alveoli adaptations, trachea goblet/ciliated cells, diaphragm/intercostal inhalation mechanics & limewater test',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain alveoli adaptations (large surface area, moist one-cell-thick walls, dense capillary network, ventilation).',
          'Describe inhalation vs exhalation using external/internal intercostal muscles, diaphragm, thorax volume, and pressure.',
          'Compare composition of inspired vs expired air and explain increased breathing rate during exercise.',
        ],
        keyTerms: [
          {
            term: 'Alveoli',
            definition:
              'Millions of tiny air sacs with moist, one-cell-thick squamous walls surrounded by capillaries for rapid O₂ and CO₂ diffusion.',
          },
          {
            term: 'Goblet Cells',
            definition:
              'Cells in trachea and bronchus lining that secrete sticky mucus to trap inhaled dust and bacteria.',
          },
          {
            term: 'External Intercostal Muscles',
            definition:
              'Muscles between ribs that contract during inhalation to pull the ribcage upward and outward.',
          },
          {
            term: 'C-shaped Cartilage Rings',
            definition:
              'Incomplete rings in the trachea wall keeping the airway open during pressure drops in inhalation.',
          },
        ],
        notes: [
          {
            heading: 'Ventilation Mechanics (Inhalation vs Exhalation)',
            summary:
              'Air moves passively down pressure gradients created by changes in thoracic cavity volume.',
            comparison: {
              headers: ['Structure / Property', 'Inhalation (Breathing In)', 'Exhalation (Quiet Breathing Out)'],
              rows: [
                ['Diaphragm', 'Contracts and flattens downward', 'Relaxes and domes upward'],
                ['External intercostals', 'Contract (internal relax) → ribs move UP & OUT', 'Relax (internal contract in forced breathing) → ribs DOWN & IN'],
                ['Thorax volume & pressure', 'Volume INCREASES → Pressure DROPS below atmospheric', 'Volume DECREASES → Pressure RISES above atmospheric'],
              ],
            },
          },
          {
            heading: 'Inspired vs Expired Air & Exercise Control',
            summary:
              'Gas exchange occurs continuously across alveoli while blood flow and breathing maintain steep gradients.',
            points: [
              'Inspired air: ~21% O₂, 0.04% CO₂, variable water vapour. Expired air: ~16% O₂, 4% CO₂, saturated water vapour, warmed to 37°C.',
              'Limewater test: bubbling expired air turns limewater milky faster than inspired air because expired air has ~100× higher CO₂.',
              'Exercise response & trace calculation (CIE MS 3 Q4): Higher muscle aerobic respiration produces more toxic metabolic CO₂ → carried in blood plasma → lowers blood pH (more acidic) → brain stimulates diaphragm and intercostals to contract faster and deeper (breaths become irregular and deeper with higher lung pressure). Trace example: 1 breath = 6 s − 1 s = 5 s → 60 ÷ 5 = 12 breaths/min.',
            ],
            diagram: {
              src: '/assets/diagrams/bio_gas_exchange_alveoli.svg',
              alt: 'Diagram of oxygen and carbon dioxide diffusion in an alveolus beside inhalation and exhalation chest pressure mechanics',
              caption: 'Gas Exchange & Breathing: alveolus adaptations for fast diffusion plus volume/pressure changes during breathing.',
            },
            examinerTip:
              'Never write that "the lungs suck air in" or "lungs contract". In CIE MS 3 Q4 inhalation marks, state BOTH external intercostals contract AND internal intercostals relax → ribs lift upward/outward, diaphragm contracts & flattens, thorax volume rises, pressure falls below atmospheric.',
          },
        ],
        flashcards: [
          {
            id: 'fc_b3_3',
            topicId: 'bio_3_3',
            category: 'Application',
            front: 'State what happens to thorax volume and pressure during inhalation.',
            back: 'External intercostals and diaphragm contract → thorax volume increases → pressure drops below atmospheric pressure → air flows into lungs.',
          },
          {
            id: 'fc_b3_3b',
            topicId: 'bio_3_3',
            category: 'Definition',
            front: 'How do goblet cells and ciliated cells protect the lungs from infection?',
            back: 'Goblet cells secrete mucus to trap dust and bacteria; ciliated cells waft the mucus upward to the throat to be swallowed.',
          },
          {
            id: 'fc_b3_3c',
            topicId: 'bio_3_3',
            category: 'Application',
            front: 'Why does breathing rate increase during vigorous exercise?',
            back: 'Higher respiration releases more CO₂, lowering blood pH; the brain detects this and increases nerve impulses to diaphragm and intercostals to expel CO₂ and take in O₂.',
          },
          {
            id: 'fc_b3_3d',
            topicId: 'bio_3_3',
            category: 'Definition',
            front: 'State the percentage of O₂ and CO₂ in expired air compared with inspired air.',
            back: 'Inspired: 21% O₂, 0.04% CO₂. Expired: 16% O₂, 4% CO₂ (plus saturated water vapour).',
          },
          {
            id: 'fc_b3_3e',
            topicId: 'bio_3_3',
            category: 'Application',
            front: 'Why is the trachea reinforced with C-shaped rings of cartilage?',
            back: 'Prevents the trachea from collapsing inward when thoracic air pressure falls below atmospheric during inhalation.',
          },
        ],
        questions: [
          {
            id: 'q_b3_3',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question: 'During inhalation, the diaphragm:',
            options: [
              'Relaxes and domes upward',
              'Contracts and flattens downward',
              'Contracts and domes upward',
              'Remains stationary',
            ],
            correctIndex: 1,
            explanation: 'Contraction flattens the diaphragm, expanding thoracic volume.',
            marks: 1,
          },
          {
            id: 'q_b3_3_2',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'During forced exhalation (such as blowing out candles), which muscles contract?',
            options: [
              'External intercostal muscles and diaphragm',
              'Internal intercostal muscles (pulling ribs downward and inward)',
              'Ciliated epithelial cells',
              'Radial muscles of the iris',
            ],
            correctIndex: 1,
            explanation:
              'Internal intercostals contract during forced expiration to actively pull the ribcage down and inward.',
            marks: 2,
          },
          {
            id: 'q_b3_3_3',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'Which pair of substances leaves the blood and diffuses into alveoli during gas exchange?',
            options: [
              'Oxygen and nitrogen',
              'Carbon dioxide and water vapour',
              'Glucose and oxygen',
              'Urea and haemoglobin',
            ],
            correctIndex: 1,
            explanation:
              'CO₂ diffuses from capillary blood into alveoli, while moisture evaporates from the alveolar lining.',
            marks: 1,
          },
          {
            id: 'q_b3_3_4',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'How does emphysema (destruction of alveolar walls) reduce oxygen uptake into the blood?',
            options: [
              'It thickens cartilage rings in the trachea',
              'It drastically decreases total alveolar surface area for gas diffusion',
              'It turns haemoglobin into fibrin',
              'It increases the percentage of inspired nitrogen',
            ],
            correctIndex: 1,
            explanation:
              'Fusing alveoli into larger sacs reduces the surface-area-to-volume ratio available for rapid diffusion.',
            marks: 2,
          },
          {
            id: 'q_b3_3_5',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Extended',
            question:
              'What stimulus directly triggers the brain to increase breathing rate and depth during exercise?',
            options: [
              'Increased carbon dioxide concentration lowering blood pH',
              'Increased blood glucose from digestion',
              'Decreased nitrogen percentage in alveoli',
              'Higher urea levels in the bladder',
            ],
            correctIndex: 0,
            explanation:
              'Chemoreceptors detect rising blood CO₂ (lowered pH), driving faster deeper ventilation.',
            marks: 2,
          },
          {
            id: 'q_b3_3_6',
            topicId: 'bio_3_3',
            unitId: 'bio_u3',
            difficulty: 'Core',
            question:
              'On a spirometer breathing trace, one complete breath runs from t = 1 s to t = 6 s. What is the breathing rate in breaths per minute? (CIE MS 3 Q4)',
            options: ['5 breaths/min', '10 breaths/min', '12 breaths/min', '15 breaths/min'],
            correctIndex: 2,
            explanation: '6 s − 1 s = 5 s per breath; 60 ÷ 5 = 12 breaths per minute.',
            marks: 2,
          },
        ],
      },
    ],
  },
];
