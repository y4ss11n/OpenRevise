import type { RevisionBlock } from '../../../types/study';

export const BIOLOGY_ENRICHMENT: Record<string, RevisionBlock[]> = {
  bio_1_1: [
    {
      heading: 'Worked Practical & Magnification Walkthrough (Paper 4 / Paper 6)',
      summary: 'Follow the exact convert-first method so you never drop a power of 10 on microscopy or drawing questions.',
      formula: {
        label: 'Magnification Triangle',
        expression: 'M = I ÷ A   (1 mm = 1000 µm   ·   1 cm = 10 mm = 10,000 µm)',
        example: 'Drawing measures 64 mm, actual cell is 80 µm → 64 mm = 64,000 µm → M = 64,000 ÷ 80 = ×800.',
      },
      points: [
        'Always convert BOTH measurements into micrometres (µm) before dividing. Never divide mm by µm directly.',
        'Biological drawing rules (Paper 6): use a sharp HB pencil, draw continuous single lines (NO sketching or shading), make the drawing larger than half the space, label with ruled uncrossed straight lines, and avoid arrowheads.',
        'If asked to calculate magnification from a scale bar: measure the scale bar in mm with a ruler, convert to µm, then divide by the printed label value.',
      ],
    },
    {
      heading: 'Organelle-to-Function & Common Exam Traps',
      summary: 'Link cell structure directly to metabolic job — examiners require exact phrasing rather than vague descriptions.',
      points: [
        'Mitochondria: site of AEROBIC respiration (do NOT write “makes energy” — write “releases energy from glucose”). Cells needing ATP (muscle, sperm, root hair, companion cells) have many mitochondria.',
        'Ribosomes: site of protein synthesis (found free in cytoplasm and on rough ER in both prokaryotes and eukaryotes).',
        'Chloroplasts: contain chlorophyll to absorb light energy for photosynthesis. Note: root hair cells and onion bulb epidermis cells have NO chloroplasts because they are underground.',
        'Bacterial cells lack a nucleus, mitochondria, and chloroplasts — they have a single circular strand of DNA free in the cytoplasm plus small rings called plasmids.',
      ],
      examinerTip: 'Never confuse cell wall with cell membrane: the cell wall (cellulose in plants, peptidoglycan in bacteria) is fully permeable and provides structural support; the cell membrane is partially permeable and controls what enters/leaves.',
    },
  ],
  bio_1_2: [
    {
      heading: 'Dichotomous Key Construction & Using Rules (Paper 4 / Paper 6)',
      summary: 'Keys must split organisms using clear, observable, contrasting features — never subjective words like “big” or “pretty”.',
      points: [
        'Good key choices: “Has wings / Does not have wings”, “More than 4 pairs of legs / 4 or fewer pairs of legs”, “Veins are parallel / Veins form a branching network”.',
        'If writing a key for N organisms, you will always need exactly (N − 1) numbered couplets (questions).',
        'Binomial naming rule: Genus (Capital first letter) + species (lowercase), written in italics when typed or underlined when handwritten (e.g. Homo sapiens).',
      ],
    },
    {
      heading: 'Why Viruses Are Excluded from All Five Kingdoms',
      summary: 'Examiners frequently ask why viruses are classed as non-living particles rather than cells.',
      points: [
        'Structure: genetic material (DNA or RNA) surrounded by a protein coat (capsid) — NO cytoplasm, NO cell membrane, NO nucleus, NO ribosomes, NO mitochondria.',
        'Cannot carry out MRS GREN independently: they can only reproduce INSIDE a living host cell by hijacking its ribosomes and enzymes.',
        'Antibiotics target bacterial cell walls or ribosomes — so antibiotics do NOT kill viruses!',
      ],
      examinerTip: 'When distinguishing arthropod classes in Paper 4, count jointed legs carefully: Insects = 3 pairs (6 legs), Arachnids = 4 pairs (8 legs), Crustaceans = 5+ pairs (usually 2 pairs antennae), Myriapods = many pairs across repeating segments.',
    },
  ],
  bio_1_3: [
    {
      heading: 'Osmosis Lab Investigation: Potato Strips in Sucrose (Paper 6)',
      summary: 'Predict mass and length changes precisely using water potential (Ψ) direction.',
      comparison: {
        headers: ['External Solution (Water Movement)', 'Animal Cell (RBC)', 'Plant Cell'],
        rows: [
          ['Distilled water (higher Ψ → INTO cell)', 'Swells & bursts (haemolysis)', 'Turgid (cell wall prevents bursting)'],
          ['Isotonic (equal Ψ → zero net move)', 'Normal biconcave shape', 'Flaccid boundary state'],
          ['Conc. sugar/salt (lower Ψ → OUT of cell)', 'Shrinks & crenates', 'Plasmolysed (membrane pulls away)'],
        ],
      },
      points: [
        'Percentage change formula: % change = [(final − initial) ÷ initial] × 100. Always include + or − sign and round consistently!',
        'Independent variable: concentration of sucrose/salt solution. Dependent variable: % change in mass/length. Controlled variables: surface area/dimensions of cylinders, immersion time, temperature, same potato species.',
        'The concentration where the line of best fit crosses 0% change equals the internal water potential of the potato cells (no net osmosis).',
      ],
    },
    {
      heading: 'Exam-Winning Wording for Transport Processes',
      summary: 'Never skip the exact defining keyword for each transport mode.',
      points: [
        'Diffusion: net movement down a concentration gradient from higher to lower concentration due to random kinetic motion (passive, no ATP).',
        'Osmosis: net movement of WATER molecules only across a PARTIALLY PERMEABLE membrane from higher water potential (dilute) to lower water potential (concentrated).',
        'Active transport: movement AGAINST a concentration gradient (low → high) using energy from RESPIRATION (ATP) and carrier proteins in the membrane.',
      ],
      examinerTip: 'Never write “water moves from higher water concentration to lower water concentration” at Extended tier — Cambridge strongly prefers “higher water potential to lower water potential”.',
    },
  ],
  bio_2_1: [
    {
      heading: 'Practical Guide: Investigating Effect of Temperature / pH on Amylase',
      summary: 'Use iodine on a spotting tile to measure how fast starch is digested to maltose.',
      points: [
        'Independent variable: temperature (water baths: 10°C, 20°C, 30°C, 40°C, 50°C, 60°C) or pH buffers (pH 3, 5, 7, 9, 11).',
        'Dependent variable: time taken until iodine stays ORANGE-BROWN (meaning all starch has been broken down). Rate = 1 ÷ time.',
        'Critical control step: equilibrate the starch tube AND enzyme tube separately in the water bath for 5 minutes BEFORE mixing so reaction starts strictly at target temperature!',
        'DCPIP test for Vitamin C: blue DCPIP turns colourless when vitamin C is added. Fewer drops needed = higher concentration of vitamin C.',
      ],
    },
    {
      heading: 'Biological Molecules & Enzyme Structural Summary',
      summary: 'Know every monomer, polymer, element, and enzyme pairing.',
      comparison: {
        headers: ['Polymer (Elements)', 'Subunit / Monomer', 'Digestive Enzyme'],
        rows: [
          ['Starch / Glycogen (C, H, O)', 'Glucose', 'Amylase / Maltase'],
          ['Proteins (C, H, O, N, some S)', 'Amino acids', 'Protease (pepsin / trypsin)'],
          ['Lipids / fats & oils (C, H, O)', '1 Glycerol + 3 Fatty acids', 'Lipase'],
        ],
      },
      examinerTip: 'Starch is the energy store in plants; glycogen is the energy store in animal liver and muscles. Cellulose (cell walls) is a structural carbohydrate made of glucose chains.',
    },
  ],
  bio_2_2: [
    {
      heading: 'Testing a Leaf for Starch & Investigating Limiting Factors (Paper 6)',
      summary: 'Know why every single step in the leaf starch test is carried out.',
      points: [
        'Step 1 (Boil in water, 1 min): kills leaf cells and breaks down cell membranes so ethanol/iodine can penetrate.',
        'Step 2 (Hot ethanol in water bath, NO naked flame!): dissolves out green chlorophyll so the blue-black iodine colour is visible. Safety: ethanol is highly flammable — turn off Bunsen burner!',
        'Step 3 (Rinse in warm water): softens the brittle leaf and removes ethanol.',
        'Step 4 (Add iodine solution): yellow-brown turns BLUE-BLACK if starch is present (showing photosynthesis occurred).',
        'Aquatic pondweed (Elodea) rate setup: count O₂ bubbles per minute (or measure gas volume in a gas syringe for higher accuracy). Use a glass heat shield or LED lamp to prevent temperature changing alongside light intensity. Add NaHCO₃ to supply excess CO₂.',
      ],
    },
    {
      heading: 'How Plants Use Glucose Made in Photosynthesis',
      summary: 'Examiners regularly award 3–4 marks for naming uses of glucose beyond “respiration”.',
      points: [
        '1. Respiration to release ATP energy for active transport and growth.',
        '2. Converted into insoluble STARCH for storage (does not affect cell water potential!).',
        '3. Combined with nitrate ions (NO₃⁻) from soil to make amino acids → proteins.',
        '4. Converted into CELLULOSE for strong cell walls, SUCROSE for phloem transport, and LIPIDS/OILS for energy stores in seeds.',
      ],
      examinerTip: 'For variegated leaf experiments, always draw the initial green vs white pattern first so you can prove starch forms ONLY in the green regions containing chlorophyll.',
    },
  ],
  bio_2_3: [
    {
      heading: 'Complete Alimentary Canal Map (Mouth to Anus)',
      summary: 'Track BOTH mechanical and chemical digestion, plus exact pH and enzyme locations.',
      comparison: {
        headers: ['Organ (Optimum pH)', 'Enzymes / Secretions', 'Key Job'],
        rows: [
          ['Mouth (~pH 7)', 'Salivary amylase', 'Starch → maltose; chewing'],
          ['Stomach (~pH 2 acidic)', 'Pepsin + HCl', 'Proteins → polypeptides; kills bacteria'],
          ['Duodenum (~pH 8 alkaline)', 'Amylase, trypsin, lipase + bile', 'Neutralises acid; emulsifies fats; digests'],
          ['Ileum (~pH 8)', 'Maltase, peptidases, villi', 'Absorbs glucose, amino acids, fatty acids'],
          ['Colon (~pH 7)', 'None', 'Reabsorbs water from undigested food'],
        ],
      },
      points: [
        'Assimilation vs Absorption vs Egestion: absorption = small molecules crossing villi wall into blood/lacteal; assimilation = cells using absorbed nutrients (e.g. amino acids built into muscle); egestion = removing undigested faeces via anus (NOT excretion!).',
        'Bile (made in liver, stored in gall bladder): (1) alkaline to neutralise stomach acid so pancreatic enzymes work; (2) EMULSIFIES large fat globules into tiny droplets → larger surface area for lipase. Bile is NOT an enzyme!',
      ],
    },
    {
      heading: 'Balanced Diet Deficiencies (Quick Recall)',
      summary: 'Link nutrient shortages directly to clinical symptoms.',
      points: [
        'Vitamin C deficiency → Scurvy (bleeding gums, slow healing). Vitamin D / Calcium deficiency → Rickets (soft, bowed bones).',
        'Iron deficiency → Anaemia (less haemoglobin, fatigue, poor O₂ transport). Fibre deficiency → Constipation.',
      ],
      examinerTip: 'In villus adaptation questions, always include microvilli (huge surface area), 1-cell-thick epithelium (short diffusion distance), dense capillary network (absorbs glucose & amino acids, keeps gradient steep), and lacteal (absorbs fatty acids & glycerol).',
    },
  ],
  bio_3_1: [
    {
      heading: 'Transpiration Stream & Potometer Setup (Paper 6)',
      summary: 'Explain cohesion–tension water movement clearly and control every variable in a potometer trial.',
      points: [
        'Cohesion–tension pull: water evaporates from spongy mesophyll surfaces into air spaces and diffuses out via stomata → creates lower water potential/tension → pulls water UP the xylem in a continuous column because water molecules cohere (stick together).',
        'Potometer precautions: cut shoot UNDERWATER at a slant (prevents air bubbles blocking xylem), seal joints with petroleum jelly/Vaseline, dry leaves before starting, reset air bubble with reservoir tap between repeats.',
        'Note: a potometer actually measures water UPTAKE, not transpiration directly — a tiny fraction (~1–2%) of absorbed water is used for photosynthesis and cell turgor.',
      ],
    },
    {
      heading: 'Environmental Factors Affecting Transpiration Rate',
      summary: 'Link every environmental change back to diffusion gradient or kinetic energy.',
      points: [
        'Higher temperature → higher kinetic energy → faster evaporation & diffusion → FASTER rate.',
        'Higher wind speed → blows away humid air layer around leaf → maintains STEEP water-vapour concentration gradient → FASTER rate.',
        'Higher humidity → air outside already holds lots of water vapour → shallower diffusion gradient → SLOWER rate.',
        'Higher light intensity → stomata open wider for CO₂ uptake → more water escapes → FASTER rate.',
      ],
      examinerTip: 'Remember translocation in phloem moves sucrose AND amino acids BOTH up and down the plant from SOURCE (where produced/released, e.g. leaf in summer or root in winter) to SINK (where used or stored).',
    },
  ],
  bio_3_2: [
    {
      heading: 'Blood Components & Double Circulation Advantages',
      summary: 'Know all four parts of blood and why humans need a double circulatory system instead of a single loop.',
      comparison: {
        headers: ['Component', 'Structural Feature', 'Main Function'],
        rows: [
          ['Red blood cells', 'Biconcave disc, NO nucleus, haemoglobin', 'Transport O₂ as oxyhaemoglobin'],
          ['Phagocytes (WBC)', 'Lobed nucleus, flexible shape', 'Engulf & digest pathogens (phagocytosis)'],
          ['Lymphocytes (WBC)', 'Large round nucleus', 'Produce specific antibodies against antigens'],
          ['Platelets', 'Cell fragments', 'Convert fibrinogen → insoluble fibrin mesh to clot'],
          ['Plasma', 'Straw-coloured liquid', 'Carries CO₂, urea, glucose, hormones, heat'],
        ],
      },
      points: [
        'Why double circulation is superior: right side sends low-pressure blood to delicate lung capillaries (prevents bursting); left side re-pressurises oxygenated blood so it reaches active body muscles rapidly at high pressure.',
        'Coronary Heart Disease (CHD): blockage of coronary arteries (by fatty plaque/atheroma) starves heart muscle of O₂ and glucose → prevents aerobic respiration → muscle dies (heart attack). Risk factors: smoking, high saturated fat, sedentary lifestyle, stress, genetics.',
      ],
    },
    {
      heading: 'Active vs Passive Immunity (4-Mark Comparison)',
      summary: 'Always state whether MEMORY CELLS are produced!',
      points: [
        'Active immunity (infection or vaccination): body makes its own antibodies AND MEMORY CELLS → long-lasting rapid secondary response.',
        'Passive immunity (breast milk / antibody injection): ready-made antibodies received → immediate protection, NO memory cells → short-term only.',
      ],
    },
  ],
  bio_3_3: [
    {
      heading: 'Alveoli Adaptations & Smoking Effects on Gas Exchange',
      summary: 'Link structural features of the lungs directly to Fick’s diffusion law principles.',
      points: [
        'Alveoli give efficient gas exchange via: (1) millions of alveoli = huge surface area, (2) 1-cell-thick alveolar wall + 1-cell-thick capillary wall = very short diffusion distance, (3) good blood supply & ventilation = steep concentration gradient, (4) moist lining dissolves O₂.',
        'Goblet cells secrete mucus to trap dust/bacteria; ciliated epithelial cells sweep mucus upward toward the throat.',
        'Smoking damage: tar paralyses cilia (chronic bronchitis & infections), breaks down alveolar walls (emphysema — less surface area!), and causes lung cancer; CO binds irreversibly to haemoglobin; nicotine raises heart rate and blood pressure.',
      ],
    },
    {
      heading: 'Quick Ventilation Order Check',
      summary: 'Never write “the lungs pull air in” — muscles change thorax volume first, changing pressure!',
      points: [
        'Inhalation: external intercostals contract (ribs up & out) + diaphragm contracts (flattens) → thorax volume INCREASES → air pressure DECREASES below atmospheric → air rushes IN.',
        'Exhalation (normal): muscles relax → volume decreases → pressure rises above atmospheric → air forced OUT.',
      ],
    },
  ],
  bio_4_1_resp: [
    {
      heading: 'Comparing Aerobic, Muscle Anaerobic & Yeast Anaerobic Respiration',
      summary: 'Memorise all three balanced/word equations accurately.',
      comparison: {
        headers: ['Pathway', 'Equation', 'ATP Yield & By-Product'],
        rows: [
          ['Aerobic', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', 'HIGH energy (38 ATP)'],
          ['Anaerobic (muscle)', 'glucose → lactic acid', 'LOW energy (no O₂, no CO₂)'],
          ['Anaerobic (yeast)', 'glucose → ethanol + CO₂', 'LOW energy (brewing & baking!)'],
        ],
      },
      points: [
        'Why heart & breathing rates stay elevated AFTER sprinting: oxygen debt must be repaid by delivering extra O₂ to the liver so toxic lactic acid is oxidised back into CO₂ + H₂O (aerobic respiration) or glucose.',
        'Limewater (Ca(OH)₂) turns cloudy/milky with CO₂; hydrogencarbonate indicator turns YELLOW with high CO₂, RED at atmospheric level, and PURPLE when CO₂ is removed by photosynthesis.',
      ],
    },
    {
      heading: 'Germinating Seeds Calorimetry / Respirometer Tip',
      summary: 'Always include a boiled (dead) seed control flask with disinfectant.',
      points: [
        'Disinfectant kills surface bacteria/fungi so any temperature rise or CO₂ produced comes strictly from living seed respiration, not microbes.',
      ],
    },
  ],
  bio_4_2: [
    {
      heading: 'Kidney Nephron Anatomy & Selective Reabsorption Walkthrough',
      summary: 'Trace a molecule of glucose, urea, water, and protein from the glomerulus to the ureter.',
      points: [
        'Ultrafiltration (Bowman’s capsule): high hydrostatic pressure in glomerulus forces small molecules (water, glucose, urea, ions) into filtrate. Large plasma PROTEINS and red blood cells stay inside blood!',
        'Selective reabsorption (proximal convoluted tubule): ALL 100% of glucose is actively reabsorbed back into blood (if glucose appears in urine → sign of diabetes mellitus!).',
        'Collecting duct & osmoregulation: excess water/ions adjusted based on ADH; remaining filtrate (water + excess salts + urea) exits as urine.',
        'Why urea forms: liver deaminates excess amino acids → strips off amino group (−NH₂) → toxic ammonia → converted to less toxic urea → excreted by kidneys.',
      ],
    },
    {
      heading: 'Excretion vs Egestion Distinction',
      summary: 'One of the most frequently tested 1-mark traps in Paper 4.',
      points: [
        'Excretion = removal of METABOLIC waste made inside cells (CO₂ from lungs, urea & excess water/salts from kidneys).',
        'Egestion = removal of undigested dietary fibre/food that NEVER entered body cells (faeces via anus).',
      ],
    },
  ],
  bio_4_3: [
    {
      heading: 'Homeostasis & Negative Feedback: Blood Glucose and Temperature',
      summary: 'Negative feedback detects a deviation from set point and triggers effectors that bring the value back to normal.',
      comparison: {
        headers: ['Stimulus', 'Hormone / Response', 'Effect Returning to Normal'],
        rows: [
          ['Blood glucose TOO HIGH', 'Pancreas releases INSULIN', 'Liver converts glucose → insoluble glycogen'],
          ['Blood glucose TOO LOW', 'Pancreas releases GLUCAGON', 'Liver breaks down glycogen → glucose'],
          ['Body temp TOO HIGH', 'Vasodilation + sweating', 'More blood near skin surface + evaporation cools'],
          ['Body temp TOO LOW', 'Vasoconstriction + shivering', 'Less blood to skin + muscle respiration warms'],
        ],
      },
      points: [
        'Type 1 diabetes: pancreas fails to produce enough insulin → managed by insulin injections, monitoring blood glucose, and balanced carbohydrate intake.',
        'Important wording trap on skin: arterioles near the skin surface constrict/dilate — capillaries themselves do NOT move toward or away from the skin surface!',
      ],
    },
    {
      heading: 'Synapse Signal Step-by-Step (4 Marks)',
      summary: 'Never write “the electrical impulse jumps across the synapse”.',
      points: [
        '1) Impulse arrives at presynaptic knob → triggers vesicles to release neurotransmitter into synaptic cleft.',
        '2) Neurotransmitter DIFFUSES across cleft.',
        '3) Binds to specific receptors on postsynaptic membrane → triggers a new electrical impulse.',
        '4) Ensures impulses travel in ONE direction only.',
      ],
    },
  ],
  bio_5_1: [
    {
      heading: 'Insect-Pollinated vs Wind-Pollinated Flowers',
      summary: 'Contrast structural adaptations across petals, anthers, stigma, pollen, and nectar.',
      comparison: {
        headers: ['Feature', 'Insect-Pollinated', 'Wind-Pollinated'],
        rows: [
          ['Petals', 'Large, brightly coloured, scented', 'Small, dull/green, no scent'],
          ['Nectar', 'Present (attracts insects)', 'Absent'],
          ['Pollen grains', 'Heavy, sticky/spiky', 'Light, smooth, huge quantities'],
          ['Anthers & Stigma', 'Inside flower; sticky stigma', 'Hanging outside; feathery stigma'],
        ],
      },
      points: [
        'Three conditions needed for germination (WOW): Water (activates enzymes), Oxygen (aerobic respiration for ATP), Warmth (optimum enzyme temperature). Light is NOT required until green leaves emerge!',
        'Menstrual cycle hormone chain: FSH matures follicle → Oestrogen thickens uterus lining & triggers LH surge → LH triggers ovulation (day 14) → Progesterone maintains lining (drops if no fertilisation → menstruation).',
      ],
    },
    {
      heading: 'Placenta Functions (Extended)',
      summary: 'Maternal blood and fetal blood never mix directly (prevents high-pressure bursts and immune attack).',
      points: [
        'Passes TO fetus: O₂, glucose, amino acids, water, antibodies. Removes FROM fetus: CO₂ and urea.',
      ],
    },
  ],
  bio_5_2: [
    {
      heading: 'Mitosis vs Meiosis Quick Mastery Table',
      summary: 'Check chromosome count, number of daughter cells, and genetic identity every single time.',
      comparison: {
        headers: ['Feature', 'Mitosis', 'Meiosis'],
        rows: [
          ['Number of divisions', '1', '2'],
          ['Daughter cells made', '2', '4'],
          ['Chromosome number', 'Diploid (2n → 2n, e.g. 46 → 46)', 'Haploid (2n → n, e.g. 46 → 23)'],
          ['Genetically identical?', 'YES (clones)', 'NO (variation for evolution)'],
          ['Role in body', 'Growth, repair, asexual repro.', 'Gamete production (sperm/egg/pollen)'],
        ],
      },
      points: [
        'Stem cells: unspecialised cells capable of dividing by mitosis and differentiating into specialised cell types (used in medicine & growth).',
        'A gene is a length of DNA that codes for a specific protein. An allele is an alternative version of a gene.',
      ],
    },
  ],
  bio_4_1: [
    {
      heading: 'Step-by-Step Genetic Cross & Blood Group Codominance',
      summary: 'Always include ALL five labelled rows in a genetic diagram for guaranteed full marks.',
      points: [
        'Required 5 rows: (1) Parent phenotypes, (2) Parent genotypes, (3) Gametes (circled!), (4) Punnett square offspring genotypes, (5) Offspring phenotype ratio / %.',
        'ABO blood group codominance: Iᴬ and Iᴮ are codominant (IᴬIᴮ = AB blood group); Iᴼ is recessive (IᴬIᴬ or IᴬIᴼ = A; IᴮIᴮ or IᴮIᴼ = B; IᴼIᴼ = O).',
        'Test cross: breed an organism showing the dominant phenotype with a homozygous recessive individual (bb) — if ANY recessive offspring appear, the parent must be heterozygous (Bb)!',
      ],
    },
    {
      heading: 'Sex-Linked Cross Trap',
      summary: 'Remember males only have ONE X chromosome (XʰY) so they cannot be carriers.',
      points: [
        'A father passes his Y chromosome to all sons and his X chromosome to all daughters — so sex-linked traits pass from carrier mothers to ~50% of their sons.',
      ],
    },
  ],
  bio_6_1: [
    {
      heading: 'Darwin’s Natural Selection 6-Step Mark-Scheme Template',
      summary: 'Write these six exact steps in order to bank full 5–6 marks on EVERY evolution question (antibiotic resistance, peppered moths, Darwin’s finches).',
      points: [
        '1) VARIATION exists within the population (due to random MUTATION).',
        '2) Selection pressure / COMPETITION exists (e.g. antibiotic, predator, drought).',
        '3) Individuals with the advantageous allele are BETTER ADAPTED and more likely to SURVIVE.',
        '4) They REPRODUCE successfully.',
        '5) They PASS ON the advantageous allele to their offspring.',
        '6) Over many generations, the frequency of that allele INCREASES in the population.',
      ],
      examinerTip: 'Never write “bacteria mutate to become resistant” or “animals adapt because they need to” — mutation is RANDOM and happens BEFORE the selection pressure!',
    },
  ],
  bio_6_2: [
    {
      heading: 'Why Energy Is Lost Along Food Chains (~90% per Level)',
      summary: 'Food chains rarely exceed 4–5 trophic levels because insufficient energy remains to sustain top predators.',
      points: [
        'Main energy losses: (1) heat energy released during respiration, (2) movement/active transport, (3) undigested waste (faeces) & excretion (urine), (4) uneaten parts (bones, roots, fur).',
        'Pyramids of biomass are almost always pyramid-shaped (unlike pyramids of numbers, which can be inverted for one giant oak tree feeding thousands of caterpillars!).',
        'Nitrogen cycle bacteria roles: Nitrogen-fixing (N₂ → NH₄⁺/nitrates in legume root nodules), Nitrifying (NH₄⁺ → NO₂⁻ → NO₃⁻), Decomposers (proteins → NH₄⁺), Denitrifying (NO₃⁻ → N₂ gas in waterlogged anaerobic soils!).',
      ],
    },
    {
      heading: 'Carbon Cycle Balance',
      summary: 'Link atmospheric CO₂ levels cleanly to photosynthesis vs respiration/combustion.',
      points: [
        'ONLY photosynthesis removes CO₂ from the air. Respiration, decomposition, and fossil-fuel combustion ALL return CO₂ to the air.',
      ],
    },
  ],
  bio_6_3: [
    {
      heading: 'Eutrophication 6-Step Sequence (Frequent 5-Mark Question)',
      summary: 'Learn the exact chain from fertiliser runoff to dead fish.',
      points: [
        '1) Excess nitrate/phosphate fertilisers leach into rivers/lakes.',
        '2) Rapid algal bloom covers the water surface.',
        '3) Sunlight is blocked → submerged aquatic plants cannot photosynthesise and die.',
        '4) Aerobic decomposers (bacteria) multiply rapidly, feeding on dead plants and algae.',
        '5) Bacteria consume huge amounts of dissolved O₂ via aerobic respiration.',
        '6) Dissolved O₂ drops sharply → fish and invertebrates suffocate and die.',
      ],
    },
    {
      heading: 'Genetic Engineering Insulin Example (Step-by-Step)',
      summary: 'Use exact enzyme names for full Extended marks.',
      points: [
        '1) Cut human insulin gene out of DNA using RESTRICTION enzymes (creating sticky ends).',
        '2) Cut open a bacterial PLASMID using the SAME restriction enzyme.',
        '3) Insert gene into plasmid and join using DNA LIGASE to form a recombinant plasmid.',
        '4) Put recombinant plasmid into bacteria → grow in a fermenter (sterile conditions, optimum pH, temp, O₂, nutrients) to harvest pure human insulin.',
      ],
      examinerTip: 'In sustainability answers, always define sustainable resource cleanly: “one that is produced as rapidly as it is removed from the environment so that it does not run out.”',
    },
  ],
};
