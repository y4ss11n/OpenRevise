import type { RevisionBlock } from '../../../types/study';

export const CHEMISTRY_ENRICHMENT: Record<string, RevisionBlock[]> = {
  chem_1_1: [
    {
      heading: 'Heating & Cooling Curves: Explaining the Flat Plateaus',
      summary: 'Examiners love asking why temperature stops rising during melting or boiling even while the Bunsen burner stays lit.',
      points: [
        'Sloped sections (solid, liquid, gas): supplied thermal energy increases the AVERAGE KINETIC ENERGY of particles → particles move faster → thermometer reading rises.',
        'Horizontal plateaus (melting / boiling): supplied thermal energy is used to OVERCOME intermolecular forces of attraction (increasing potential energy) rather than kinetic energy → temperature stays CONSTANT.',
        'Testing purity with curves: a PURE substance melts and boils sharply at a single exact temperature (completely flat plateau). Impurities LOWER the melting point and RAISE the boiling point over a RANGE.',
      ],
      examinerTip: 'Never write “heat breaks covalent bonds” when boiling water — boiling only overcomes weak intermolecular forces between H₂O molecules!',
    },
  ],
  chem_1_1b: [
    {
      heading: 'Diffusion Speed & Molecular Mass Walkthrough',
      summary: 'At identical temperature, all gas molecules have the same average kinetic energy — so smaller Mᵣ molecules travel MUCH faster.',
      points: [
        'Classic HCl + NH₃ glass-tube experiment: NH₃ (Mᵣ = 14 + 3 = 17) diffuses faster than HCl (Mᵣ = 1 + 35.5 = 36.5). Therefore, the white smoke ring of solid NH₄Cl forms much CLOSER to the HCl cotton wool end!',
        'Effect of temperature: raising temperature increases kinetic energy → particles collide and spread faster in BOTH gases and liquids (e.g. potassium manganate(VII) purple crystal in hot vs cold water).',
        'Why diffusion is slow in liquids compared to gases: liquid particles are closely packed with far shorter mean free paths between frequent collisions.',
      ],
      examinerTip: 'Always quote the calculated Mᵣ values explicitly when answering “why does the ring form closer to X?” — marks are awarded for comparing both masses.',
    },
  ],
  chem_2_0: [
    {
      heading: 'Subatomic Particles & Isotope Aᵣ Calculations',
      summary: 'Protons define the element; neutrons decide the isotope; outer-shell electrons dictate chemical reactions.',
      comparison: {
        headers: ['Particle', 'Relative Mass', 'Relative Charge & Location'],
        rows: [
          ['Proton', '1', '+1 · inside nucleus'],
          ['Neutron', '1', '0 (neutral) · inside nucleus'],
          ['Electron', '1 / 1836 (~0)', '−1 · shells orbiting nucleus'],
        ],
      },
      points: [
        'Isotopes have the SAME number of protons (identical chemical properties because same electron configuration!) but DIFFERENT numbers of neutrons (different mass & density).',
        'Worked Aᵣ example: naturally occurring chlorine is 75% ³⁵Cl and 25% ³⁷Cl → Aᵣ = [(75 × 35) + (25 × 37)] ÷ 100 = (2625 + 925) ÷ 100 = 35.5.',
      ],
      examinerTip: 'Never say “same chemical properties because same mass” — always link identical chemical properties strictly to having the SAME number of outer-shell electrons.',
    },
  ],
  chem_1_2: [
    {
      heading: 'Linking Bonding Structure Directly to Exam Properties (4-Mark Rule)',
      summary: 'Never describe diamond, graphite, NaCl, or metals generically — always name the exact particles and forces involved.',
      points: [
        'Ionic solids do NOT conduct electricity because ions are fixed in a rigid lattice. When molten or aqueous, ions become FREE TO MOVE and carry charge.',
        'Simple covalent molecules (e.g. CO₂, CH₄, H₂O) have low melting points because only WEAK intermolecular forces need overcoming — the strong covalent bonds INSIDE molecules stay intact!',
        'Graphite conducts electricity because each carbon atom bonds to 3 others, leaving 1 DELOCALISED electron per carbon free to move along layers. Layers also slide easily (lubricant!).',
        'Metals are malleable because regular layers of positive metal ions can SLIDE over each other while remaining glued by the sea of delocalised electrons.',
      ],
      examinerTip: 'Write “electrostatic attraction between oppositely charged ions” for ionic bonding and “shared pair of electrons” for covalent bonding — exact mark-scheme definitions.',
    },
  ],
  chem_1_3: [
    {
      heading: 'Worked 4-Step Empirical Formula & Limiting Reactant Guide',
      summary: 'Keep a clean vertical layout so examiners can trace every mole ratio and award full method marks.',
      formula: {
        label: 'Core Stoichiometry Triangles',
        expression: 'n = m ÷ Mᵣ   ·   n = c × V(dm³)   ·   n(gas at r.t.p.) = V(dm³) ÷ 24',
        example: '1 dm³ = 1000 cm³. So 25.0 cm³ of 0.200 mol/dm³ NaOH contains n = 0.200 × 0.025 = 0.0050 mol.',
      },
      points: [
        'Empirical formula steps: (1) Write mass or %, (2) Divide by Aᵣ (NOT Mᵣ of diatomic gas!), (3) Divide all by the smallest mole number, (4) Multiply up if ratio contains .5 (×2) or .33/.67 (×3).',
        'Limiting reactant rule: calculate moles of BOTH reactants, divide each by its equation coefficient — the SMALLER ratio is limiting and controls maximum product yield!',
        'Percentage yield = (actual mass ÷ theoretical mass) × 100. Percentage purity = (pure mass ÷ impure sample mass) × 100.',
      ],
    },
  ],
  chem_2_1: [
    {
      heading: 'Selective Discharge Rules in Aqueous Electrolysis',
      summary: 'In aqueous solutions, water supplies H⁺ and OH⁻ ions that COMPETE with the salt ions at each electrode.',
      points: [
        'At the CATHODE (−): the LESS reactive cation wins. If metal is above hydrogen in reactivity (K, Na, Ca, Mg, Al), H₂ gas bubbles off instead (2H⁺ + 2e⁻ → H₂). If below H (Cu, Ag), the metal deposits.',
        'At the ANODE (+): concentrated halides (Cl⁻, Br⁻, I⁻) discharge FIRST to form halogen gas (e.g. 2Cl⁻ → Cl₂ + 2e⁻). In dilute solutions or sulfates/nitrates, OH⁻ discharges to form O₂ + H₂O (4OH⁻ → O₂ + 2H₂O + 4e⁻).',
        'Copper refining / plating with active copper electrodes: copper anode DISSOLVES (loses mass), pure copper deposits on cathode (gains mass), and the blue Cu²⁺ colour of the electrolyte stays constant!',
      ],
      examinerTip: 'Never forget state/charge balance in half-equations: total electrical charge on the LHS must equal total charge on the RHS every single time.',
    },
  ],
  chem_2_2: [
    {
      heading: 'Worked Bond Energy ΔH Calculation',
      summary: 'Bond breaking absorbs energy (ENDOTHERMIC, +); bond making releases energy (EXOTHERMIC, −).',
      formula: {
        label: 'Enthalpy Change Formula',
        expression: 'ΔH = Σ(Bonds Broken in Reactants) − Σ(Bonds Formed in Products)',
        example: 'CH₄ + 2O₂ → CO₂ + 2H₂O: (4×C–H + 2×O=O) − (2×C=O + 4×O–H). Negative ΔH = exothermic!',
      },
      points: [
        'Sketch every molecule’s displayed formula first so you don’t miss double/triple bonds (O=O, N≡N, C=O) or coefficient multipliers (2 × H₂O = FOUR O–H bonds!).',
        'Activation energy (Eₐ) is the minimum energy colliding particles must possess for a reaction to occur — drawn as the arrow from REACTANTS up to the peak of the curve.',
      ],
    },
  ],
  chem_3_1: [
    {
      heading: 'Collision Theory Mark-Scheme Template & Gas-Volume Lab (Paper 6)',
      summary: 'Include ALL four key phrases when explaining why a change speeds up a chemical reaction.',
      points: [
        'Concentration / pressure rise: MORE particles per unit volume → MORE FREQUENT collisions per second → faster rate (same total product volume if limiting reactant unchanged!).',
        'Surface area rise (powder vs lumps): MORE exposed particles on surface → more frequent collisions per second → steeper initial curve, SAME final plateau.',
        'Temperature rise (double effect!): (1) particles move faster → more frequent collisions; (2) higher proportion of particles have energy ≥ Eₐ → far more SUCCESSFUL collisions per second.',
        'Measuring rate cleanly: collect gas in a gas syringe (better than upside-down measuring cylinder for soluble gases like CO₂) or place conical flask on a balance for mass loss.',
      ],
      examinerTip: 'If asked why rate slows down as time progresses, state: “reactant concentration falls as reactants are used up, so fewer frequent collisions occur per second.”',
    },
  ],
  chem_3_2: [
    {
      heading: 'Le Chatelier’s Principle & Industrial Compromise Conditions',
      summary: 'A dynamic equilibrium in a closed system shifts to OPPOSE any change imposed on temperature, pressure, or concentration.',
      comparison: {
        headers: ['Process', 'Equation & ΔH', 'Compromise Conditions'],
        rows: [
          ['Haber (Ammonia)', 'N₂ + 3H₂ ⇌ 2NH₃ (−ve)', '450°C, 200 atm, Fe catalyst'],
          ['Contact (H₂SO₄)', '2SO₂ + O₂ ⇌ 2SO₃ (−ve)', '450°C, 2 atm, V₂O₅ catalyst'],
        ],
      },
      points: [
        'Why Haber uses 450°C instead of 200°C: lower temperature gives higher equilibrium yield (exothermic forward), BUT reaction rate would be far too slow — 450°C balances yield and acceptable rate.',
        'Why 200 atm instead of 1000 atm: higher pressure pushes equilibrium toward 2 gas moles (higher yield), BUT extreme pressure pipes are dangerously expensive to build and maintain.',
        'Remember: a CATALYST speeds up forward AND reverse rates equally — it reaches equilibrium FASTER, but does NOT change the equilibrium yield/position!',
      ],
    },
  ],
  chem_3_3: [
    {
      heading: 'Oxidation Numbers & Classic Redox Colour Changes',
      summary: 'Track oxidation state changes cleanly: increase = OXIDISED, decrease = REDUCED.',
      points: [
        'Rules: uncombined elements = 0; simple ions = ion charge; O = −2 (usually); H = +1 (usually); neutral compound sums to 0.',
        'Oxidising agent test (acidified KMnO₄): purple solution turns COLOURLESS when a reducing agent is added.',
        'Reducing agent test (aqueous KI): colourless solution turns YELLOW-BROWN (I₂ formed) when an oxidising agent is added.',
        'Tip: the oxidising agent itself gets REDUCED; the reducing agent itself gets OXIDISED.',
      ],
    },
  ],
  chem_4_1_acids: [
    {
      heading: 'Selecting the Exact Salt Preparation Method (4-Mark Recipe)',
      summary: 'Choose one of three methods strictly based on solubility of both the target salt and its starting base.',
      comparison: {
        headers: ['Salt Type', 'Method Chosen', 'Key Practical Step'],
        rows: [
          ['Soluble (e.g. CuSO₄)', 'Excess insoluble solid + acid', 'Filter excess solid → crystallise filtrate'],
          ['Soluble Na/K/NH₄ salt', 'Titration (alkali + acid)', 'Repeat WITHOUT indicator → crystallise'],
          ['Insoluble (e.g. BaSO₄)', 'Precipitation (2 soluble aq)', 'Mix → filter → wash with distilled H₂O → dry'],
        ],
      },
      points: [
        'Crystallisation steps: heat gently until saturation/crystallisation point (check on glass rod) → turn off heat & leave to cool slowly → filter crystals → pat dry between filter papers (never bake hydrated salts dry!).',
      ],
    },
  ],
  chem_4_2: [
    {
      heading: 'Periodic Table Group Trends Explained Clearly',
      summary: 'Always explain reactivity trends using atomic radius, electron shielding, and nuclear attraction to the outer shell.',
      points: [
        'Group I (Alkali Metals — Li, Na, K): going DOWN, atoms get larger → outer electron is further from nucleus & more shielded → LOST more easily → MORE reactive, softer, lower melting point!',
        'Group VII (Halogens — F, Cl, Br, I): going DOWN, atoms get larger → harder to attract/GAIN an outer electron → LESS reactive, darker colour, higher boiling point (Cl₂ pale green gas, Br₂ red-brown liquid, I₂ grey-black solid).',
        'Halogen displacement rule: a more reactive halogen displaces a less reactive halide ion (e.g. Cl₂ + 2KBr → 2KCl + Br₂, colourless turns orange-brown!).',
        'Transition metals vs Group I: higher density, higher melting points, much harder, form coloured compounds, variable oxidation states, and act as catalysts (e.g. Fe, V₂O₅, Pt).',
      ],
    },
  ],
  chem_5_1: [
    {
      heading: 'Blast Furnace Equations & Preventing Rusting',
      summary: 'Memorise the four sequential reactions converting iron ore (haematite, Fe₂O₃) to molten iron.',
      points: [
        '1) C + O₂ → CO₂ (exothermic combustion heats furnace). 2) CO₂ + C → 2CO (forms reducing agent). 3) Fe₂O₃ + 3CO → 2Fe + 3CO₂ (reduces iron oxide). 4) CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃ (slag removes acidic sand impurity!).',
        'Rusting needs BOTH oxygen AND water. Barrier methods (paint, oil, grease, plastic, tin plating) block O₂/H₂O. Sacrificial protection / galvanising (zinc coating) protects iron EVEN when scratched because Zn is MORE reactive than Fe and oxidises first!',
        'Aluminium resists corrosion despite high reactivity because it forms an unreactive, impermeable thin Al₂O₃ oxide layer on its surface.',
      ],
    },
  ],
  chem_5_2: [
    {
      heading: 'Clean Air, Catalytic Converters & Chemical Water Tests',
      summary: 'Link specific pollutants directly to both their source and environmental consequence.',
      points: [
        'Chemical tests for WATER: anhydrous CuSO₄ turns white → BLUE; dry cobalt(II) chloride paper turns blue → PINK. Purity test: sharp boiling point of 100°C and freezing point of 0°C.',
        'Catalytic converter equation (removes CO and NOₓ): 2CO + 2NO → 2CO₂ + N₂.',
        'Flue-gas desulfurisation removes SO₂ (acid rain) using powdered CaCO₃ or CaO. Greenhouse gases (CO₂, CH₄) trap outgoing infrared radiation → global warming & climate change.',
      ],
    },
  ],
  chem_4_1: [
    {
      heading: 'Alkanes vs Alkenes & Cracking Equations',
      summary: 'Distinguish saturated vs unsaturated hydrocarbons clearly and balance cracking atoms every time.',
      points: [
        'Cracking converts long unreactive alkane chains (low demand) into shorter useful alkanes (petrol) + reactive ALKENES (plastics) + H₂. Conditions: high temp (~600–700°C) + Al₂O₃/SiO₂ catalyst (or steam).',
        'Check cracking equations by summing ALL C atoms and ALL H atoms on left and right: e.g. C₁₀H₂₂ → C₈H₁₈ + C₂H₄.',
        'Bromine water test: alkane stays ORANGE-BROWN; alkene (has C=C double bond) rapidly turns COLOURLESS (addition reaction!).',
      ],
    },
  ],
  chem_6_2: [
    {
      heading: 'Addition vs Condensation Polymerisation Quick Check',
      summary: 'Spotting the functional groups tells you immediately which polymerisation type happens.',
      points: [
        'Addition polymerisation: alkenes (C=C double bond) open up to join into ONE long chain with NO small molecule lost (e.g. ethene → poly(ethene)).',
        'Condensation polymerisation (nylon / PET polyester): monomers carry TWO functional groups each (e.g. dicarboxylic acid + diol/diamine) and eliminate H₂O for every link formed!',
        'Ester naming trap: the alcohol gives the FIRST “-yl” part, and the carboxylic acid gives the “-anoate” part (e.g. ethanol + propanoic acid → ethyl propanoate + water).',
      ],
    },
  ],
  chem_2_3: [
    {
      heading: 'Chromatography, Titration & Glassware Accuracy (Paper 6)',
      summary: 'Know when to pick a pipette/burette vs a measuring cylinder — precision earns easy Paper 6 marks.',
      points: [
        'Accurate fixed volume (25.0 cm³) → Volumetric PIPETTE + safety filler. Variable accurate volume (titration delivery) → BURETTE (read to nearest 0.05 cm³ at bottom of meniscus!).',
        'Chromatography rules: draw baseline in PENCIL (ink would dissolve & run!), keep solvent level BELOW baseline, locate colourless spots (e.g. amino acids) using a locating agent, calculate Rf = spot distance ÷ solvent-front distance (always between 0 and 1).',
        'Titration concordancy: repeat until two titres agree within 0.10–0.20 cm³ and average ONLY the concordant results (ignore the rough titre!).',
      ],
    },
  ],
  chem_6_3: [
    {
      heading: 'Qualitative Analysis Flame Tests & Gas Tests Revision Sheet',
      summary: 'Never skip the exact positive result colour or sound — partial descriptions lose the mark.',
      points: [
        'Flame colours: Li⁺ red · Na⁺ yellow · K⁺ lilac · Ca²⁺ orange-red · Cu²⁺ blue-green.',
        'Gas tests: H₂ (lit splint → squeaky pop) · O₂ (glowing splint → relights) · CO₂ (limewater → milky/cloudy) · Cl₂ (damp blue litmus → bleached white) · NH₃ (damp red litmus → BLUE) · SO₂ (acidified KMnO₄ → purple to colourless).',
        'Distinguishing halide precipitates with AgNO₃(aq) + dilute HNO₃: Cl⁻ white (AgCl) · Br⁻ cream (AgBr) · I⁻ yellow (AgI). Always acidify with HNO₃ first to remove interfering carbonate ions!',
      ],
    },
  ],
};
