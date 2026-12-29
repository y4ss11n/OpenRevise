import type { SyllabusUnit } from '../../types/study';

export const CHEMISTRY_PART1_UNITS: SyllabusUnit[] = [
  {
    id: 'chem_u1',
    number: 1,
    title: '1. States of Matter',
    description:
      'Kinetic particle theory, changes of state, heating/cooling curves, gas pressure & diffusion.',
    topics: [
      {
        id: 'chem_1_1',
        unitId: 'chem_u1',
        code: '1.1–1.2',
        title: 'Solids, Liquids, Gases & Heating / Cooling Curves',
        subtitle:
          'Particle arrangement, melting, boiling vs evaporation, state-change plateaus & gas volume/pressure',
        estimatedMinutes: 18,
        learningObjectives: [
          'Describe the arrangement, separation, and motion of particles in solids, liquids, and gases.',
          'Distinguish boiling (throughout bulk at fixed boiling point) from evaporation (surface only, any temperature below b.p.).',
          'Explain why temperature stays constant at flat plateaus on heating and cooling curves in terms of kinetic energy and intermolecular forces.',
          'Explain how changing temperature (at constant pressure) or external pressure (at constant temperature) changes gas volume [Extended].',
        ],
        keyTerms: [
          {
            term: 'Boiling vs Evaporation',
            definition:
              'Boiling happens rapidly throughout the whole liquid at a fixed boiling point forming bubbles; evaporation occurs slowly only at the surface below the boiling point.',
          },
          {
            term: 'Heating Curve Plateau',
            definition:
              'Flat horizontal section at the melting or boiling point where thermal energy breaks/weakens intermolecular forces rather than raising average kinetic energy.',
          },
          {
            term: 'Cooling Curve Plateau',
            definition:
              'Flat horizontal section at condensation or freezing point where thermal energy is released to surroundings as stronger attractions form, balancing heat loss.',
          },
          {
            term: 'Gas Pressure [Extended]',
            definition:
              'Force per unit area caused by gas particles colliding with container walls; rises when particles move faster or occupy a smaller volume.',
          },
        ],
        notes: [
          {
            heading: '1.1 Kinetic Particle Theory across States',
            summary:
              'All matter consists of tiny particles in continuous motion. The state depends on the balance between particle kinetic energy and the strength of intermolecular forces holding particles together.',
            comparison: {
              headers: ['Property', 'Solid → Liquid → Gas', 'Particle Explanation'],
              rows: [
                [
                  'Solid',
                  'Fixed shape & volume; incompressible',
                  'Regular lattice, particles touching, vibrate about fixed positions; very strong attractions.',
                ],
                [
                  'Liquid',
                  'Takes container shape; fixed volume',
                  'Irregular arrangement, closely packed with small gaps; particles slide past each other.',
                ],
                [
                  'Gas',
                  'Fills container; easily compressed',
                  'Randomly and widely spaced; move rapidly in all directions; negligible intermolecular forces.',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/chem_states_of_matter.svg',
              alt: 'Particle arrangement in solids, liquids, and gases with phase change arrows and a heating curve showing melting and boiling plateaus',
              caption: 'States of matter, reversible phase changes, and heating curve plateaus',
            },
          },
          {
            heading: '1.2 Changes of State, Plateaus & Gas Laws',
            summary:
              'Melting and boiling are endothermic (absorb energy to overcome intermolecular forces); condensing and freezing are exothermic (release energy as attractions form).',
            points: [
              'Heating curve slopes: temperature rises as particles gain kinetic energy and move faster.',
              'Heating curve flat plateaus: constant temperature because supplied thermal energy is used exclusively to overcome intermolecular attractions rather than increasing kinetic energy.',
              'Cooling curve flat plateaus: constant temperature as thermal energy released when attractions form balances heat lost to the room.',
              'Increasing gas temperature (constant pressure) [Extended]: particles gain kinetic energy, collide harder and more often with walls, pushing walls outward so volume increases.',
              'Increasing external pressure (constant temperature) [Extended]: particles are forced closer together into a smaller volume, increasing collision frequency per unit area.',
            ],
            examinerTip:
              'Always include four exact mark-scheme keywords in state-change or gas-pressure answers: particles, kinetic energy, collision frequency, and intermolecular forces. Never write "atoms expand" or "bonds melt."',
          },
        ],
        flashcards: [
          {
            id: 'fc_c1_1',
            topicId: 'chem_1_1',
            category: 'Application',
            front:
              'Why does molten NaCl conduct electricity while solid NaCl does not? (Bonus: Why does stearic acid stay at 69 °C while melting?)',
            back: 'Molten NaCl has mobile ions free to carry charge; in solid NaCl ions are fixed. During melting at 69 °C, supplied thermal energy overcomes intermolecular forces instead of raising average kinetic energy.',
          },
          {
            id: 'fc_c1_1_2',
            topicId: 'chem_1_1',
            category: 'Definition',
            front: 'State two differences between boiling and evaporation.',
            back: 'Boiling occurs rapidly throughout the entire bulk of the liquid at a fixed boiling point with bubbles; evaporation occurs slowly only at the surface at any temperature below the boiling point.',
          },
          {
            id: 'fc_c1_1_3',
            topicId: 'chem_1_1',
            category: 'Application',
            front: 'Describe the arrangement, separation, and motion of particles in a solid at 30 °C.',
            back: 'Arranged in a regular lattice, closely packed / touching with no spaces, and vibrating about fixed positions.',
          },
          {
            id: 'fc_c1_1_4',
            topicId: 'chem_1_1',
            category: 'Application',
            front: 'Why does temperature remain constant on a cooling curve during freezing?',
            back: 'Thermal energy is released to the surroundings as stronger intermolecular attractions form, balancing the heat lost to the room.',
          },
          {
            id: 'fc_c1_1_5',
            topicId: 'chem_1_1',
            category: 'Application',
            front: '[Extended] What happens to gas volume when temperature increases at constant pressure?',
            back: 'Volume increases: gas particles gain kinetic energy, move faster, and collide harder and more frequently with container walls, pushing them outward.',
          },
          {
            id: 'fc_c1_1_6',
            topicId: 'chem_1_1',
            category: 'Application',
            front: '[Extended] Explain why increasing external pressure decreases gas volume at constant temperature.',
            back: 'Higher external pressure forces gas particles closer together into a smaller space until increased collision frequency with the walls balances the external pressure.',
          },
          {
            id: 'fc_c1_1_7',
            topicId: 'chem_1_1',
            category: 'Definition',
            front: 'Which state changes are exothermic?',
            back: 'Condensing (gas → liquid) and freezing (liquid → solid), because particles lose kinetic energy as stronger intermolecular attractions form.',
          },
          {
            id: 'fc_c1_1_8',
            topicId: 'chem_1_1',
            category: 'Evaluation',
            front: 'What four keywords should you include in every kinetic particle theory explanation?',
            back: 'Particles, kinetic energy, collision frequency, and intermolecular forces (never say atoms expand or covalent bonds melt).',
          },
        ],
        questions: [
          {
            id: 'q_c1_1',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question:
              'Why do simple covalent substances such as methane have much lower boiling points than ionic solids?',
            options: [
              'Covalent bonds inside molecules break easily',
              'Weak intermolecular forces between separate molecules require little energy to overcome',
              'Methane contains delocalised electrons',
              'Methane ions vibrate about fixed positions',
            ],
            correctIndex: 1,
            explanation:
              'Boiling a molecular substance overcomes weak intermolecular forces between molecules, not strong covalent bonds.',
            marks: 2,
          },
          {
            id: 'q_c1_1_2',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'Pure stearic acid (m.p. 69 °C) is heated steadily. Why does the thermometer stay at 69 °C for 4 minutes even though heat is still supplied?',
            options: [
              'The thermometer stops measuring above 69 °C',
              'Thermal energy is absorbed to overcome intermolecular forces rather than increase average kinetic energy',
              'Stearic acid decomposes into carbon dioxide gas',
              'Particles lose kinetic energy while changing into a liquid',
            ],
            correctIndex: 1,
            explanation:
              'At the melting point plateau, supplied thermal energy breaks/weakens intermolecular attractions holding the lattice together instead of raising average kinetic energy.',
            marks: 2,
          },
          {
            id: 'q_c1_1_3',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question: 'Which statement accurately distinguishes evaporation from boiling?',
            options: [
              'Evaporation forms bubbles throughout the liquid at a fixed temperature',
              'Boiling happens only at the liquid surface at room temperature',
              'Evaporation occurs slowly at the liquid surface at temperatures below the boiling point',
              'Boiling is an exothermic process that cools the surroundings',
            ],
            correctIndex: 2,
            explanation:
              'Only the most energetic surface particles escape during evaporation at any temperature below the boiling point; boiling occurs rapidly throughout the bulk at a fixed temperature.',
            marks: 1,
          },
          {
            id: 'q_c1_1_4',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'A sealed cylinder of helium gas with a movable piston is heated from 20 °C to 80 °C at constant external pressure (100 kPa). What happens to the gas volume and why?',
            options: [
              'Decreases because helium atoms shrink at higher temperature',
              'Stays constant because the mass of helium does not change',
              'Increases because particles gain kinetic energy and collide harder and more frequently with the piston',
              'Increases because intermolecular forces between helium atoms strengthen',
            ],
            correctIndex: 2,
            explanation:
              'Higher temperature increases average kinetic energy, raising collision force and frequency so the piston moves outward until internal pressure equals external pressure.',
            marks: 2,
          },
          {
            id: 'q_c1_1_5',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'If external pressure on a trapped gas is raised from 100 kPa to 250 kPa at constant temperature (20 °C), how does particle behaviour change?',
            options: [
              'Particles speed up dramatically and volume expands',
              'Particles are forced closer together into a smaller volume, increasing collision frequency per unit area',
              'Particles stop colliding with the container walls',
              'Average kinetic energy drops to zero',
            ],
            correctIndex: 1,
            explanation:
              'At constant temperature average kinetic energy is unchanged, while higher external pressure compresses the gas so wall collisions happen more frequently per unit area.',
            marks: 2,
          },
          {
            id: 'q_c1_1_6',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question:
              'Which pair of state changes are BOTH exothermic processes that release thermal energy to the surroundings?',
            options: [
              'Melting and boiling',
              'Evaporation and sublimation',
              'Condensing and freezing',
              'Melting and freezing',
            ],
            correctIndex: 2,
            explanation:
              'During condensation and freezing, particles move closer and form stronger attractions, releasing thermal energy.',
            marks: 1,
          },
          {
            id: 'q_c1_1_7',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question:
              'How are the particles of a liquid best described according to kinetic particle theory?',
            options: [
              'Widely spaced and moving rapidly in straight lines',
              'Regularly arranged and vibrating in fixed positions',
              'Closely packed in an irregular arrangement, able to slide past one another',
              'Static with zero kinetic energy',
            ],
            correctIndex: 2,
            explanation:
              'Liquid particles remain closely packed with small gaps in an irregular pattern, sliding past each other.',
            marks: 1,
          },
          {
            id: 'q_c1_1_8',
            topicId: 'chem_1_1',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'On a cooling curve of molten wax, a flat plateau occurs at 54 °C. What is happening at 54 °C?',
            options: [
              'The wax is boiling into vapour',
              'The wax is freezing; heat released as intermolecular attractions form balances heat lost to the room',
              'The solid wax is cooling steadily',
              'Covalent bonds inside wax molecules are breaking',
            ],
            correctIndex: 1,
            explanation:
              'Freezing releases latent heat as stronger attractions form, keeping the temperature steady at the freezing point until solidification finishes.',
            marks: 2,
          },
        ],
      },
      {
        id: 'chem_1_1b',
        unitId: 'chem_u1',
        code: '1.3',
        title: 'Diffusion & Relative Molecular Mass (Mᵣ)',
        subtitle:
          'Net movement down a concentration gradient, gases vs liquids, and NH₃ vs HCl/HBr glass tube tests',
        estimatedMinutes: 12,
        learningObjectives: [
          'Define diffusion as the net random movement of particles from higher to lower concentration down a concentration gradient.',
          'Explain why gases diffuse much faster than liquids.',
          'Predict and explain where a solid ring forms in the sealed glass tube experiment using relative molecular mass (Mᵣ) [Extended].',
        ],
        keyTerms: [
          {
            term: 'Diffusion',
            definition:
              'Net random movement of particles from a region of higher concentration to a region of lower concentration down a concentration gradient until evenly distributed.',
          },
          {
            term: 'Effect of Mᵣ on Diffusion Rate [Extended]',
            definition:
              'At the same temperature all gas molecules have the same average kinetic energy; molecules with lower Mᵣ move faster on average and diffuse further in the same time.',
          },
        ],
        notes: [
          {
            heading: '1.3 Explaining Diffusion & the Glass Tube Experiment',
            summary:
              'Gases diffuse much faster than liquids because gas particles move much more rapidly and have large spaces between them with negligible intermolecular forces, leading to far fewer collisions per centimetre travelled.',
            points: [
              'At the same temperature, all gases share the same average kinetic energy: lighter molecules (lower Mᵣ) therefore travel faster on average.',
              'NH₃ vs HCl glass tube: NH₃ (Mᵣ = 17) diffuses faster than HCl (Mᵣ = 36.5), so the white ring of NH₄Cl forms closer to the HCl end.',
              'NH₃ vs HBr glass tube (Paper 4 classic): NH₃ (Mᵣ = 17) moves much faster than HBr (Mᵣ = 81), so solid white NH₄Br forms closer to the HBr end.',
              'Increasing temperature speeds up diffusion in both gases and liquids because particles gain kinetic energy.',
            ],
            diagram: {
              src: '/assets/diagrams/chem_diffusion_mr.svg',
              alt: 'NH3 and HCl glass tube diffusion experiment showing the white ammonium chloride ring forming closer to heavier HCl plus Mr calculation rules',
              caption: 'Diffusion & Mᵣ: lighter ammonia (Mᵣ 17) travels faster than HCl (Mᵣ 36.5), forming the white ring closer to HCl.',
            },
            formula: {
              label: 'Comparing Gas Speed via Mᵣ',
              expression: 'Lower Mᵣ  ⇒  Higher average speed at same T  ⇒  Faster diffusion',
              example: 'Mᵣ(NH₃) = 14 + 3(1) = 17  vs  Mᵣ(HBr) = 1 + 80 = 81 → Ring forms near HBr.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c1_1b_1',
            topicId: 'chem_1_1b',
            category: 'Definition',
            front: 'Define diffusion in mark-scheme wording.',
            back: 'The net random movement of particles from a region of higher concentration to a region of lower concentration down a concentration gradient until evenly distributed.',
          },
          {
            id: 'fc_c1_1b_2',
            topicId: 'chem_1_1b',
            category: 'Application',
            front:
              'In a sealed tube with NH₃(aq) on the left and HCl(aq) on the right, where does the white NH₄Cl smoke ring form?',
            back: 'Closer to the right (HCl) end, because NH₃ (Mᵣ = 17) has a lower relative molecular mass than HCl (Mᵣ = 36.5) and diffuses faster.',
          },
          {
            id: 'fc_c1_1b_3',
            topicId: 'chem_1_1b',
            category: 'Application',
            front: 'Why do gases diffuse much faster than liquids?',
            back: 'Gas particles move faster and have large spaces between them with negligible forces, so they undergo far fewer collisions per centimetre travelled.',
          },
          {
            id: 'fc_c1_1b_4',
            topicId: 'chem_1_1b',
            category: 'Formula',
            front: 'Calculate Mᵣ of NH₃ and HBr (Aᵣ: H=1, N=14, Br=80) to predict NH₄Br ring position.',
            back: 'Mᵣ(NH₃) = 17; Mᵣ(HBr) = 81. Lighter NH₃ moves faster, so the white NH₄Br ring forms closer to the HBr end.',
          },
          {
            id: 'fc_c1_1b_5',
            topicId: 'chem_1_1b',
            category: 'Application',
            front: 'How does raising temperature affect the time taken for a diffusion ring to form?',
            back: 'At higher temperature particles have more kinetic energy and move faster, so the white ring forms in less time (position ratio stays near the heavier gas).',
          },
          {
            id: 'fc_c1_1b_6',
            topicId: 'chem_1_1b',
            category: 'Definition',
            front: 'True or false: At the same temperature, heavier gas molecules have greater average kinetic energy.',
            back: 'False! At the same temperature all gases have the SAME average kinetic energy, which is why lighter molecules must move at higher average speeds.',
          },
        ],
        questions: [
          {
            id: 'q_c1_1b_1',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'Cotton wool soaked in NH₃(aq) (Mᵣ = 17) is at the left end of a sealed tube and HBr(aq) (Mᵣ = 81) is at the right end. Where does the white NH₄Br ring form?',
            options: [
              'Closer to the left end (NH₃) because NH₃ is denser',
              'Exactly in the middle because both gases have the same kinetic energy',
              'Closer to the right end (HBr) because lighter NH₃ molecules move faster on average',
              'Outside the tube because HBr evaporates faster',
            ],
            correctIndex: 2,
            explanation:
              'At the same temperature NH₃ (Mᵣ = 17) moves much faster on average than HBr (Mᵣ = 81) and diffuses further before meeting.',
            marks: 2,
          },
          {
            id: 'q_c1_1b_2',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question:
              'Which gas out of CH₄ (Mᵣ = 16), CO₂ (Mᵣ = 44), Cl₂ (Mᵣ = 71), and SO₂ (Mᵣ = 64) diffuses fastest at 25 °C?',
            options: ['CO₂', 'Cl₂', 'CH₄', 'SO₂'],
            correctIndex: 2,
            explanation: 'CH₄ has the lowest relative molecular mass (Mᵣ = 16), so it diffuses fastest.',
            marks: 1,
          },
          {
            id: 'q_c1_1b_3',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question: 'Why does potassium manganate(VII) diffuse much more slowly in water than bromine vapour in air?',
            options: [
              'Particles in water are tightly packed so frequent collisions hinder movement',
              'Bromine molecules have zero mass',
              'Liquids have no kinetic energy',
              'Diffusion does not occur in liquids',
            ],
            correctIndex: 0,
            explanation:
              'Particles in a liquid are closely packed and collide far more frequently per centimetre than widely spaced gas particles.',
            marks: 1,
          },
          {
            id: 'q_c1_1b_4',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'If the NH₃ / HCl diffusion experiment is repeated in a warmer room (40 °C instead of 20 °C), what is observed?',
            options: [
              'No white ring forms',
              'The ring forms closer to the NH₃ end',
              'The white ring still forms closer to the HCl end, but in less time',
              'HCl diffuses faster than NH₃ at 40 °C',
            ],
            correctIndex: 2,
            explanation:
              'Both gases gain kinetic energy and move faster, reducing the time needed to meet; NH₃ remains lighter than HCl.',
            marks: 2,
          },
          {
            id: 'q_c1_1b_5',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Core',
            question:
              'Which definition of diffusion matches Cambridge 0620 mark schemes?',
            options: [
              'Movement of particles from low concentration to high concentration against a gradient',
              'Net random movement of particles from higher concentration to lower concentration down a concentration gradient',
              'Expansion of atoms when heated by thermal conduction',
              'Transfer of electrons between ions in solution',
            ],
            correctIndex: 1,
            explanation:
              'Diffusion is net random movement from higher to lower concentration down a concentration gradient.',
            marks: 1,
          },
          {
            id: 'q_c1_1b_6',
            topicId: 'chem_1_1b',
            unitId: 'chem_u1',
            difficulty: 'Extended',
            question:
              'Two gases X (Mᵣ = 32) and Y (Mᵣ = 28) are released simultaneously from opposite ends of a 100 cm tube. Where do they first meet?',
            options: [
              'Slightly closer to X because Y has lower Mᵣ and moves slightly faster',
              'Slightly closer to Y because X is heavier',
              'At exactly 50 cm because both are gases',
              'Only after heating to 100 °C',
            ],
            correctIndex: 0,
            explanation:
              'Y (Mᵣ = 28) is slightly lighter than X (Mᵣ = 32), so Y moves slightly faster and covers more than half the tube.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u2',
    number: 2,
    title: '2. Atoms, Elements, and Compounds',
    description:
      'Elements, compounds, mixtures, isotopes, isotopic Aᵣ, ionic, covalent, giant covalent & metallic bonding.',
    topics: [
      {
        id: 'chem_2_0',
        unitId: 'chem_u2',
        code: '2.1–2.2',
        title: 'Elements, Compounds, Mixtures, Atomic Structure & Isotopes',
        subtitle:
          'Protons, neutrons, electrons, electronic configurations, isotopes & weighted isotopic Aᵣ calculations',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish elements, compounds (chemically bonded in fixed ratios), and mixtures (physically combined, variable ratios).',
          'Write electronic configurations (max 2, 8, 8 for Z = 1–20) and link outer electrons to Group and shells to Period.',
          'Define isotopes and explain why isotopes have identical chemical properties but slightly different physical properties [Extended].',
          'Calculate relative atomic mass (Aᵣ) from percentage abundances of isotopes [Extended].',
        ],
        keyTerms: [
          {
            term: 'Element / Compound / Mixture',
            definition:
              'Element: one type of atom only. Compound: different elements chemically bonded in fixed ratios with new properties. Mixture: physically combined in variable proportions.',
          },
          {
            term: 'Isotopes',
            definition:
              'Atoms of the same element with the same number of protons but different numbers of neutrons (e.g., ³⁵Cl has 17p, 18n; ³⁷Cl has 17p, 20n).',
          },
          {
            term: 'Relative Atomic Mass (Aᵣ) [Extended]',
            definition:
              'Weighted average mass of naturally occurring isotopes of an element relative to 1/12th of the mass of a ¹²C atom.',
          },
        ],
        notes: [
          {
            heading: '2.1–2.2 Subatomic Particles & Electronic Structure',
            summary:
              'An atom has a dense positively charged nucleus (protons: relative mass 1, charge +1; neutrons: mass 1, charge 0) surrounded by electrons (negligible mass ~1/1840, charge −1) in discrete shells.',
            points: [
              'Electrons fill from lowest energy shell outward: 2 in shell 1, 8 in shell 2, 8 in shell 3 (up to Ca: 2,8,8,2).',
              'Outer-shell electron count = Group number (Groups I–VII); number of occupied shells = Period number.',
              'Full outer shells (2 for He; 8 for Ne, Ar) confer noble-gas stability.',
              'Isotopes share IDENTICAL chemical properties because they have the exact same number of electrons and outer-shell configuration; physical properties (density, diffusion rate) differ slightly due to different masses.',
            ],
            formula: {
              label: 'Isotopic Aᵣ Formula [Extended]',
              expression: 'Aᵣ = [ (%₁ × mass₁) + (%₂ × mass₂) ] ÷ 100',
              example: '75% ³⁵Cl + 25% ³⁷Cl → [ (75×35) + (25×37) ] ÷ 100 = 3550 ÷ 100 = 35.5',
            },
            diagram: {
              src: '/assets/diagrams/chem_atomic_structure.svg',
              alt: 'Bohr diagram of sodium atom with 11 protons, 12 neutrons, and electron configuration 2,8,1 beside Carbon-12 and Carbon-14 isotope nuclei',
              caption: 'Sodium electronic configuration (2,8,1), Carbon-12 vs Carbon-14 isotopes & subatomic table',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c2_0_1',
            topicId: 'chem_2_0',
            category: 'Definition',
            front: 'Distinguish between a compound and a mixture.',
            back: 'A compound has elements chemically bonded in fixed proportions with different properties from its elements; a mixture is physically combined in variable proportions and retains its components’ properties.',
          },
          {
            id: 'fc_c2_0_2',
            topicId: 'chem_2_0',
            category: 'Definition',
            front: 'What are isotopes?',
            back: 'Atoms of the same element with the same number of protons (atomic number) but different numbers of neutrons (mass numbers).',
          },
          {
            id: 'fc_c2_0_3',
            topicId: 'chem_2_0',
            category: 'Application',
            front: 'Why do ³⁵Cl and ³⁷Cl have identical chemical properties?',
            back: 'Both have the same number of electrons (17) and therefore the exact same outer-shell electronic configuration (2,8,7); chemical reactions depend only on outer-shell electrons.',
          },
          {
            id: 'fc_c2_0_4',
            topicId: 'chem_2_0',
            category: 'Formula',
            front: 'How do you find Aᵣ of chlorine (75% ³⁵Cl, 25% ³⁷Cl)?',
            back: '[ (75 × 35) + (25 × 37) ] ÷ 100 = (2625 + 925) ÷ 100 = 35.5.',
          },
          {
            id: 'fc_c2_0_5',
            topicId: 'chem_2_0',
            category: 'Application',
            front: 'Particle C has 12 protons, 12 neutrons, 10 electrons. Identify its symbol and charge.',
            back: 'Mg²⁺ (12 protons = magnesium; 2 more protons than electrons gives +2 charge).',
          },
          {
            id: 'fc_c2_0_6',
            topicId: 'chem_2_0',
            category: 'Application',
            front: 'Particle D has 16 protons, 16 neutrons, 18 electrons. Identify its symbol and charge.',
            back: 'S²⁻ (16 protons = sulfur; 2 more electrons than protons gives −2 charge).',
          },
          {
            id: 'fc_c2_0_7',
            topicId: 'chem_2_0',
            category: 'Definition',
            front: 'State the relative mass and relative charge of a proton, neutron, and electron.',
            back: 'Proton: mass 1, +1. Neutron: mass 1, 0. Electron: mass ~1/1840 (negligible), −1.',
          },
        ],
        questions: [
          {
            id: 'q_c2_0_1',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'Particle A has 15 protons, 16 neutrons, 15 electrons; Particle B has 15 protons, 17 neutrons, 15 electrons. Why do A and B react identically?',
            options: [
              'They have the same number of neutrons',
              'They have the same mass number',
              'They have the same number of electrons (2,8,5) and chemical reactions depend only on outer-shell electrons',
              'They are both radioactive',
            ],
            correctIndex: 2,
            explanation:
              'Isotopes share the same proton and electron count, giving identical outer-shell electronic configurations.',
            marks: 2,
          },
          {
            id: 'q_c2_0_2',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'Naturally occurring boron consists of 20% ¹⁰B and 80% ¹¹B. Calculate the relative atomic mass (Aᵣ) of boron.',
            options: ['10.2', '10.5', '10.8', '11.0'],
            correctIndex: 2,
            explanation: '[(20 × 10) + (80 × 11)] ÷ 100 = (200 + 880) ÷ 100 = 10.8.',
            marks: 2,
          },
          {
            id: 'q_c2_0_3',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Core',
            question:
              'An ion has 12 protons, 12 neutrons, and 10 electrons. What is the correct chemical symbol of this ion?',
            options: ['C²⁺', 'Mg²⁺', 'Mg²⁻', 'Ne'],
            correctIndex: 1,
            explanation: 'Atomic number 12 is magnesium (Mg); 12+ and 10− gives a +2 charge: Mg²⁺.',
            marks: 1,
          },
          {
            id: 'q_c2_0_4',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Core',
            question:
              'Element X has electronic configuration 2, 8, 6. Which Group and Period of the Periodic Table is X in?',
            options: [
              'Group VI, Period 3',
              'Group III, Period 6',
              'Group VIII, Period 2',
              'Group VI, Period 2',
            ],
            correctIndex: 0,
            explanation: '6 outer-shell electrons = Group VI; 3 occupied shells = Period 3.',
            marks: 1,
          },
          {
            id: 'q_c2_0_5',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Core',
            question: 'Which statement correctly describes a mixture such as air or sea water?',
            options: [
              'Components are chemically bonded in a fixed mass ratio',
              'It melts and boils at a single sharp fixed temperature',
              'Components retain their individual properties and can be separated by physical methods',
              'It cannot contain compounds',
            ],
            correctIndex: 2,
            explanation:
              'Mixtures contain substances physically combined in variable proportions that keep their own properties.',
            marks: 1,
          },
          {
            id: 'q_c2_0_6',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'A sulfide ion is written as ³⁴S²⁻ (Z = 16). How many protons, neutrons, and electrons does it contain?',
            options: [
              '16 protons, 18 neutrons, 14 electrons',
              '16 protons, 18 neutrons, 18 electrons',
              '18 protons, 16 neutrons, 18 electrons',
              '16 protons, 16 neutrons, 18 electrons',
            ],
            correctIndex: 1,
            explanation:
              'Protons = 16; neutrons = 34 − 16 = 18; −2 charge means 2 extra electrons = 16 + 2 = 18.',
            marks: 2,
          },
          {
            id: 'q_c2_0_7',
            topicId: 'chem_2_0',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'Which property differs slightly between ³⁵Cl₂ and ³⁷Cl₂ gas samples?',
            options: [
              'Reaction with sodium metal',
              'Rate of diffusion and density',
              'Valency in ionic chlorides',
              'Number of outer-shell electrons',
            ],
            correctIndex: 1,
            explanation:
              'Different isotopic masses cause slight differences in physical properties like density and rate of diffusion.',
            marks: 1,
          },
        ],
      },
      {
        id: 'chem_1_2',
        unitId: 'chem_u2',
        code: '2.3–2.5',
        title: 'Ionic, Covalent, Giant Structures, Metallic Bonding & Dot-and-Cross',
        subtitle:
          '3D ionic lattices, simple molecules, diamond/graphite/SiO₂, metallic sea of electrons & dot-and-cross rules',
        estimatedMinutes: 20,
        learningObjectives: [
          'Explain ionic bond formation by electron transfer (e.g. NaCl, MgCl₂, Na₂O) and ionic lattice properties.',
          'Distinguish simple molecular substances from giant covalent macromolecules (diamond, graphite, silicon(IV) oxide).',
          'Explain metallic bonding, electrical conductivity, and malleability [Extended].',
          'Apply Cambridge examiner rules for drawing outer-shell dot-and-cross diagrams (H₂O, NH₃, CH₄, CO₂, N₂, C₂H₄, CH₃OH, MgCl₂).',
        ],
        keyTerms: [
          {
            term: 'Ionic Bond',
            definition:
              'Strong electrostatic attraction between oppositely charged ions (metal cations and non-metal anions) forming a giant 3D crystalline lattice.',
          },
          {
            term: 'Covalent Bond',
            definition:
              'A shared pair of electrons between two non-metal atoms achieving noble gas outer-shell stability (single = 1 pair, double = 2 pairs, triple = 3 pairs).',
          },
          {
            term: 'Metallic Lattice [Extended]',
            definition:
              'Strong electrostatic attraction between a regular lattice of positive metal cations and a sea of delocalised outer-shell electrons.',
          },
        ],
        notes: [
          {
            heading: '2.3–2.4 Structure, Bonding & Physical Properties',
            summary:
              'Structure determines melting point and conductivity. Always link melting point to the strength of the force broken when melting, and conductivity to mobile ions or delocalised electrons.',
            comparison: {
              headers: ['Structure Type', 'Melting / Boiling Point', 'Electrical Conductivity & Examples'],
              rows: [
                [
                  'Giant Ionic Lattice',
                  'High: large thermal energy needed to break strong ionic bonds throughout lattice.',
                  'Solid: insulator (ions fixed). Molten/aqueous: conducts (ions free to move). Ex: NaCl, MgO, CaCl₂.',
                ],
                [
                  'Simple Molecular',
                  'Low: only weak intermolecular forces between molecules need overcoming.',
                  'Never conducts in solid, liquid, or gas (neutral molecules, no free ions/electrons). Ex: H₂O, CO₂, CH₄.',
                ],
                [
                  'Giant Covalent',
                  'Very high: thousands of strong covalent bonds must break.',
                  'Diamond & SiO₂: insulators. Graphite: conducts (1 delocalised e⁻ per C along hexagonal sheets).',
                ],
                [
                  'Metallic Lattice [EXT]',
                  'High: strong non-directional metallic bonds require significant energy.',
                  'High in solid & liquid: sea of delocalised electrons flows freely. Ex: Cu, Fe, Al, Mg.',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/chem_bonding_comparison.svg',
              alt: 'Comparison of ionic bonding in NaCl, double covalent bonding in O2, and metallic lattice with sea of delocalised electrons',
              caption: 'Ionic electron transfer (NaCl), covalent sharing (O=O), and metallic lattice sea',
            },
          },
          {
            heading: '2.5 Cambridge Dot-and-Cross Rules & Macromolecules',
            summary:
              'Cambridge examiners award marks only for outer-shell electrons using distinct dots (•) and crosses (×), square brackets with charges on ions, and accurately paired bonding/lone electrons.',
            points: [
              'MgCl₂: [Mg]²⁺ (empty outer shell or 8 inner electrons) and two [Cl]⁻ ions (each showing 7 crosses + 1 dot). Na₂O: two [Na]⁺ and one [O]²⁻ (6 crosses + 2 dots).',
              'Covalent overlaps: CO₂ has two C=O double bonds (4 electrons in each overlap + 2 lone pairs per O). N₂ has a triple bond (6 electrons in central overlap + 1 lone pair per N).',
              'Ethene (C₂H₄) has 4 shared electrons in C=C plus single C−H bonds; Methanol (CH₃OH) has 2 lone pairs on oxygen.',
              'Silicon(IV) oxide (SiO₂): each Si atom bonds tetrahedrally to 4 O atoms; each O atom bonds to 2 Si atoms — very high m.p., hard, non-conductor.',
              'Metal malleability [Extended]: layers of positive ions slide over one another without shattering because delocalised electrons move with them and maintain metallic bonding.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_c1_2',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Why are pure metals malleable while alloys are harder?',
            back: 'Pure metal layers of positive ions slide easily while delocalised electrons hold the lattice; alloy atoms of different sizes distort layers and prevent sliding.',
          },
          {
            id: 'fc_c1_2_2',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Compare bonding, structure, and conductivity in diamond vs graphite.',
            back: 'Diamond: 4 covalent bonds/C in rigid 3D tetrahedral lattice, very hard, insulator. Graphite: 3 covalent bonds/C in flat hexagonal sheets; weak forces let layers slide (lubricant) and 1 delocalised electron/C conducts electricity.',
          },
          {
            id: 'fc_c1_2_3',
            topicId: 'chem_1_2',
            category: 'Definition',
            front: 'Describe the giant covalent structure and properties of silicon(IV) oxide (SiO₂).',
            back: '3D tetrahedral macromolecule where each Si atom bonds to 4 O atoms and each O bonds to 2 Si atoms; very high melting point, hard, non-conducting.',
          },
          {
            id: 'fc_c1_2_4',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Describe the dot-and-cross diagram for CO₂ and state how many lone pairs remain on each O atom.',
            back: 'O=C=O with 4 electrons (2 dots + 2 crosses) in each C=O overlap; 2 lone pairs (4 non-bonding electrons) remain on each O atom.',
          },
          {
            id: 'fc_c1_2_5',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Describe the dot-and-cross overlap in nitrogen (N₂) and ethene (C₂H₄).',
            back: 'N₂ shares 6 electrons (triple bond, N≡N) with 1 lone pair on each N. C₂H₄ shares 4 electrons (double bond, C=C) and single C−H bonds.',
          },
          {
            id: 'fc_c1_2_6',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'What must be shown on dot-and-cross diagrams of ionic compounds like Na₂O or MgCl₂?',
            back: 'Only outer-shell electrons using distinct dots/crosses, square brackets around each ion, and correct charges ([Mg]²⁺, 2[Cl]⁻; 2[Na]⁺, [O]²⁻).',
          },
          {
            id: 'fc_c1_2_7',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Why does CO₂ never conduct electricity in solid, liquid, or gas state?',
            back: 'Its molecules are electrically neutral and contain neither mobile ions nor delocalised electrons.',
          },
          {
            id: 'fc_c1_2_8',
            topicId: 'chem_1_2',
            category: 'Application',
            front: 'Why do ionic compounds have high melting points and conduct only when molten or aqueous?',
            back: 'Strong electrostatic forces between oppositely charged ions need lots of thermal energy to break; ions are fixed in solid lattice but mobile when molten or dissolved.',
          },
        ],
        questions: [
          {
            id: 'q_c1_2',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question: 'Why can graphite act as both a lubricant and an electrical conductor?',
            options: [
              'It has ionic layers that slide over each other',
              'Weak forces allow hexagonal layers to slide, and 1 delocalised electron per carbon carries charge along layers',
              'It melts at 50 °C',
              'Each carbon forms 4 strong tetrahedral covalent bonds',
            ],
            correctIndex: 1,
            explanation:
              'Graphite has weak intermolecular forces between flat sheets and 1 delocalised outer electron per carbon atom.',
            marks: 2,
          },
          {
            id: 'q_c1_2_2',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'In the dot-and-cross diagram of a carbon dioxide (CO₂) molecule, how many electrons are shared in total between the carbon atom and ONE oxygen atom?',
            options: ['2 electrons', '4 electrons (2 dots and 2 crosses)', '6 electrons', '8 electrons'],
            correctIndex: 1,
            explanation:
              'Carbon forms two double covalent bonds (O=C=O), so each C=O overlap contains 2 shared pairs = 4 electrons.',
            marks: 1,
          },
          {
            id: 'q_c1_2_3',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'How many bonding pairs and lone pairs surround the central nitrogen atom in an ammonia (NH₃) molecule?',
            options: [
              '4 bonding pairs, 0 lone pairs',
              '3 bonding pairs, 1 lone pair',
              '2 bonding pairs, 2 lone pairs',
              '3 bonding pairs, 2 lone pairs',
            ],
            correctIndex: 1,
            explanation:
              'Nitrogen (Group V) shares 3 electrons with 3 H atoms (3 bonding pairs) and retains 2 non-bonding electrons (1 lone pair).',
            marks: 1,
          },
          {
            id: 'q_c1_2_4',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Core',
            question: 'Which statement correctly describes the giant covalent structure of silicon(IV) oxide (SiO₂)?',
            options: [
              'Discrete SiO₂ molecules held by weak forces',
              'Each silicon is bonded to 4 oxygen atoms and each oxygen is bonded to 2 silicon atoms in a tetrahedral network',
              'Flat hexagonal sheets containing delocalised electrons',
              'Alternating Si⁴⁺ and O²⁻ ions in an ionic lattice',
            ],
            correctIndex: 1,
            explanation:
              'SiO₂ is a giant covalent lattice similar to diamond: 4 bonds per Si and 2 bonds per O.',
            marks: 2,
          },
          {
            id: 'q_c1_2_5',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'Why can a copper rod be hammered into a sheet (malleable) without shattering like a NaCl crystal?',
            options: [
              'Copper has weak covalent bonds',
              'Positive copper ion layers slide while the sea of delocalised electrons moves with them, maintaining metallic bonding',
              'Copper atoms are smaller than sodium ions',
              'Copper has no electrostatic attractions',
            ],
            correctIndex: 1,
            explanation:
              'Non-directional metallic bonding stays intact as delocalised electrons shift alongside sliding cation layers.',
            marks: 2,
          },
          {
            id: 'q_c1_2_6',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Core',
            question:
              'When magnesium (2,8,2) reacts with chlorine (2,8,7) to form MgCl₂, what happens to the electrons?',
            options: [
              'Each magnesium shares 2 pairs of electrons with two chlorines',
              'Magnesium transfers 1 electron to each of two chlorine atoms, forming [Mg]²⁺ and two [Cl]⁻ ions',
              'Chlorine transfers 1 electron to magnesium',
              'Each magnesium gains 6 electrons',
            ],
            correctIndex: 1,
            explanation:
              'Metals lose outer electrons to non-metals: Mg loses 2 electrons and each Cl gains 1 electron.',
            marks: 2,
          },
          {
            id: 'q_c1_2_7',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'A colourless substance melts at 1610 °C, is extremely hard, and does not conduct electricity when solid or molten. What is its structure?',
            options: [
              'Giant ionic lattice',
              'Metallic lattice',
              'Giant covalent (macromolecular) lattice',
              'Simple molecular solid',
            ],
            correctIndex: 2,
            explanation:
              'Very high m.p., hardness, and non-conduction even when molten are classic hallmarks of diamond or SiO₂.',
            marks: 2,
          },
          {
            id: 'q_c1_2_8',
            topicId: 'chem_1_2',
            unitId: 'chem_u2',
            difficulty: 'Extended',
            question:
              'How many shared electron pairs are in the central N≡N bond of a nitrogen molecule, and how many electrons remain as lone pairs across the whole molecule?',
            options: [
              '2 shared pairs; 6 lone-pair electrons',
              '3 shared pairs (6 electrons); 4 lone-pair electrons (1 lone pair per N)',
              '1 shared pair; 8 lone-pair electrons',
              '3 shared pairs; 0 lone pairs',
            ],
            correctIndex: 1,
            explanation:
              'Each N atom (5 outer electrons) shares 3 electrons (6 in overlap) and keeps 1 lone pair (2 electrons each = 4 total).',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u3',
    number: 3,
    title: '3. Stoichiometry',
    description:
      'Empirical vs molecular formulae, Avogadro constant, moles, gas volume (24 dm³), titrations, limiting reactants, % yield & purity.',
    topics: [
      {
        id: 'chem_1_3',
        unitId: 'chem_u3',
        code: '3.1–3.2',
        title: 'Formulae, Moles, Gas Volumes, Limiting Reactant, % Yield & Purity',
        subtitle:
          'n = m/Mᵣ, n = cV, 24 dm³ at r.t.p., empirical/molecular formulae, limiting reactants & ionic equations',
        estimatedMinutes: 22,
        learningObjectives: [
          'Distinguish empirical formula (simplest whole-number ratio) from molecular formula (exact atom count).',
          'Calculate moles using mass (n = m/Mᵣ), gas volume at r.t.p. (n = V/24 dm³), and solution concentration (mol/dm³ and g/dm³) [Extended].',
          'Deduce limiting reactants, empirical/molecular formulae, percentage yield, and percentage purity [Extended].',
          'Write balanced ionic equations by splitting (aq) ionic substances and cancelling spectator ions [Extended].',
        ],
        keyTerms: [
          {
            term: 'Avogadro Constant & One Mole [Extended]',
            definition:
              'One mole contains 6.02 × 10²³ particles and has a mass in grams equal to its Aᵣ or Mᵣ.',
          },
          {
            term: 'Limiting Reactant',
            definition:
              'The reactant completely consumed first, stopping the reaction and determining the maximum theoretical yield of products.',
          },
          {
            term: 'Empirical vs Molecular Formula',
            definition:
              'Empirical is the simplest whole-number ratio (e.g. CH₃); Molecular is the actual count of atoms in one molecule (e.g. C₂H₆).',
          },
          {
            term: 'Percentage Yield vs Percentage Purity',
            definition:
              '% Yield = (Actual ÷ Theoretical Yield) × 100%; % Purity = (Mass of Pure Substance ÷ Total Mass of Impure Sample) × 100%.',
          },
        ],
        notes: [
          {
            heading: '3.2 Master Stoichiometric Equations [Extended]',
            summary:
              'Always convert volumes given in cm³ to dm³ by dividing by 1000 before multiplying by concentration or dividing by 24 dm³.',
            formula: {
              label: 'Six Core Mole Equations',
              expression:
                '1) n = m ÷ Mᵣ   2) n = V(dm³) ÷ 24   3) c(mol/dm³) = n ÷ V(dm³)   4) c(g/dm³) = c(mol/dm³) × Mᵣ   5) % Yield = (Actual ÷ Theoretical)×100   6) % Purity = (Pure ÷ Total)×100',
              example:
                'Titration: 25.0 cm³ of 0.200 mol/dm³ NaOH neutralises 20.0 cm³ H₂SO₄ (2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O). n(NaOH)=0.00500 mol → n(H₂SO₄)=0.00250 mol → c=0.00250÷0.0200 = 0.125 mol/dm³.',
            },
          },
          {
            heading: 'Worked Limiting Reactant, Empirical Formula & Ionic Equations',
            summary:
              'Follow strict multi-step working so you still pick up method marks on Paper 4.',
            points: [
              'Empirical & Molecular Formula: Find moles of each element (mass or % ÷ Aᵣ) → divide all by smallest mole value → multiply to whole numbers. Multiplier = Mᵣ ÷ Empirical mass.',
              'Limiting Reactant: Calculate actual moles of BOTH reactants, then compare using the balanced equation ratio (never compare grams directly!).',
              'Ionic Equations: Split only soluble ionic compounds (aq) into separate ions; keep (s), (l), (g) intact; cancel identical spectator ions on both sides.',
              'Sample % Purity: From product mass formed, calculate moles → moles of pure reactant → mass of pure reactant → (pure mass ÷ impure mass) × 100%.',
            ],
            diagram: {
              src: '/assets/diagrams/chem_moles_triangles.svg',
              alt: 'Three mole calculation formula triangles for solids, solutions, and gases at r.t.p. above percentage yield, purity, and Avogadro constant cards',
              caption: 'The 3 Mole Triangles: n = m/Mᵣ, n = C×V (dm³), V = n×24 dm³, plus % yield and % purity.',
            },
            examinerTip:
              'In limiting-reactant questions, explicitly state how many moles of reactant B are NEEDED to react with all of reactant A, then compare with the moles of B ACTUALLY AVAILABLE.',
          },
        ],
        flashcards: [
          {
            id: 'fc_c1_3',
            topicId: 'chem_1_3',
            category: 'Formula',
            front: 'What volume does 0.5 mol of H₂ gas occupy at r.t.p.?',
            back: '0.5 × 24 = 12 dm³ (12,000 cm³).',
          },
          {
            id: 'fc_c1_3_2',
            topicId: 'chem_1_3',
            category: 'Definition',
            front: 'State the Avogadro constant and define one mole.',
            back: '6.02 × 10²³ particles per mole; one mole of any substance has a mass in grams equal to its Aᵣ or Mᵣ.',
          },
          {
            id: 'fc_c1_3_3',
            topicId: 'chem_1_3',
            category: 'Formula',
            front: 'How do you convert concentration in mol/dm³ to g/dm³?',
            back: 'Concentration (g/dm³) = Concentration (mol/dm³) × Mᵣ.',
          },
          {
            id: 'fc_c1_3_4',
            topicId: 'chem_1_3',
            category: 'Formula',
            front: 'Give the three steps to find empirical and molecular formula from % by mass.',
            back: '1) Divide each % by Aᵣ to get moles; 2) Divide by smallest mole number for simplest ratio; 3) Multiply empirical formula by (Mᵣ ÷ empirical mass).',
          },
          {
            id: 'fc_c1_3_5',
            topicId: 'chem_1_3',
            category: 'Formula',
            front: 'How do you calculate Percentage Yield and Percentage Purity?',
            back: '% Yield = (Actual Yield ÷ Theoretical Yield) × 100%; % Purity = (Mass of Pure Substance ÷ Total Impure Mass) × 100%.',
          },
          {
            id: 'fc_c1_3_6',
            topicId: 'chem_1_3',
            category: 'Application',
            front: 'Which species stay unsplit when writing an ionic equation?',
            back: 'Solids (s), liquids (l), and gases (g) remain intact; only soluble aqueous ionic compounds (aq) split into ions, and spectator ions cancel.',
          },
          {
            id: 'fc_c1_3_7',
            topicId: 'chem_1_3',
            category: 'Application',
            front: 'What determines the maximum theoretical moles of product formed in a reaction?',
            back: 'The limiting reactant (the reactant completely used up first).',
          },
          {
            id: 'fc_c1_3_8',
            topicId: 'chem_1_3',
            category: 'Formula',
            front: 'Calculate moles in 6.00 g of CaCO₃ (Aᵣ: Ca=40, C=12, O=16).',
            back: 'Mᵣ(CaCO₃) = 40 + 12 + 48 = 100 → n = 6.00 ÷ 100 = 0.0600 mol.',
          },
        ],
        questions: [
          {
            id: 'q_c1_3',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question: 'How many moles of NaOH are in 250 cm³ of 0.40 mol/dm³ solution?',
            options: ['0.10 mol', '0.25 mol', '1.60 mol', '100 mol'],
            correctIndex: 0,
            explanation: '250 cm³ = 0.250 dm³; moles = 0.40 × 0.250 = 0.10 mol.',
            marks: 2,
          },
          {
            id: 'q_c1_3_2',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              'A hydrocarbon contains 85.7% C and 14.3% H by mass and has Mᵣ = 42. What is its molecular formula? (Aᵣ: C=12, H=1)',
            options: ['CH₂', 'C₂H₄', 'C₃H₆', 'C₃H₈'],
            correctIndex: 2,
            explanation:
              'Moles C = 85.7÷12 = 7.14; Moles H = 14.3÷1 = 14.3 → empirical CH₂ (mass 14). Multiplier = 42÷14 = 3 → C₃H₆.',
            marks: 3,
          },
          {
            id: 'q_c1_3_3',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              '25.0 cm³ of 0.200 mol/dm³ NaOH neutralises 20.0 cm³ H₂SO₄: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. What is the concentration of H₂SO₄?',
            options: ['0.250 mol/dm³', '0.125 mol/dm³', '0.500 mol/dm³', '0.0025 mol/dm³'],
            correctIndex: 1,
            explanation:
              'n(NaOH) = 0.200×0.025 = 0.00500 mol; ratio 2:1 gives n(H₂SO₄) = 0.00250 mol; c = 0.00250 ÷ 0.0200 = 0.125 mol/dm³.',
            marks: 3,
          },
          {
            id: 'q_c1_3_4',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              'In CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, a student mixes 0.0600 mol CaCO₃ with 0.100 mol HCl. What volume of CO₂ forms at r.t.p.?',
            options: ['1440 cm³', '1200 cm³', '2400 cm³', '600 cm³'],
            correctIndex: 1,
            explanation:
              '0.0600 mol CaCO₃ needs 0.120 mol HCl, so HCl (0.100 mol) is limiting. Moles CO₂ = 0.100 ÷ 2 = 0.0500 mol → 0.0500 × 24 = 1.20 dm³ = 1200 cm³.',
            marks: 3,
          },
          {
            id: 'q_c1_3_5',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              '14.0 tonnes of N₂ react with excess H₂ (N₂ + 3H₂ ⇌ 2NH₃, Mᵣ: N₂=28, NH₃=17) producing 5.10 tonnes of NH₃. What is the percentage yield?',
            options: ['15.0%', '30.0%', '36.4%', '60.0%'],
            correctIndex: 1,
            explanation:
              'Theoretical yield = (14.0÷28) × 2 × 17 = 17.0 tonnes. % yield = (5.10 ÷ 17.0) × 100 = 30.0%.',
            marks: 3,
          },
          {
            id: 'q_c1_3_6',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              'A 12.5 g sample of impure CuO (Mᵣ = 80) is reduced completely to 8.00 g pure Cu (Aᵣ = 64): CuO + H₂ → Cu + H₂O. Find the % purity of CuO.',
            options: ['64.0%', '80.0%', '85.0%', '92.0%'],
            correctIndex: 1,
            explanation:
              'n(Cu) = 8.00÷64 = 0.125 mol = n(pure CuO). Mass pure CuO = 0.125×80 = 10.0 g. Purity = (10.0÷12.5)×100 = 80.0%.',
            marks: 2,
          },
          {
            id: 'q_c1_3_7',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              'What is the concentration in g/dm³ of a 0.50 mol/dm³ solution of NaCl (Mᵣ = 58.5)?',
            options: ['29.25 g/dm³', '58.5 g/dm³', '117 g/dm³', '14.6 g/dm³'],
            correctIndex: 0,
            explanation: 'Mass concentration = 0.50 × 58.5 = 29.25 g/dm³.',
            marks: 1,
          },
          {
            id: 'q_c1_3_8',
            topicId: 'chem_1_3',
            unitId: 'chem_u3',
            difficulty: 'Extended',
            question:
              'What is the net ionic equation for the precipitation reaction BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)?',
            options: [
              'Na⁺(aq) + Cl⁻(aq) → NaCl(aq)',
              'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)',
              'Ba²⁺(aq) + 2Cl⁻(aq) → BaCl₂(s)',
              'Ba(s) + SO₄(aq) → BaSO₄(s)',
            ],
            correctIndex: 1,
            explanation: 'Na⁺ and Cl⁻ remain (aq) on both sides as spectator ions and cancel out.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u4',
    number: 4,
    title: '4. Electrochemistry',
    description:
      'Electrolytes, molten & aqueous discharge rules, ionic half-equations, electroplating & hydrogen–oxygen fuel cells.',
    topics: [
      {
        id: 'chem_2_1',
        unitId: 'chem_u4',
        code: '4.1–4.3',
        title: 'Electrolysis, Ionic Half-Equations, Electroplating & Fuel Cells',
        subtitle:
          'PbBr₂, concentrated NaCl, dilute H₂SO₄, CuSO₄ (inert vs copper electrodes), electroplating & H₂–O₂ fuel cells',
        estimatedMinutes: 19,
        learningObjectives: [
          'Explain charge transport: electrons in external wires (anode → cathode) vs ions migrating in the molten/aqueous electrolyte.',
          'Predict cathode and anode products and write ionic half-equations for PbBr₂(l), brine, dilute H₂SO₄, and CuSO₄(aq) with inert or active electrodes [Extended].',
          'Describe how electroplating coats an object (object = cathode, plating metal = anode).',
          'Evaluate advantages and disadvantages of hydrogen–oxygen fuel cells (2H₂ + O₂ → 2H₂O) vs petrol engines.',
        ],
        keyTerms: [
          {
            term: 'Electrolyte',
            definition:
              'A molten or aqueous ionic compound that conducts electricity and undergoes chemical decomposition.',
          },
          {
            term: 'Anode (+) & Cathode (−)',
            definition:
              'Anode attracts anions for oxidation (loss of e⁻); Cathode attracts cations for reduction (gain of e⁻). Remember PANIC: Positive Anode, Negative Is Cathode.',
          },
          {
            term: 'Aqueous Discharge Rules',
            definition:
              'Cathode produces H₂ unless metal is less reactive than H (Cu²⁺, Ag⁺, Au³⁺). Anode produces halogen (Cl₂, Br₂, I₂) if concentrated halide; otherwise O₂ from OH⁻.',
          },
        ],
        notes: [
          {
            heading: '4.1 Standard Electrolytes & Half-Equations',
            summary:
              'In the external circuit, electrons flow from anode (+) to cathode (−). Inside the electrolyte, cations migrate to the cathode and anions migrate to the anode.',
            comparison: {
              headers: ['Electrolyte', 'Cathode (−) Product & Half-Equation', 'Anode (+) Product & Half-Equation'],
              rows: [
                [
                  'Molten PbBr₂',
                  'Silvery lead: Pb²⁺ + 2e⁻ → Pb',
                  'Red-brown Br₂ vapour: 2Br⁻ → Br₂ + 2e⁻',
                ],
                [
                  'Conc. NaCl (Brine)',
                  'H₂ gas (Na⁺ stays): 2H⁺ + 2e⁻ → H₂',
                  'Cl₂ gas: 2Cl⁻ → Cl₂ + 2e⁻ (NaOH remains)',
                ],
                [
                  'Dilute H₂SO₄',
                  'H₂ gas (2 vols): 2H⁺ + 2e⁻ → H₂',
                  'O₂ gas (1 vol): 4OH⁻ → O₂ + 2H₂O + 4e⁻',
                ],
                [
                  'CuSO₄(aq) + Carbon',
                  'Pink-brown Cu deposit: Cu²⁺ + 2e⁻ → Cu',
                  'O₂ gas (blue colour fades): 4OH⁻ → O₂ + 2H₂O + 4e⁻',
                ],
                [
                  'CuSO₄(aq) + Copper',
                  'Cu deposited (gains mass): Cu²⁺ + 2e⁻ → Cu',
                  'Cu anode dissolves (loses mass, blue constant): Cu → Cu²⁺ + 2e⁻',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/chem_electrolysis_cell.svg',
              alt: 'Cartoon diagram of an electrolysis cell showing DC power supply, anode, cathode, cations, anions, and OIL RIG rules',
              caption: 'PANIC & OIL RIG: anions lose electrons at the positive anode while cations gain electrons at the negative cathode.',
            },
          },
          {
            heading: '4.2–4.3 Electroplating & Hydrogen–Oxygen Fuel Cells',
            summary:
              'Electroplating improves appearance or corrosion resistance; fuel cells generate electricity directly by reacting H₂ and O₂ to produce only water.',
            points: [
              'Electroplating setup: object to be plated = Cathode (−), pure plating metal (e.g. Ag) = Anode (+), electrolyte = soluble salt of plating metal (e.g. AgNO₃(aq)).',
              'Fuel cell reaction: 2H₂(g) + O₂(g) → 2H₂O(l).',
              'Fuel cell advantages vs petrol: zero CO₂, CO, or NOₓ tailpipe emissions; higher energy conversion efficiency; fewer moving parts (quieter).',
              'Fuel cell disadvantages: H₂ is flammable and hard to store under high pressure; limited refuelling infrastructure; most H₂ currently made from fossil fuels (steam reforming methane) releasing CO₂.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_c2_1',
            topicId: 'chem_2_1',
            category: 'Application',
            front: 'Products of electrolysing concentrated aqueous NaCl (brine) with graphite electrodes?',
            back: 'Cathode: H₂(g) (2H⁺ + 2e⁻ → H₂); Anode: Cl₂(g) (2Cl⁻ → Cl₂ + 2e⁻); Remaining solution: NaOH(aq) turns universal indicator purple.',
          },
          {
            id: 'fc_c2_1_2',
            topicId: 'chem_2_1',
            category: 'Definition',
            front: 'Explain how charge is transported in the external wires vs inside the electrolyte.',
            back: 'Electrons flow through the external wire from anode to cathode; ions move through the electrolyte (cations to cathode, anions to anode).',
          },
          {
            id: 'fc_c2_1_3',
            topicId: 'chem_2_1',
            category: 'Application',
            front: 'Contrast electrolysis of aqueous CuSO₄ using inert carbon vs active copper electrodes.',
            back: 'Carbon: Cu deposits at cathode, O₂ forms at anode, blue colour fades. Copper: Cu deposits at cathode, Cu anode dissolves (Cu → Cu²⁺ + 2e⁻), blue colour stays constant.',
          },
          {
            id: 'fc_c2_1_4',
            topicId: 'chem_2_1',
            category: 'Formula',
            front: 'Write the anode ionic half-equation when oxygen is discharged from hydroxide ions.',
            back: '4OH⁻ → O₂ + 2H₂O + 4e⁻.',
          },
          {
            id: 'fc_c2_1_5',
            topicId: 'chem_2_1',
            category: 'Application',
            front: 'How do you electroplate a nickel ring with silver? State cathode, anode, and electrolyte.',
            back: 'Cathode (−): nickel ring (Ag⁺ + e⁻ → Ag); Anode (+): pure silver rod (Ag → Ag⁺ + e⁻); Electrolyte: aqueous silver nitrate, AgNO₃(aq).',
          },
          {
            id: 'fc_c2_1_6',
            topicId: 'chem_2_1',
            category: 'Application',
            front: 'Why is hydrogen formed instead of sodium at the cathode during brine electrolysis?',
            back: 'Sodium is more reactive than hydrogen, so H⁺ ions gain electrons more easily (are preferentially discharged).',
          },
          {
            id: 'fc_c2_1_7',
            topicId: 'chem_2_1',
            category: 'Evaluation',
            front: 'State two advantages and two disadvantages of a hydrogen–oxygen fuel cell over a petrol engine.',
            back: 'Pros: water is the only product (zero CO₂/CO/NOₓ tailpipe emissions) and higher efficiency. Cons: H₂ is flammable/hard to store at high pressure, and most H₂ comes from fossil fuels.',
          },
          {
            id: 'fc_c2_1_8',
            topicId: 'chem_2_1',
            category: 'Formula',
            front: 'In dilute H₂SO₄ electrolysis, what is the volume ratio of gas at cathode vs anode?',
            back: '2 volumes of H₂ at the cathode to 1 volume of O₂ at the anode (2H₂O → 2H₂ + O₂).',
          },
        ],
        questions: [
          {
            id: 'q_c2_1',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question: 'During electrolysis of molten lead(II) bromide, which product forms at the cathode (−)?',
            options: ['Bromine gas', 'Silvery lead metal', 'Hydrogen gas', 'Oxygen gas'],
            correctIndex: 1,
            explanation: 'Pb²⁺ cations migrate to the negative cathode and are reduced: Pb²⁺ + 2e⁻ → Pb.',
            marks: 1,
          },
          {
            id: 'q_c2_1_2',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question:
              'After electrolysing concentrated NaCl(aq) with inert graphite electrodes, universal indicator added to the remaining solution turns purple. Why?',
            options: [
              'Acidic H⁺ ions accumulate in solution',
              'H⁺ and Cl⁻ ions are removed, leaving Na⁺ and OH⁻ ions (strong alkali NaOH)',
              'Chlorine bleaches the indicator purple',
              'Sodium metal reacts with the indicator',
            ],
            correctIndex: 1,
            explanation:
              'Discharging H₂ and Cl₂ removes H⁺ and Cl⁻, leaving aqueous sodium hydroxide (Na⁺ and OH⁻).',
            marks: 2,
          },
          {
            id: 'q_c2_1_3',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question:
              'Which ionic half-equation correctly represents the anode reaction during electrolysis of dilute sulfuric acid?',
            options: [
              '2H⁺ + 2e⁻ → H₂',
              'SO₄²⁻ → SO₂ + O₂ + 2e⁻',
              '4OH⁻ → O₂ + 2H₂O + 4e⁻',
              'O²⁻ + 2e⁻ → O₂',
            ],
            correctIndex: 2,
            explanation: 'OH⁻ ions are preferentially oxidised at the inert anode to release O₂ gas.',
            marks: 2,
          },
          {
            id: 'q_c2_1_4',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question:
              'A student electrolyses CuSO₄(aq) using two pure copper electrodes. What happens to the mass of the anode and the blue colour of the solution?',
            options: [
              'Anode gains mass; blue colour fades',
              'Anode loses mass as Cu dissolves; blue colour remains constant',
              'Anode stays unchanged; oxygen bubbles form',
              'Both electrodes dissolve',
            ],
            correctIndex: 1,
            explanation:
              'Cu → Cu²⁺ + 2e⁻ replenishes Cu²⁺ ions at the exact same rate they plate onto the cathode, keeping [Cu²⁺] constant.',
            marks: 2,
          },
          {
            id: 'q_c2_1_5',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question:
              'To electroplate a nickel ring with pure silver using AgNO₃(aq), which electrode setup and cathode half-equation are correct?',
            options: [
              'Ring = Anode (+); Ag(s) → Ag⁺(aq) + e⁻',
              'Ring = Cathode (−); Ag⁺(aq) + e⁻ → Ag(s)',
              'Silver rod = Cathode (−); Ag⁺(aq) + e⁻ → Ag(s)',
              'Ring = Cathode (−); NO₃⁻ → NO₂ + e⁻',
            ],
            correctIndex: 1,
            explanation:
              'The object to be plated is always the negative cathode so Ag⁺ cations gain electrons and plate onto it.',
            marks: 2,
          },
          {
            id: 'q_c2_1_6',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Core',
            question: 'What is the overall balanced chemical equation for a hydrogen–oxygen fuel cell?',
            options: [
              'H₂ + O₂ → H₂O₂',
              '2H₂(g) + O₂(g) → 2H₂O(l)',
              '2H₂O(l) → 2H₂(g) + O₂(g)',
              'CH₄ + 2O₂ → CO₂ + 2H₂O',
            ],
            correctIndex: 1,
            explanation: 'Hydrogen reacts with oxygen in the fuel cell to produce water as the only chemical product.',
            marks: 1,
          },
          {
            id: 'q_c2_1_7',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Core',
            question: 'Why does solid lead(II) bromide NOT conduct electricity, whereas molten PbBr₂ does?',
            options: [
              'Solid PbBr₂ contains no ions',
              'In the solid, Pb²⁺ and Br⁻ ions are fixed in the lattice; when molten they are free to move and carry charge',
              'Electrons flow through molten PbBr₂',
              'Bromine is only present when melted',
            ],
            correctIndex: 1,
            explanation: 'Ionic conduction requires mobile ions; melting frees ions from the rigid crystal lattice.',
            marks: 2,
          },
          {
            id: 'q_c2_1_8',
            topicId: 'chem_2_1',
            unitId: 'chem_u4',
            difficulty: 'Extended',
            question: 'State one major environmental drawback still associated with hydrogen fuel-cell vehicles today.',
            options: [
              'Tailpipes emit toxic carbon monoxide',
              'Most commercial hydrogen is currently produced from fossil fuels (steam reforming methane), emitting CO₂',
              'Fuel cells produce sulfuric acid waste',
              'Oxygen gas is toxic in air',
            ],
            correctIndex: 1,
            explanation:
              'While the fuel cell emits only water, sourcing H₂ from fossil hydrocarbons still generates greenhouse CO₂.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u5',
    number: 5,
    title: '5. Chemical Energetics',
    description:
      'Exothermic & endothermic reactions, reaction pathway diagrams, activation energy (Eₐ) & bond energy ΔH calculations.',
    topics: [
      {
        id: 'chem_2_2',
        unitId: 'chem_u5',
        code: '5.1–5.2',
        title: 'Exothermic/Endothermic Profiles & Bond Energy ΔH Calculations',
        subtitle:
          'Thermal energy transfer, activation energy Eₐ arrows, bond breaking vs bond making & worked ΔH math',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish exothermic (ΔH < 0, surroundings warm up) and endothermic (ΔH > 0, surroundings cool down) reactions with examples.',
          'Draw and label reaction pathway diagrams showing reactants, products, activation energy Eₐ, and enthalpy change ΔH [Extended].',
          'Calculate ΔH = Σ(bond energies broken) − Σ(bond energies formed) and explain the sign [Extended].',
        ],
        keyTerms: [
          {
            term: 'Exothermic vs Endothermic',
            definition:
              'Exothermic transfers thermal energy TO surroundings (ΔH negative, T rises: combustion, neutralisation, respiration). Endothermic takes thermal energy FROM surroundings (ΔH positive, T falls: thermal decomposition, photosynthesis).',
          },
          {
            term: 'Activation Energy (Eₐ) [Extended]',
            definition:
              'The minimum kinetic energy that colliding particles must have in order to react; drawn upward from reactants level to peak of curve.',
          },
          {
            term: 'Bond Energy Enthalpy Rule [Extended]',
            definition:
              'Bond breaking is endothermic (+); bond making is exothermic (−). ΔH = Σ(Bonds Broken) − Σ(Bonds Formed).',
          },
        ],
        notes: [
          {
            heading: '5.1 Reaction Pathway Diagrams & Examples',
            summary:
              'On a reaction pathway diagram, Eₐ always points UP from the reactants’ level to the peak; ΔH points from reactants’ level to products’ level (downward −ΔH if exothermic; upward +ΔH if endothermic).',
            points: [
              'Exothermic examples: combustion of fuels, neutralisation of acids and alkalis, oxidation, respiration.',
              'Endothermic examples: thermal decomposition of metal carbonates, photosynthesis, citric acid + sodium hydrogencarbonate.',
              'Exothermic means products have LESS chemical energy than reactants; Endothermic means products have MORE chemical energy.',
            ],
            diagram: {
              src: '/assets/diagrams/chem_energy_profile.svg',
              alt: 'Side-by-side exothermic and endothermic reaction pathway diagrams labeling reactants, products, activation energy Ea, and enthalpy change delta H',
              caption: 'Exothermic (ΔH < 0) vs Endothermic (ΔH > 0) reaction pathway diagrams',
            },
          },
          {
            heading: '5.2 Bond Energy Calculations [Extended]',
            summary:
              'List every individual bond in both reactants and products (watch out for coefficients and double/triple bonds like O=O and C=O!).',
            formula: {
              label: 'Enthalpy Change Formula',
              expression: 'ΔH = Σ (Bonds Broken in Reactants) − Σ (Bonds Formed in Products)',
              example:
                'CH₄ + 2O₂ → CO₂ + 2H₂O (C−H=413, O=O=498, C=O=805, O−H=464): Broken = 4(413)+2(498) = 2648 kJ/mol; Formed = 2(805)+4(464) = 3466 kJ/mol → ΔH = 2648 − 3466 = −818 kJ/mol.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c2_2',
            topicId: 'chem_2_2',
            category: 'Formula',
            front: 'Formula for enthalpy change ΔH from bond energies?',
            back: 'ΔH = Σ(Bond Energies of Bonds Broken) − Σ(Bond Energies of Bonds Formed).',
          },
          {
            id: 'fc_c2_2_2',
            topicId: 'chem_2_2',
            category: 'Definition',
            front: 'Define activation energy (Eₐ) and describe how it appears on a reaction pathway diagram.',
            back: 'Minimum kinetic energy colliding particles must possess to react; drawn as an upward vertical arrow from the reactants’ energy level to the peak of the curve.',
          },
          {
            id: 'fc_c2_2_3',
            topicId: 'chem_2_2',
            category: 'Application',
            front: 'Give three exothermic and three endothermic reactions.',
            back: 'Exothermic: combustion, neutralisation, respiration. Endothermic: thermal decomposition of carbonates, photosynthesis, citric acid + sodium hydrogencarbonate.',
          },
          {
            id: 'fc_c2_2_4',
            topicId: 'chem_2_2',
            category: 'Application',
            front: 'In terms of bond breaking and bond making, why is ΔH negative for an exothermic reaction?',
            back: 'More thermal energy is released forming new bonds in products than is absorbed breaking existing bonds in reactants.',
          },
          {
            id: 'fc_c2_2_5',
            topicId: 'chem_2_2',
            category: 'Formula',
            front: 'Calculate ΔH for H₂ + Cl₂ → 2HCl (H−H=436, Cl−Cl=242, H−Cl=431 kJ/mol).',
            back: 'Broken = 436 + 242 = 678 kJ/mol; Formed = 2 × 431 = 862 kJ/mol; ΔH = 678 − 862 = −184 kJ/mol.',
          },
          {
            id: 'fc_c2_2_6',
            topicId: 'chem_2_2',
            category: 'Definition',
            front: 'Is bond breaking exothermic or endothermic?',
            back: 'Bond breaking is ENDOTHERMIC (requires energy to be absorbed from surroundings); bond making is EXOTHERMIC.',
          },
          {
            id: 'fc_c2_2_7',
            topicId: 'chem_2_2',
            category: 'Application',
            front: 'If citric acid reacts with sodium hydrogencarbonate in water, what happens to the thermometer reading?',
            back: 'The temperature decreases because the reaction is endothermic (takes in thermal energy from the water/surroundings).',
          },
        ],
        questions: [
          {
            id: 'q_c2_2',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Extended',
            question: 'If bond breaking absorbs 650 kJ and bond making releases 820 kJ, what is ΔH?',
            options: ['+170 kJ (endothermic)', '−170 kJ (exothermic)', '+1470 kJ', '−1470 kJ'],
            correctIndex: 1,
            explanation: 'ΔH = 650 − 820 = −170 kJ/mol (more energy released than absorbed = exothermic).',
            marks: 2,
          },
          {
            id: 'q_c2_2_2',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Extended',
            question:
              'For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g), bond energies are C−H=413, O=O=498, C=O=805, O−H=464 kJ/mol. Calculate ΔH.',
            options: ['+818 kJ/mol', '−818 kJ/mol', '−409 kJ/mol', '−1636 kJ/mol'],
            correctIndex: 1,
            explanation:
              'Broken = 4(413)+2(498) = 2648; Formed = 2(805)+4(464) = 3466; ΔH = 2648 − 3466 = −818 kJ/mol.',
            marks: 3,
          },
          {
            id: 'q_c2_2_3',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Extended',
            question:
              'Calculate ΔH for H₂ + Cl₂ → 2HCl given H−H = 436, Cl−Cl = 242, and H−Cl = 431 kJ/mol.',
            options: ['−184 kJ/mol', '+184 kJ/mol', '−247 kJ/mol', '+247 kJ/mol'],
            correctIndex: 0,
            explanation: 'Broken = 436 + 242 = 678; Formed = 2(431) = 862; ΔH = 678 − 862 = −184 kJ/mol.',
            marks: 2,
          },
          {
            id: 'q_c2_2_4',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Core',
            question: 'Which reaction is endothermic?',
            options: [
              'Neutralisation of HCl with NaOH',
              'Combustion of propane',
              'Thermal decomposition of calcium carbonate',
              'Rusting of iron',
            ],
            correctIndex: 2,
            explanation: 'Thermal decomposition requires continuous heating and has positive ΔH.',
            marks: 1,
          },
          {
            id: 'q_c2_2_5',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Extended',
            question:
              'On a reaction pathway diagram for an endothermic reaction, how does the energy of the products compare with the reactants?',
            options: [
              'Products are lower than reactants and ΔH is negative',
              'Products are higher than reactants and ΔH is positive',
              'Products and reactants are at the exact same level',
              'Activation energy arrow points downward',
            ],
            correctIndex: 1,
            explanation: 'Endothermic reactions absorb energy so products lie higher in energy than reactants (+ΔH).',
            marks: 1,
          },
          {
            id: 'q_c2_2_6',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Extended',
            question: 'What does the activation energy (Eₐ) arrow represent on an energy profile diagram?',
            options: [
              'Energy difference between products and reactants',
              'Total energy released when bonds form',
              'Minimum kinetic energy colliding particles need to react (reactants level to peak)',
              'Heat lost to the surroundings',
            ],
            correctIndex: 2,
            explanation: 'Eₐ is always measured upward from reactants to the transition-state peak.',
            marks: 1,
          },
          {
            id: 'q_c2_2_7',
            topicId: 'chem_2_2',
            unitId: 'chem_u5',
            difficulty: 'Core',
            question:
              'When solid ammonium chloride dissolves in water, the solution temperature drops from 21 °C to 15 °C. This shows the process is:',
            options: [
              'Exothermic with negative ΔH',
              'Endothermic with positive ΔH',
              'A redox neutralisation',
              'Isotope decay',
            ],
            correctIndex: 1,
            explanation: 'A temperature decrease in the surroundings proves thermal energy is absorbed (endothermic).',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u6',
    number: 6,
    title: '6. Chemical Reactions',
    description:
      'Rates & collision theory, reversible reactions, Le Chatelier’s Principle, Haber & Contact compromises, and redox reactions.',
    topics: [
      {
        id: 'chem_3_1',
        unitId: 'chem_u6',
        code: '6.1',
        title: 'Physical/Chemical Changes & Rates of Reaction',
        subtitle:
          'Collision theory, activation energy Eₐ, temperature, concentration, gas pressure, surface area & catalysts',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish physical changes (reversible, no new substance) from chemical changes (new substances formed).',
          'Explain how concentration, pressure, surface area, temperature, and catalysts affect reaction rate using collision theory [Extended].',
        ],
        keyTerms: [
          {
            term: 'Collision Theory [Extended]',
            definition:
              'A chemical reaction occurs only when reactant particles collide with energy equal to or greater than the activation energy (Eₐ).',
          },
          {
            term: 'Catalyst',
            definition:
              'Increases reaction rate without being chemically changed or used up by providing an alternative reaction pathway with a lower activation energy (Eₐ).',
          },
        ],
        notes: [
          {
            heading: '6.1 Collision Factors Controlling Rate',
            summary:
              'Be precise: concentration, pressure, and surface area change ONLY collision frequency; temperature changes BOTH collision frequency AND the proportion of particles with energy ≥ Eₐ; catalysts lower Eₐ.',
            points: [
              'Increasing concentration (solutions) or pressure (gases): more particles per unit volume → higher collision frequency per second.',
              'Increasing surface area (powder instead of lumps): more surface particles exposed → higher collision frequency.',
              'Increasing temperature: particles move faster (more frequent collisions) AND a much higher proportion of colliding particles have energy ≥ Eₐ (more successful collisions per second).',
              'Catalyst: lowers Eₐ via an alternative pathway without changing the total product yield or being used up.',
            ],
            diagram: {
              src: '/assets/diagrams/chem_rates_collision.svg',
              alt: 'Gas volume vs time rate graph comparing fast and slow curves reaching the same plateau, successful vs unsuccessful collisions, and 5 rate factors',
              caption: 'Rates & Collision Theory: steeper curve = faster rate, successful collisions need E ≥ Eₐ, and the 5 factors.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c3_1',
            topicId: 'chem_3_1',
            category: 'Application',
            front: 'How does powdered CaCO₃ affect total CO₂ volume if acid is in excess?',
            back: 'Initial rate is faster (more surface particles exposed → higher collision frequency), while the final total gas volume stays identical.',
          },
          {
            id: 'fc_c3_1_2',
            topicId: 'chem_3_1',
            category: 'Definition',
            front: 'Explain BOTH reasons why raising temperature sharply increases reaction rate [Extended].',
            back: 'Particles gain kinetic energy and move faster (more frequent collisions), AND a much larger proportion of collisions have energy ≥ Eₐ.',
          },
          {
            id: 'fc_c3_1_3',
            topicId: 'chem_3_1',
            category: 'Definition',
            front: 'How does a catalyst increase rate without being consumed?',
            back: 'It provides an alternative reaction pathway with a lower activation energy (Eₐ), so a greater proportion of collisions succeed.',
          },
          {
            id: 'fc_c3_1_4',
            topicId: 'chem_3_1',
            category: 'Application',
            front: 'Why does doubling gas pressure speed up a gas-phase reaction?',
            back: 'More particles per unit volume increases collision frequency per second.',
          },
          {
            id: 'fc_c3_1_5',
            topicId: 'chem_3_1',
            category: 'Definition',
            front: 'Distinguish a physical change from a chemical change.',
            back: 'Physical changes form no new chemical substances and are easily reversed (e.g. melting); chemical changes form one or more new substances and are hard to reverse.',
          },
          {
            id: 'fc_c3_1_6',
            topicId: 'chem_3_1',
            category: 'Application',
            front: 'If you double the concentration of limiting acid reacting with excess marble chips, what happens to the gas curve?',
            back: 'Both the initial gradient (rate) AND the final total volume of CO₂ gas double.',
          },
        ],
        questions: [
          {
            id: 'q_c3_1',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'How does a catalyst speed up a reaction?',
            options: [
              'Increases reactant temperature',
              'Provides an alternative reaction pathway with a lower activation energy (Eₐ)',
              'Increases final equilibrium yield of product',
              'Increases particle collision speed',
            ],
            correctIndex: 1,
            explanation: 'Catalysts lower Eₐ so more colliding particles succeed without being used up.',
            marks: 1,
          },
          {
            id: 'q_c3_1_2',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question:
              'Which statement best explains why raising temperature by 10 °C often doubles reaction rate?',
            options: [
              'Activation energy Eₐ drops by half',
              'Particles collide slightly more often AND a much higher proportion possess energy ≥ Eₐ',
              'Reactant concentration doubles',
              'The catalyst becomes twice as heavy',
            ],
            correctIndex: 1,
            explanation:
              'Temperature increases both collision frequency and (most importantly) the fraction of collisions exceeding Eₐ.',
            marks: 2,
          },
          {
            id: 'q_c3_1_3',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question:
              'Equal masses of magnesium lumps and magnesium powder react separately with excess 1.0 mol/dm³ HCl. How do the graphs differ?',
            options: [
              'Powder gives a steeper initial curve and twice as much H₂ gas',
              'Powder gives a steeper initial curve and finishes sooner, reaching the same final H₂ volume',
              'Lumps finish sooner',
              'Both curves are identical',
            ],
            correctIndex: 1,
            explanation:
              'Powder has larger surface area (faster rate), while equal moles of limiting Mg produce the exact same total H₂.',
            marks: 2,
          },
          {
            id: 'q_c3_1_4',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question: 'Which process is a physical change?',
            options: [
              'Rusting of an iron nail',
              'Electrolysis of molten PbBr₂',
              'Dissolving sugar in warm water',
              'Combustion of methane',
            ],
            correctIndex: 2,
            explanation: 'Dissolving produces no new chemical substance and can be reversed by crystallisation.',
            marks: 1,
          },
          {
            id: 'q_c3_1_5',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question:
              'Increasing the concentration of an aqueous reactant increases rate because:',
            options: [
              'There are more particles per unit volume, increasing the frequency of collisions per second',
              'Activation energy is lowered',
              'Average kinetic energy increases',
              'Product molecules become smaller',
            ],
            correctIndex: 0,
            explanation:
              'Higher concentration packs more reactant particles into each cm³, raising collision frequency.',
            marks: 2,
          },
          {
            id: 'q_c3_1_6',
            topicId: 'chem_3_1',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question:
              'A reaction producing CO₂ is carried out on a top-pan balance. Why does the mass reading decrease over time?',
            options: [
              'Atoms are destroyed during chemical reactions',
              'CO₂ gas escapes from the open flask',
              'Water evaporates instantly',
              'Catalyst decomposes',
            ],
            correctIndex: 1,
            explanation: 'As CO₂ gas leaves the flask into the air, total mass on the balance falls.',
            marks: 1,
          },
        ],
      },
      {
        id: 'chem_3_2',
        unitId: 'chem_u6',
        code: '6.2',
        title: 'Reversible Reactions, Dynamic Equilibrium, Haber & Contact',
        subtitle:
          'CuSO₄·5H₂O & NH₄Cl, Le Chatelier shifts, Haber (NH₃) and Contact (H₂SO₄) compromise conditions',
        estimatedMinutes: 18,
        learningObjectives: [
          'Describe classic reversible reactions (CuSO₄·5H₂O blue ⇌ anhydrous white + 5H₂O; NH₄Cl ⇌ NH₃ + HCl).',
          'Define dynamic equilibrium (forward rate = reverse rate; constant concentrations in a closed system) [Extended].',
          'Apply Le Chatelier’s principle for temperature, pressure (gases), concentration, and catalysts [Extended].',
          'Recall Haber and Contact conditions and explain the compromise rationale [Extended].',
        ],
        keyTerms: [
          {
            term: 'Dynamic Equilibrium [Extended]',
            definition:
              'Reached in a closed system when the rate of the forward reaction equals the rate of the reverse reaction and concentrations of reactants and products remain constant.',
          },
          {
            term: 'Haber Process',
            definition:
              'N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ/mol at 450 °C, 20,000 kPa (200 atm), Iron (Fe) catalyst.',
          },
          {
            term: 'Contact Process',
            definition:
              '2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −196 kJ/mol at 450 °C, 200 kPa (2 atm), Vanadium(V) oxide (V₂O₅) catalyst.',
          },
        ],
        notes: [
          {
            heading: '6.2 Le Chatelier Shifts & Industrial Compromises [Extended]',
            summary:
              'An equilibrium system shifts to oppose any imposed change in temperature, gas pressure, or concentration.',
            comparison: {
              headers: ['Process & Equation', 'Conditions', 'Compromise Rationale [Extended]'],
              rows: [
                [
                  'Haber: N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92)',
                  '450 °C, 20 000 kPa (200 atm), Fe catalyst',
                  'Low T favours exothermic yield but is too slow; 450 °C balances rate vs yield. High P favours 4→2 gas moles; >200 atm is too expensive/unsafe.',
                ],
                [
                  'Contact: 2SO₂ + O₂ ⇌ 2SO₃ (ΔH = −196)',
                  '450 °C, 200 kPa (2 atm), V₂O₅ catalyst',
                  '450 °C balances rate and yield. Yield is already ~99% at 200 kPa, so high pressure is uneconomical.',
                ],
              ],
            },
            points: [
              'Catalyst effect on equilibrium: increases forward and reverse rates EQUALLY — NO shift in equilibrium position, though equilibrium is reached faster.',
              'Increasing temperature shifts equilibrium in the ENDOTHERMIC direction to absorb added heat.',
              'Increasing gas pressure shifts equilibrium toward the side with FEWER moles of gas.',
            ],
            diagram: {
              src: '/assets/diagrams/chem_equilibrium_haber.svg',
              alt: 'Le Chatelier principle summary rules beside Haber Process and Contact Process equations with compromise industrial conditions',
              caption: 'Equilibrium, Haber & Contact: Le Chatelier shifts, why 450 °C is a compromise, and catalyst effects.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c3_2',
            topicId: 'chem_3_2',
            category: 'Application',
            front: 'State the catalyst, temperature, and pressure for the Haber Process (NH₃ manufacture).',
            back: 'Iron (Fe) catalyst, 450 °C, 20,000 kPa (200 atm).',
          },
          {
            id: 'fc_c3_2_2',
            topicId: 'chem_3_2',
            category: 'Application',
            front: 'State the equation, catalyst, temperature, and pressure for the key Contact Process step.',
            back: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g) (ΔH = −196 kJ/mol); V₂O₅ catalyst, 450 °C, 200 kPa (2 atm).',
          },
          {
            id: 'fc_c3_2_3',
            topicId: 'chem_3_2',
            category: 'Definition',
            front: 'State the two conditions defining dynamic equilibrium.',
            back: 'In a closed system: (1) rate of forward reaction equals rate of reverse reaction; (2) concentrations of reactants and products remain constant.',
          },
          {
            id: 'fc_c3_2_4',
            topicId: 'chem_3_2',
            category: 'Evaluation',
            front: 'Why is the Haber Process run at 450 °C instead of room temperature?',
            back: 'Lower temperature gives higher equilibrium yield (exothermic) but the reaction is far too slow; 450 °C is a compromise between acceptable yield and economic rate.',
          },
          {
            id: 'fc_c3_2_5',
            topicId: 'chem_3_2',
            category: 'Evaluation',
            front: 'Why does the Contact Process use only 200 kPa (2 atm) instead of 200 atm?',
            back: 'At 200 kPa the conversion yield of SO₃ is already ~99%, so building high-pressure plant would be unnecessary and uneconomical.',
          },
          {
            id: 'fc_c3_2_6',
            topicId: 'chem_3_2',
            category: 'Application',
            front: 'What colour change occurs when water is added to white anhydrous copper(II) sulfate?',
            back: 'White anhydrous CuSO₄ turns blue (hydrated CuSO₄·5H₂O) in an exothermic reversible reaction.',
          },
          {
            id: 'fc_c3_2_7',
            topicId: 'chem_3_2',
            category: 'Application',
            front: 'How does adding a catalyst affect the position of equilibrium?',
            back: 'No effect on position or yield; it speeds up forward and reverse reactions equally so equilibrium is reached faster.',
          },
        ],
        questions: [
          {
            id: 'q_c3_2',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'In N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens when pressure increases?',
            options: [
              'Equilibrium shifts left toward 4 gas moles',
              'Equilibrium shifts right toward 2 gas moles, increasing NH₃ yield',
              'No shift occurs',
              'Iron catalyst is poisoned',
            ],
            correctIndex: 1,
            explanation: 'Higher pressure favours the side with fewer moles of gas (4 → 2).',
            marks: 2,
          },
          {
            id: 'q_c3_2_2',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question:
              'Methanol forms via CO(g) + 2H₂(g) ⇌ CH₃OH(g), ΔH = −91 kJ/mol. What happens to methanol yield if temperature is increased?',
            options: [
              'Yield increases because molecules move faster',
              'Yield decreases because equilibrium shifts in the endothermic (reverse) direction to absorb heat',
              'No change in yield',
              'Yield increases because there are fewer product moles',
            ],
            correctIndex: 1,
            explanation:
              'The forward reaction is exothermic (ΔH < 0), so higher T favours the reverse endothermic reaction.',
            marks: 2,
          },
          {
            id: 'q_c3_2_3',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question:
              'In CO(g) + 2H₂(g) ⇌ CH₃OH(g), what is the effect of adding a copper-zinc catalyst on equilibrium yield?',
            options: [
              'Increases yield by 50%',
              'Decreases yield',
              'No change in equilibrium yield; forward and reverse rates increase equally so equilibrium is reached faster',
              'Shifts equilibrium toward CO',
            ],
            correctIndex: 2,
            explanation: 'Catalysts never alter equilibrium position—only the time taken to attain equilibrium.',
            marks: 2,
          },
          {
            id: 'q_c3_2_4',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'Which catalyst is used in the Contact Process (2SO₂ + O₂ ⇌ 2SO₃)?',
            options: [
              'Finely divided iron (Fe)',
              'Vanadium(V) oxide (V₂O₅)',
              'Nickel (Ni)',
              'Aluminium oxide (Al₂O₃)',
            ],
            correctIndex: 1,
            explanation: 'V₂O₅ is the catalyst at 450 °C and 200 kPa (2 atm).',
            marks: 1,
          },
          {
            id: 'q_c3_2_5',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question:
              'When blue hydrated copper(II) sulfate crystals are heated gently in a test tube, what is observed?',
            options: [
              'Black solid forms and oxygen gas escapes',
              'Blue crystals turn white and colourless steam condenses at the cool neck of the tube',
              'Green precipitate forms',
              'No change occurs',
            ],
            correctIndex: 1,
            explanation: 'CuSO₄·5H₂O(blue) ⇌ CuSO₄(white) + 5H₂O(steam).',
            marks: 1,
          },
          {
            id: 'q_c3_2_6',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'Which statement correctly defines dynamic equilibrium?',
            options: [
              'Both forward and reverse reactions stop completely',
              'Concentrations of reactants and products must be equal to each other',
              'In a closed system, forward and reverse rates are equal and concentrations remain constant',
              'Reactants are 100% converted into products',
            ],
            correctIndex: 2,
            explanation: 'Equal rates and constant (not necessarily equal) concentrations in a closed system.',
            marks: 1,
          },
          {
            id: 'q_c3_2_7',
            topicId: 'chem_3_2',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question:
              'Why is a compromise temperature of 450 °C chosen in the Haber Process instead of 200 °C?',
            options: [
              'At 200 °C ammonia decomposes',
              'At 200 °C equilibrium yield is higher, but reaction rate is far too slow to be economic',
              'Iron melts at 200 °C',
              'Higher temperature shifts equilibrium right for exothermic reactions',
            ],
            correctIndex: 1,
            explanation: '450 °C balances a fast economic rate with an acceptable yield.',
            marks: 2,
          },
        ],
      },
      {
        id: 'chem_3_3',
        unitId: 'chem_u6',
        code: '6.3',
        title: 'Redox Reactions, Oxidation Numbers & Indicators',
        subtitle:
          'OIL RIG electron transfer, oxidation number rules, KMnO₄ & KI tests & Roman numerals',
        estimatedMinutes: 15,
        learningObjectives: [
          'Define oxidation and reduction in terms of oxygen, electrons (OIL RIG), and oxidation number changes [Extended].',
          'Assign oxidation numbers in compounds and polyatomic ions (e.g. MnO₄⁻, Fe³⁺) [Extended].',
          'Identify oxidising and reducing agents using acidified KMnO₄ and aqueous KI.',
        ],
        keyTerms: [
          {
            term: 'Oxidation & Reduction (OIL RIG)',
            definition:
              'Oxidation = gain of oxygen, loss of electrons, or increase in oxidation number. Reduction = loss of oxygen, gain of electrons, or decrease in oxidation number.',
          },
          {
            term: 'Acidified KMnO₄ Test (Oxidising Agent)',
            definition:
              'Strong oxidising agent that turns from purple to colourless when reduced by a reducing agent (e.g. Fe²⁺ or SO₂).',
          },
          {
            term: 'Aqueous KI Test (Reducing Agent)',
            definition:
              'Reducing agent: I⁻ ions turn from colourless to brown (I₂) when oxidised by an oxidising agent.',
          },
        ],
        notes: [
          {
            heading: '6.3 Oxidation Number Rules [Extended]',
            summary:
              'Use systematic rules to determine oxidation states and deduce which species is oxidised or reduced.',
            points: [
              'Uncombined elements = 0 (e.g. O₂, Fe); monatomic ions = charge (Fe³⁺ = +3).',
              'Fixed oxidation numbers in compounds: Group I = +1; Group II = +2; Hydrogen = +1 (except metal hydrides = −1); Oxygen = −2 (except peroxides = −1).',
              'Sum in neutral compound = 0; sum in polyatomic ion = ion charge. Example in MnO₄⁻: x + 4(−2) = −1 → Mn is +7.',
              'Roman numerals indicate oxidation state: iron(III) oxide contains Fe in the +3 oxidation state.',
              'Classic reaction: 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O — Fe²⁺ is oxidised (+2 → +3); MnO₄⁻ is the oxidising agent (+7 → +2).',
            ],
            diagram: {
              src: '/assets/diagrams/chem_redox_oilrig.svg',
              alt: 'OIL RIG comparison cards for oxidation and reduction alongside acidified KMnO4 and aqueous KI colour change tests',
              caption: 'Redox & OIL RIG: electron transfer, oxidation number changes, and classic KMnO₄ / KI colour tests.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_c3_3',
            topicId: 'chem_3_3',
            category: 'Definition',
            front: 'What does OIL RIG stand for, plus the oxidation-number rule?',
            back: 'Oxidation Is Loss of electrons (oxidation number increases); Reduction Is Gain of electrons (oxidation number decreases).',
          },
          {
            id: 'fc_c3_3_2',
            topicId: 'chem_3_3',
            category: 'Formula',
            front: 'Calculate the oxidation number of Mn in MnO₄⁻.',
            back: 'x + 4(−2) = −1 → x = +7.',
          },
          {
            id: 'fc_c3_3_3',
            topicId: 'chem_3_3',
            category: 'Application',
            front: 'Describe the colour change when acidified aqueous KMnO₄ reacts with a reducing agent.',
            back: 'Purple solution turns colourless (MnO₄⁻ is reduced to Mn²⁺).',
          },
          {
            id: 'fc_c3_3_4',
            topicId: 'chem_3_3',
            category: 'Application',
            front: 'Describe the colour change when aqueous potassium iodide (KI) reacts with an oxidising agent.',
            back: 'Colourless solution turns brown as I⁻ ions are oxidised to aqueous iodine (I₂).',
          },
          {
            id: 'fc_c3_3_5',
            topicId: 'chem_3_3',
            category: 'Definition',
            front: 'Define an oxidising agent vs a reducing agent.',
            back: 'An oxidising agent oxidises another substance and is itself reduced (accepts e⁻). A reducing agent reduces another substance and is itself oxidised (donates e⁻).',
          },
          {
            id: 'fc_c3_3_6',
            topicId: 'chem_3_3',
            category: 'Definition',
            front: 'What does the Roman numeral in copper(II) sulfate or iron(III) oxide indicate?',
            back: 'The oxidation number / charge of the transition metal ion (+2 for Cu in CuSO₄; +3 for Fe in Fe₂O₃).',
          },
        ],
        questions: [
          {
            id: 'q_c3_3',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'In Fe₂O₃ + 3CO → 2Fe + 3CO₂, which substance is the reducing agent?',
            options: ['Fe₂O₃', 'CO', 'Fe', 'CO₂'],
            correctIndex: 1,
            explanation: 'CO removes oxygen from Fe₂O₃ (reduces it to Fe) and is itself oxidised to CO₂.',
            marks: 2,
          },
          {
            id: 'q_c3_3_2',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'In the reaction 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O, what is the oxidation number change of manganese?',
            options: ['+4 to +2', '+7 to +2 (reduced)', '+2 to +7 (oxidised)', '−1 to +2'],
            correctIndex: 1,
            explanation: 'In MnO₄⁻, x + 4(−2) = −1 gives +7; in Mn²⁺ it is +2, so MnO₄⁻ is reduced and acts as the oxidising agent.',
            marks: 2,
          },
          {
            id: 'q_c3_3_3',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'In 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O, why is Fe²⁺ oxidised?',
            options: [
              'It gains an electron and its oxidation number falls from +3 to +2',
              'It loses an electron (Fe²⁺ → Fe³⁺ + e⁻) and its oxidation number increases from +2 to +3',
              'It gains oxygen atoms',
              'It acts as an oxidising agent',
            ],
            correctIndex: 1,
            explanation: 'Loss of electrons and increase in oxidation state (+2 → +3) both define oxidation.',
            marks: 2,
          },
          {
            id: 'q_c3_3_4',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question: 'An aqueous solution X turns colourless potassium iodide (KI) brown. What does this prove about X?',
            options: [
              'X is a reducing agent',
              'X is an oxidising agent (it oxidises I⁻ to brown I₂)',
              'X is an acid',
              'X contains ammonium ions',
            ],
            correctIndex: 1,
            explanation: 'KI tests for oxidising agents: I⁻ is oxidised to brown I₂.',
            marks: 1,
          },
          {
            id: 'q_c3_3_5',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Extended',
            question: 'What is the oxidation number of sulfur in the sulfate ion, SO₄²⁻?',
            options: ['+2', '+4', '+6', '−2'],
            correctIndex: 2,
            explanation: 'x + 4(−2) = −2 → x − 8 = −2 → x = +6.',
            marks: 2,
          },
          {
            id: 'q_c3_3_6',
            topicId: 'chem_3_3',
            unitId: 'chem_u6',
            difficulty: 'Core',
            question: 'What colour change is seen when acidified aqueous KMnO₄ is added to a reducing agent such as SO₂?',
            options: [
              'Orange to green',
              'Colourless to brown',
              'Purple to colourless',
              'Blue to brick-red',
            ],
            correctIndex: 2,
            explanation: 'Purple MnO₄⁻ is reduced to nearly colourless Mn²⁺.',
            marks: 1,
          },
        ],
      },
    ],
  },
];
