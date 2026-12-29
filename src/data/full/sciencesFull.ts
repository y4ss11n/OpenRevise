import type { SyllabusUnit } from '../../types/study';

export { BIOLOGY_UNITS } from './biologyFull';

export { CHEMISTRY_UNITS } from './chemistryFull';

export const PHYSICS_UNITS: SyllabusUnit[] = [
  {
    id: 'phys_u1',
    number: 1,
    title: 'Motion, Forces, Momentum & Pressure',
    description: 'Motion graphs, F = ma, terminal velocity, moments, momentum, density, springs & pressure.',
    topics: [
      {
        id: 'phys_1_1',
        unitId: 'phys_u1',
        code: 'P1.1',
        title: 'Motion, Speed-Time Graphs & Terminal Velocity',
        subtitle: 'Scalars vs vectors, v-t gradients/areas, acceleration g & falling terminal velocity',
        estimatedMinutes: 15,
        learningObjectives: [
          'Extract acceleration (gradient) and distance (area) from speed-time graphs.',
          'Explain terminal velocity using weight and air resistance changes.',
        ],
        keyTerms: [
          { term: 'Terminal Velocity', definition: 'Constant maximum falling speed reached when upward air resistance balances downward weight.' },
        ],
        notes: [
          {
            heading: 'Distance-Time vs Speed-Time Graphs',
            summary: 'Gradient of d-t graph = speed; Gradient of v-t graph = acceleration; Area under v-t graph = distance.',
            comparison: {
              headers: ['Graph Feature', 'Distance–Time (d–t)', 'Speed–Time (v–t)'],
              rows: [
                ['Horizontal flat line', 'Stationary (speed = 0)', 'Constant speed (a = 0)'],
                ['Straight sloped line', 'Constant speed (gradient = v)', 'Constant acceleration (gradient = a)'],
                ['Area under graph', '(Not used)', 'Total distance travelled'],
              ],
            },
            points: [
              'Terminal velocity stages: (1) Release: weight > air resistance → accelerates at g; (2) Speed rises → air resistance rises → resultant force & acceleration fall; (3) Air resistance = weight → constant terminal velocity.',
            ],
            formula: {
              label: 'Kinematics Equations',
              expression: 'a = (v − u) ÷ t    ·    Distance (constant a) = ½(u + v) × t',
              example: 'From 4 m/s to 20 m/s in 8 s: a = 16/8 = 2 m/s², distance = ½(24)×8 = 96 m.',
            },
            diagram: {
              src: '/assets/diagrams/phys_motion_graphs.svg',
              alt: 'Side-by-side cartoon comparison of distance-time and speed-time graphs with gradient and shaded area rules',
              caption: 'Always check the y-axis: flat means stopped on distance–time, but constant speed on speed–time.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p1_1', topicId: 'phys_1_1', category: 'Formula', front: 'What does the area under a speed-time graph represent?', back: 'Total distance travelled.' },
        ],
        questions: [
          {
            id: 'q_p1_1', topicId: 'phys_1_1', unitId: 'phys_u1', difficulty: 'Core',
            question: 'A car accelerates uniformly from 4 m/s to 20 m/s in 8 s. Find its acceleration and distance travelled.',
            options: ['2 m/s², 96 m', '2.5 m/s², 80 m', '2 m/s², 160 m', '4 m/s², 96 m'], correctIndex: 0,
            explanation: 'a = (20−4)/8 = 2 m/s²; distance = ½(4+20)×8 = 96 m.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_1_2',
        unitId: 'phys_u1',
        code: 'P1.2',
        title: 'Forces, Moments, Momentum & Impulse',
        subtitle: 'F = ma, circular motion centripetal force, principle of moments & conservation of momentum',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate resultant force F = ma and momentum p = mv, impulse FΔt = Δp.',
          'Apply clockwise moments = anticlockwise moments and centre of gravity stability.',
        ],
        keyTerms: [
          { term: 'Impulse', definition: 'Force × time = change in momentum (N s); crumple zones increase Δt to cut peak impact force.' },
        ],
        notes: [
          {
            heading: 'Car Safety & Impulse',
            summary: 'Seatbelts, airbags, and crumple zones extend collision time Δt for the same Δp, lowering average force F = Δp / Δt.',
            formula: {
              label: 'Force, Moments & Momentum',
              expression: 'F = ma    ·    p = mv    ·    Impulse = FΔt = m(v − u)    ·    Moment = F × d⊥',
              example: '2 kg at 6 m/s hits stationary 4 kg trolley and sticks: 12 = (2+4)v → v = 2 m/s.',
            },
            points: [
              'Conservation of Momentum: total momentum BEFORE collision = total momentum AFTER (in a closed system with no external forces).',
              'Stability: lower centre of gravity + wider base = object can tilt further before line of action of weight falls outside its base.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_forces_moments.svg',
              alt: 'Illustrated guide to resultant force F = ma, balanced moments see-saw, momentum conservation, and airbag impulse equation',
              caption: 'Forces, Moments & Momentum: F = ma, anticlockwise = clockwise balance, and F = Δp/Δt.',
            },
            examinerTip: 'Never forget the sign! Velocity and momentum are VECTORS—assign + to right and − to left if objects rebound.',
          },
        ],
        flashcards: [
          { id: 'fc_p1_2', topicId: 'phys_1_2', category: 'Formula', front: 'Formula linking force, change in momentum, and collision time?', back: 'F = Δp / Δt (Impulse = FΔt = mv − mu).' },
        ],
        questions: [
          {
            id: 'q_p1_2', topicId: 'phys_1_2', unitId: 'phys_u1', difficulty: 'Extended',
            question: 'A 2 kg trolley moving at 6 m/s collides and sticks to a stationary 4 kg trolley. What is their shared speed?',
            options: ['1 m/s', '2 m/s', '3 m/s', '4 m/s'], correctIndex: 1,
            explanation: 'Total p = 2×6 = 12 kg m/s; combined mass = 6 kg → v = 12/6 = 2 m/s.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_1_3',
        unitId: 'phys_u1',
        code: 'P1.3',
        title: 'Density, Hooke’s Law & Pressure',
        subtitle: 'ρ = m/V, spring extension F = kx, solid pressure P = F/A & liquid pressure P = ρgh',
        estimatedMinutes: 14,
        learningObjectives: [
          'Measure density of irregular solids via displacement and apply F = kx up to limit of proportionality.',
          'Calculate fluid pressure Δp = ρgΔh.',
        ],
        keyTerms: [
          { term: 'Limit of Proportionality', definition: 'Point beyond which extension is no longer directly proportional to load on a force-extension graph.' },
        ],
        notes: [
          {
            heading: 'Fluid Pressure',
            summary: 'Pressure in a liquid depends on depth, density, and g—not container width or shape.',
            formula: {
              label: 'Density, Springs & Pressure',
              expression: 'ρ = m ÷ V    ·    F = kx    ·    P = F ÷ A    ·    Δp = ρgΔh',
              example: 'At 10 m depth in water (ρ = 1000 kg/m³, g = 9.8): Δp = 1000 × 9.8 × 10 = 98,000 Pa (98 kPa).',
            },
            points: [
              'Limit of proportionality: point where F–x graph starts curving (beyond it, Hooke’s law no longer applies).',
              'Sharp knives cut easily because tiny contact area A produces huge pressure P = F ÷ A.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_density_hookes_pressure.svg',
              alt: 'Density formula triangle with float/sink water tank, Hooke law force-extension graph, and solid vs liquid pressure p = rho g h',
              caption: 'Density, Hooke’s Law & Pressure: ρ = m/V, limit of proportionality on F–x graphs, and depth pressure jets.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p1_3', topicId: 'phys_1_3', category: 'Formula', front: 'State the hydrostatic liquid pressure formula.', back: 'Δp = ρ g Δh.' },
        ],
        questions: [
          {
            id: 'q_p1_3', topicId: 'phys_1_3', unitId: 'phys_u1', difficulty: 'Core',
            question: 'A 15 N force stretches a spring by 5 cm within its proportional limit. What force stretches it by 12 cm?',
            options: ['30 N', '36 N', '45 N', '60 N'], correctIndex: 1,
            explanation: 'k = 15/5 = 3 N/cm; F = 3 × 12 = 36 N.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u2',
    number: 2,
    title: 'Energy, Work, Power & Thermal Physics',
    description: 'Kinetic/GPE, work/power/efficiency, kinetic particle model, SHC & thermal transfer.',
    topics: [
      {
        id: 'phys_2_1',
        unitId: 'phys_u2',
        code: 'P2.1',
        title: 'Kinetic Particle Model & Thermal Transfer',
        subtitle: 'Gas pressure P₁V₁ = P₂V₂, conduction, convection, infrared radiation & evaporation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain gas pressure using particle collisions and Boyle’s Law (P₁V₁ = P₂V₂ at constant T).',
          'Explain conduction (metals vs insulators), convection currents, and matte-black vs shiny-silver radiation.',
        ],
        keyTerms: [
          { term: 'Evaporation Cooling', definition: 'Highest-energy molecules escape from the liquid surface, lowering average kinetic energy (temperature).' },
        ],
        notes: [
          {
            heading: 'Vacuum Flask & Radiation',
            summary: 'Matte black surfaces are best emitters AND absorbers of infrared; shiny silver surfaces are poor emitters and good reflectors.',
            comparison: {
              headers: ['Transfer Method', 'Medium & Mechanism', 'Key Application / Prevention'],
              rows: [
                ['Conduction', 'Solids: vibrating atoms + free electrons (metals)', 'Copper pan base; trapped air wool slows conduction'],
                ['Convection', 'Fluids: warm fluid expands, less dense, rises', 'Room heaters, sea breezes; lids trap hot air'],
                ['Radiation (IR)', 'Vacuum OK: electromagnetic waves', 'Solar panels (black); emergency foil blankets (shiny)'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/phys_thermal_transfer.svg',
              alt: 'Three-panel cartoon comparing conduction in solids, convection currents in fluids, and matte black vs shiny silver infrared radiation',
              caption: 'Thermal Transfer: conduction (free electrons), convection (density loop), and radiation (matte black vs shiny silver).',
            },
            formula: {
              label: 'Boyle’s Law (Constant T)',
              expression: 'P₁V₁ = P₂V₂',
              example: '200 kPa × 3.0 m³ = P₂ × 1.5 m³ → P₂ = 400 kPa.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p2_1', topicId: 'phys_2_1', category: 'Application', front: 'Why are solar water heating pipes painted matte black?', back: 'Matte black is the best absorber of infrared thermal radiation.' },
        ],
        questions: [
          {
            id: 'q_p2_1', topicId: 'phys_2_1', unitId: 'phys_u2', difficulty: 'Extended',
            question: 'Gas at 200 kPa occupies 3.0 m³ at constant temperature. It is compressed to 1.5 m³. New pressure?',
            options: ['100 kPa', '300 kPa', '400 kPa', '600 kPa'], correctIndex: 2,
            explanation: 'P₁V₁ = P₂V₂ → 200 × 3.0 = P₂ × 1.5 → P₂ = 400 kPa.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_2_2',
        unitId: 'phys_u2',
        code: 'P2.2',
        title: 'Energy, Work, Power & Efficiency',
        subtitle: 'KE = ½mv², GPE = mgh, Work W = Fd, Power P = W/t & energy resources',
        estimatedMinutes: 15,
        learningObjectives: [
          'Conserve energy across KE ↔ GPE transfers (v = √(2gh)) and calculate mechanical work and power.',
          'Evaluate renewable and non-renewable energy resources (solar, wind, hydro, geothermal, nuclear).',
        ],
        keyTerms: [
          { term: 'Efficiency', definition: '(Useful energy output ÷ Total energy input) × 100%.' },
        ],
        notes: [
          {
            heading: 'Work & Power',
            summary: '1 Watt = 1 Joule per second; remember distance d in W = Fd must be measured parallel to the force.',
            formula: {
              label: 'Mechanical Energy',
              expression: 'KE = ½mv²  |  ΔGPE = mgΔh  |  W = Fd',
              example: 'A 4 kg mass falling 5 m (g = 9.8 N/kg) loses 4 × 9.8 × 5 = 196 J of GPE.',
            },
            diagram: {
              src: '/assets/diagrams/phys_energy_sankey.svg',
              alt: 'Illustrated Sankey diagram showing 100 J input split into 70 J useful and 30 J wasted energy alongside KE, GPE, work, and power formulas',
              caption: 'Sankey Diagram & Efficiency: arrow width shows energy flow, plus KE, GPE, work, and power formulas.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p2_2', topicId: 'phys_2_2', category: 'Formula', front: 'Calculate KE of a 2 kg ball moving at 5 m/s.', back: '½ × 2 × 5² = 25 J.' },
        ],
        questions: [
          {
            id: 'q_p2_2', topicId: 'phys_2_2', unitId: 'phys_u2', difficulty: 'Core',
            question: 'A motor uses 500 J of electrical energy to lift a load by 350 J of GPE. What is its efficiency?',
            options: ['35%', '70%', '85%', '142%'], correctIndex: 1,
            explanation: '(350 / 500) × 100% = 70%.', marks: 1,
          },
        ],
      },
      {
        id: 'phys_2_3',
        unitId: 'phys_u2',
        code: 'P2.3',
        title: 'Specific Heat Capacity & Latent Heat',
        subtitle: 'Q = mcΔT, melting/boiling plateaus & E = Pt electrical heater calorimetry',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate thermal energy ΔE = mcΔT and account for heat losses in experiments.',
          'Explain why temperature stays constant during melting or boiling (energy breaks intermolecular bonds).',
        ],
        keyTerms: [
          { term: 'Specific Heat Capacity (c)', definition: 'Energy needed to raise the temperature of 1 kg of a substance by 1°C (J / kg°C).' },
        ],
        notes: [
          {
            heading: 'Change of State Plateaus',
            summary: 'During melting or boiling, potential energy of particles increases to overcome forces while average kinetic energy (temperature) stays constant.',
            formula: {
              label: 'Specific Heat Capacity',
              expression: 'ΔE = m × c × ΔT    ·    Electrical Heater: E = P × t = I × V × t',
              example: 'Heating 2 kg water (c = 4200) by 15°C: ΔE = 2 × 4200 × 15 = 126,000 J (126 kJ).',
            },
            points: [
              'Evaporation vs Boiling: evaporation occurs at ANY temperature from the surface only; boiling occurs at a fixed boiling point throughout the liquid.',
              'Cooling curve experimental losses: insulate beaker with lagging, add a lid, and stir gently for uniform temperature.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_heating_curve_shc.svg',
              alt: 'Water heating curve from ice to steam highlighting flat melting and boiling plateaus alongside E = mc delta theta and E = mL formula cards',
              caption: 'SHC & Latent Heat: slopes change temperature (mcΔθ), flat plateaus break intermolecular bonds (mL).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p2_3', topicId: 'phys_2_3', category: 'Formula', front: 'Energy needed to heat 2 kg water (c = 4200 J/kg°C) by 15°C?', back: '2 × 4200 × 15 = 126,000 J (126 kJ).' },
        ],
        questions: [
          {
            id: 'q_p2_3', topicId: 'phys_2_3', unitId: 'phys_u2', difficulty: 'Extended',
            question: 'Why does temperature stay constant while ice melts at 0°C?',
            options: [
              'No thermal energy is transferred into the ice until melting finishes',
              'Energy increases potential energy to break bonds, not kinetic energy',
              'Specific heat capacity rises continuously as ice crystals expand',
              'Incoming thermal energy is radiated straight back into the surroundings',
            ], correctIndex: 1,
            explanation: 'Latent heat goes into breaking lattice bonds rather than raising average kinetic energy.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u3',
    number: 3,
    title: 'Waves, Light, Optics & Sound',
    description: 'Wave equation v = fλ, refraction, TIR/optical fibres, thin lenses, EM spectrum & sound.',
    topics: [
      {
        id: 'phys_3_1_w',
        unitId: 'phys_u3',
        code: 'P3.1',
        title: 'Wave Properties, Reflection & Refraction',
        subtitle: 'Transverse vs longitudinal, v = fλ, diffraction, Snell’s Law n = sin i / sin r & TIR',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply v = fλ and f = 1/T and distinguish transverse vs longitudinal waves.',
          'Apply n = sin i / sin r and sin c = 1 / n for total internal reflection in optical fibres.',
        ],
        keyTerms: [
          { term: 'Total Internal Reflection (TIR)', definition: 'Occurs when light travels from higher to lower refractive index at angle i > critical angle c.' },
        ],
        notes: [
          {
            heading: 'Transverse vs Longitudinal Waves & Wave Equation',
            summary:
              'Waves transfer energy and information without transferring matter. Direction of particle oscillation relative to energy transfer separates transverse waves from longitudinal waves.',
            comparison: {
              headers: ['Wave Type', 'Oscillation Direction', 'Examples & Key Regions'],
              rows: [
                [
                  'Transverse',
                  'Perpendicular (90°) to wave direction',
                  'Light, all EM waves, water ripples, waves on a rope — crests & troughs.',
                ],
                [
                  'Longitudinal',
                  'Parallel to wave direction',
                  'Sound waves, ultrasound, P-waves — compressions (high pressure) & rarefactions (low pressure).',
                ],
              ],
            },
            formula: {
              label: 'Wave Speed & Period Formulas',
              expression: 'v = f × λ    and    f = 1 ÷ T',
              example: 'A water wave with frequency 4.0 Hz and wavelength 0.35 m travels at v = 4.0 × 0.35 = 1.4 m/s.',
            },
            diagram: {
              src: '/assets/diagrams/phys_waves_diagram.svg',
              alt: 'Transverse wave labeled with crest, trough, amplitude and wavelength above a longitudinal wave showing compressions, rarefactions, and wavelength',
              caption: 'Transverse vs longitudinal waves — amplitude (A) and wavelength (λ)',
            },
          },
          {
            heading: 'Reflection, Refraction, Snell’s Law & Total Internal Reflection',
            summary:
              'Light entering a denser medium (air → glass) slows down, wavelength decreases, frequency stays constant, and the ray bends towards the normal.',
            points: [
              'Law of Reflection: angle of incidence (i) = angle of reflection (r), both measured from the NORMAL (never from the mirror surface!).',
              'Refractive index: n = sin i ÷ sin r (for light entering from air/vacuum into glass or water).',
              'Critical angle: sin c = 1 ÷ n. When light travels from optically denser → less dense medium AND i > c, Total Internal Reflection (TIR) occurs.',
              'Optical fibres use continuous TIR inside a glass core to transmit internet data and endoscope images with minimal signal loss.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_reflection_refraction.svg',
              alt: 'Cartoon diagram comparing plane mirror reflection (i = r) and light refraction bending through a glass block',
              caption: 'Measure every angle from the dashed normal: light bends toward the normal when entering denser glass.',
            },
            examinerTip:
              'Always draw the dashed normal line at 90° to the boundary first, and measure i, r, and c between the RAY and the NORMAL—not between the ray and the glass surface.',
          },
        ],
        flashcards: [
          { id: 'fc_p3_1w', topicId: 'phys_3_1_w', category: 'Formula', front: 'State the two conditions required for Total Internal Reflection.', back: '1) Light travels from optically denser to less dense medium; 2) Angle of incidence > critical angle.' },
        ],
        questions: [
          {
            id: 'q_p3_1w', topicId: 'phys_3_1_w', unitId: 'phys_u3', difficulty: 'Extended',
            question: 'A wave has frequency 50 Hz and wavelength 0.4 m. What is its wave speed?',
            options: ['12.5 m/s', '20 m/s', '125 m/s', '200 m/s'], correctIndex: 1,
            explanation: 'v = f × λ = 50 × 0.4 = 20 m/s.', marks: 1,
          },
        ],
      },
      {
        id: 'phys_3_2',
        unitId: 'phys_u3',
        code: 'P3.2',
        title: 'Thin Converging Lenses & Dispersion',
        subtitle: 'Ray diagrams, real vs virtual images, magnifying glass & white light spectrum',
        estimatedMinutes: 14,
        learningObjectives: [
          'Draw ray diagrams for object beyond 2F, at 2F, between F and 2F, and closer than F (magnifying glass).',
          'Explain dispersion of white light (red bends least, violet bends most).',
        ],
        keyTerms: [
          { term: 'Virtual Image', definition: 'Image formed where diverging rays appear to originate (upright, cannot be projected on a screen).' },
        ],
        notes: [
          {
            heading: 'Converging Lens Cases',
            summary: 'When u < F, a converging lens forms an upright, magnified, virtual image (used as a magnifying glass).',
            comparison: {
              headers: ['Object Position', 'Image Type & Size', 'Real-Life Use'],
              rows: [
                ['Beyond 2F', 'Real, inverted, diminished', 'Camera / human eye'],
                ['Between F and 2F', 'Real, inverted, magnified', 'Projector'],
                ['Closer than F (u < F)', 'Virtual, upright, magnified', 'Magnifying glass'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/phys_converging_lens.svg',
              alt: 'Ray diagram for a thin converging lens with object beyond 2F beside a glass prism dispersing white light into a rainbow spectrum',
              caption: 'Converging Lens & Dispersion: principal rays locating real inverted images, plus red vs violet bending in a prism.',
            },
            examinerTip: 'Dispersion order through a prism: Red bends LEAST (longest λ, fastest in glass), Violet bends MOST (shortest λ, slowest in glass).',
          },
        ],
        flashcards: [
          { id: 'fc_p3_2', topicId: 'phys_3_2', category: 'Application', front: 'Where must an object be placed for a converging lens to act as a magnifying glass?', back: 'Closer to the lens than one focal length (u < F).' },
        ],
        questions: [
          {
            id: 'q_p3_2', topicId: 'phys_3_2', unitId: 'phys_u3', difficulty: 'Core',
            question: 'Which colour of visible light refracts the LEAST through a glass prism?',
            options: ['Violet', 'Blue', 'Green', 'Red'], correctIndex: 3,
            explanation: 'Red has the longest wavelength and travels fastest in glass, refracting least.', marks: 1,
          },
        ],
      },
      {
        id: 'phys_3_3',
        unitId: 'phys_u3',
        code: 'P3.3',
        title: 'Electromagnetic Spectrum & Sound',
        subtitle: 'Radio→Gamma uses & hazards, speed c = 3.0×10⁸ m/s, echoes & ultrasound',
        estimatedMinutes: 14,
        learningObjectives: [
          'Order the EM spectrum by frequency/wavelength and match uses and dangers.',
          'Relate sound pitch to frequency and loudness to amplitude; calculate echo/sonar distances.',
        ],
        keyTerms: [
          { term: 'Ultrasound', definition: 'Sound waves above 20 kHz human hearing limit, used in medical scanning and non-destructive testing.' },
        ],
        notes: [
          {
            heading: 'Electromagnetic Spectrum: Uses, Hazards & Sound Echoes',
            summary: 'All seven electromagnetic waves are transverse waves that travel through a vacuum at c = 3.0 × 10⁸ m/s. Going from Radio to Gamma, wavelength decreases while frequency and ionising energy increase.',
            comparison: {
              headers: ['EM Region', 'Main Uses', 'Key Hazard'],
              rows: [
                ['Radio & Micro', 'Broadcasting, Wi-Fi, satellites, microwave ovens', 'Microwaves cause internal tissue heating'],
                ['Infrared & Visible', 'Remote controls, thermal cameras, vision, fibre optics', 'Infrared causes skin burns'],
                ['Ultraviolet (UV)', 'Fluorescent lamps, detecting forged banknotes, sterilising water', 'Sunburn, eye damage, skin cancer'],
                ['X-rays & Gamma (γ)', 'Medical imaging, airport security, cancer radiotherapy', 'Ionising — cell mutation & DNA damage'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/phys_em_spectrum.svg',
              alt: 'Illustrated rainbow electromagnetic spectrum from radio waves to gamma rays with icons and hazards',
              caption: 'Electromagnetic spectrum showing changing wavelength, frequency, icons, uses, and hazards.',
            },
            formula: {
              label: 'Wave Speed & Echo Distance Formula',
              expression: 'v = f × λ    ·    Echo depth = (speed × total time) ÷ 2',
              example: 'A boat receives a sonar echo after 0.6 s in water (v = 1500 m/s): depth = (1500 × 0.6) ÷ 2 = 450 m.',
            },
            examinerTip:
              'Common exam trap: Sound is a LONGITUDINAL wave requiring a medium (it cannot travel in a vacuum!). Always divide total echo time by 2 because the sound travels down AND back up.',
          },
        ],
        flashcards: [
          { id: 'fc_p3_3', topicId: 'phys_3_3', category: 'Definition', front: 'What is the speed of all electromagnetic waves in a vacuum?', back: '3.0 × 10⁸ m/s.' },
        ],
        questions: [
          {
            id: 'q_p3_3', topicId: 'phys_3_3', unitId: 'phys_u3', difficulty: 'Core',
            question: 'A sonar pulse returns after 0.6 s in water (speed 1500 m/s). How deep is the seabed?',
            options: ['900 m', '450 m', '2500 m', '1800 m'], correctIndex: 1,
            explanation: 'Depth = (1500 × 0.6) ÷ 2 = 450 m.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u4',
    number: 4,
    title: 'Electricity & Electrical Circuits',
    description: 'Electrostatics, V = IR, I-V curves, series/parallel rules, LDR/thermistors & electrical safety.',
    topics: [
      {
        id: 'phys_3_1',
        unitId: 'phys_u4',
        code: 'P4.1',
        title: 'Charge, Current, Voltage & Resistance',
        subtitle: 'Q = It, E = QV, Ohm’s Law V = IR, wire resistivity & I-V characteristics',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply Q = It, E = QV, and V = IR.',
          'Sketch and explain I-V graphs for ohmic resistor, filament lamp, and diode.',
        ],
        keyTerms: [
          { term: 'Ohm’s Law', definition: 'Current is directly proportional to potential difference across a metallic conductor at constant temperature.' },
        ],
        notes: [
          {
            heading: 'Why a Filament Lamp Curves',
            summary: 'Higher current heats the filament, increasing metal ion lattice vibration and resistance so I rises more slowly than V.',
            formula: {
              label: 'Current, Voltage & Resistance',
              expression: 'I = Q ÷ t    ·    V = E ÷ Q    ·    V = I × R',
              example: '12 V across a 4 Ω resistor gives I = 12 ÷ 4 = 3.0 A.',
            },
            points: [
              'Ohmic resistor: straight line through origin (constant resistance at constant temperature).',
              'Diode: conducts in ONE direction only once threshold voltage (~0.6 V) is reached; infinite resistance in reverse.',
              'Wire resistance: proportional to length (R ∝ L) and inversely proportional to cross-sectional area (R ∝ 1/A).',
            ],
            diagram: {
              src: '/assets/diagrams/phys_iv_graphs_ohms.svg',
              alt: 'I-V characteristic graphs for an ohmic resistor, filament lamp, and diode above Q = It, V = E/Q, and V = IR formula cards',
              caption: 'Ohm’s Law & I–V Graphs: linear resistor, heating filament S-curve, and one-way diode.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p3_1', topicId: 'phys_3_1', category: 'Formula', front: 'Calculate resistance when 12 V drives 3 A.', back: 'R = V/I = 12/3 = 4 Ω.' },
        ],
        questions: [
          {
            id: 'q_p3_1', topicId: 'phys_3_1', unitId: 'phys_u4', difficulty: 'Extended',
            question: 'A 6 Ω and a 12 Ω resistor are connected in parallel. Combined resistance?',
            options: ['18 Ω', '9 Ω', '4 Ω', '2 Ω'], correctIndex: 2,
            explanation: '1/R = 1/6 + 1/12 = 3/12 = 1/4 → R = 4 Ω.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_4_2',
        unitId: 'phys_u4',
        code: 'P4.2',
        title: 'Circuits, Potential Dividers & Sensors',
        subtitle: 'Series vs parallel rules, potential dividers, thermistors (NTC) & LDRs',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply series (same I, V splits) and parallel (same V, I splits) rules.',
          'Design potential divider circuits using LDRs (light ↓ → R ↑) and NTC thermistors (temp ↑ → R ↓).',
        ],
        keyTerms: [
          { term: 'Potential Divider', definition: 'Two series resistors splitting supply voltage in proportion to their resistances: V₁/V₂ = R₁/R₂.' },
        ],
        notes: [
          {
            heading: 'Series vs Parallel Circuits',
            summary:
              'Connect ammeters in SERIES to measure current (I) and voltmeters in PARALLEL across a component to measure potential difference (V).',
            comparison: {
              headers: ['Property', 'Series (Single Loop)', 'Parallel (Multiple Branches)'],
              rows: [
                [
                  'Current (I)',
                  'Identical everywhere: Iₜ = I₁ = I₂',
                  'Splits at junctions: Iₜ = I₁ + I₂',
                ],
                [
                  'Voltage (V)',
                  'Shared across components: Vₜ = V₁ + V₂',
                  'Full supply voltage across each branch: Vₜ = V₁ = V₂',
                ],
                [
                  'Combined Resistance',
                  'Rₜ = R₁ + R₂ (increases as resistors added)',
                  '1/Rₜ = 1/R₁ + 1/R₂ (always less than smallest branch R)',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/phys_circuits_diagram.svg',
              alt: 'Standard IEC circuit schematics comparing series circuit with ammeter and two resistors against parallel circuit with junction branches and voltmeter',
              caption: 'Series vs parallel circuits — standard symbols and current/voltage laws',
            },
          },
          {
            heading: 'Potential Dividers, LDRs & NTC Thermistors',
            summary:
              'In a series potential divider, a larger resistance takes a proportionally larger share of the total supply voltage.',
            points: [
              'LDR (Light-Dependent Resistor): Bright light → resistance DECREASES (used in automatic street lamps turning ON in the dark).',
              'NTC Thermistor: Temperature UP → resistance DECREASES (used in thermostats, incubators, and fire alarms).',
              'Voltage divider formula: V_out = V_in × [ R₂ ÷ (R₁ + R₂) ].',
            ],
            examinerTip:
              'If asked why household lamps are wired in parallel: (1) each lamp receives the full mains voltage and shines at normal brightness, (2) each can be switched independently, and (3) if one filament breaks, the others stay on.',
          },
        ],
        flashcards: [
          { id: 'fc_p4_2', topicId: 'phys_4_2', category: 'Application', front: 'What happens to the resistance of an LDR when light intensity increases?', back: 'Its resistance decreases.' },
        ],
        questions: [
          {
            id: 'q_p4_2', topicId: 'phys_4_2', unitId: 'phys_u4', difficulty: 'Extended',
            question: 'A 12 V supply feeds a 4 Ω and 8 Ω resistor in series. Potential difference across the 8 Ω resistor?',
            options: ['4 V', '6 V', '8 V', '12 V'], correctIndex: 2,
            explanation: '8 / (4+8) × 12 V = 8 V.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_4_3',
        unitId: 'phys_u4',
        code: 'P4.3',
        title: 'Electrical Power, Energy & Mains Safety',
        subtitle: 'P = IV = I²R, E = IVt, kWh billing, fuses, circuit breakers & earthing',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate P = IV, E = IVt, and electricity cost in kWh.',
          'Explain live/neutral/earth wires, double insulation, and choosing fuse ratings just above normal current.',
        ],
        keyTerms: [
          { term: 'Earthing', definition: 'Low-resistance path from metal casing to ground so a live fault surges current and melts the fuse immediately.' },
        ],
        notes: [
          {
            heading: 'Fuse Placement Rule',
            summary: 'Always place switches and fuses on the LIVE wire so opening/blowing disconnects the high-voltage supply from the appliance.',
            formula: {
              label: 'Electrical Power & Energy',
              expression: 'P = I × V = I²R = V² ÷ R    ·    E = I × V × t',
              example: 'A 2.0 kW kettle running for 3 h uses 6 kWh; at $0.25/kWh = $1.50.',
            },
            points: [
              'Wire colours: Live (brown, high voltage), Neutral (blue, completes circuit ~0 V), Earth (green/yellow, safety ground).',
              'Double-insulated appliances have plastic outer casings and need NO earth wire.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_mains_plug_safety.svg',
              alt: 'Colour-coded UK 3-pin mains plug wiring diagram paired with fuse, earth wire, circuit breaker, double insulation, and electrical power formulas',
              caption: 'Mains Plug & Safety: neutral (blue left), live (brown right + fuse), earth (green/yellow top), and P = IV / kWh cost.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p4_3', topicId: 'phys_4_3', category: 'Application', front: 'A kettle draws 8.5 A normally. Which standard fuse should be fitted: 3 A, 5 A, or 13 A?', back: '13 A (closest standard rating safely above 8.5 A).' },
        ],
        questions: [
          {
            id: 'q_p4_3', topicId: 'phys_4_3', unitId: 'phys_u4', difficulty: 'Core',
            question: 'A 2.0 kW heater runs for 3 hours at $0.25 per kWh. Total cost?',
            options: ['$0.75', '$1.50', '$3.00', '$6.00'], correctIndex: 1,
            explanation: '2.0 kW × 3 h = 6 kWh; 6 × $0.25 = $1.50.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u5',
    number: 5,
    title: 'Magnetism & Electromagnetism',
    description: 'Magnetic fields, electromagnets, DC motor effect, electromagnetic induction & transformers.',
    topics: [
      {
        id: 'phys_5_1',
        unitId: 'phys_u5',
        code: 'P5.1',
        title: 'Magnetic Fields & The Motor Effect',
        subtitle: 'Field lines N→S, solenoid, Fleming’s Left-Hand Rule & DC motor split-ring commutator',
        estimatedMinutes: 15,
        learningObjectives: [
          'Use Fleming’s Left-Hand Rule to find force direction on a current-carrying wire.',
          'Explain the role of the split-ring commutator in reversing current every half-turn in a DC motor.',
        ],
        keyTerms: [
          { term: 'Split-Ring Commutator', definition: 'Reverses current direction in the motor coil every half-revolution to keep rotation in one direction.' },
        ],
        notes: [
          {
            heading: 'Fleming’s Left-Hand Rule',
            summary: 'Thumb = Motion/Force, First finger = Magnetic Field (N→S), Second finger = Conventional Current (+→−).',
            points: [
              'Ways to strengthen an electromagnet: (1) more turns on the coil, (2) higher current, (3) soft iron core (magnetises & demagnetises instantly!).',
              'DC motor coil keeps turning in the same direction because the split-ring commutator swaps brush contacts every half-revolution (180°).',
              'Increase DC motor speed/force: stronger magnet, larger current, or more turns on the coil.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_motor_effect_flhr.svg',
              alt: 'Bar magnet N to S field lines, Fleming Left-Hand Rule orthogonal vector guide, and DC motor split-ring commutator summary',
              caption: 'Magnetic Fields & Motor Effect: N → S field lines, FLHR (Force–Field–Current), and split-ring commutator.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p5_1', topicId: 'phys_5_1', category: 'Application', front: 'Why are electromagnet cores made of soft iron rather than steel?', back: 'Soft iron magnetises strongly when current flows and demagnetises immediately when switched off.' },
        ],
        questions: [
          {
            id: 'q_p5_1', topicId: 'phys_5_1', unitId: 'phys_u5', difficulty: 'Core',
            question: 'What reverses coil current every 180° in a DC electric motor?',
            options: ['Slip rings', 'Split-ring commutator', 'Soft iron core', 'Transformer coil'], correctIndex: 1,
            explanation: 'Split-ring commutators swap brush contacts every half turn.', marks: 1,
          },
        ],
      },
      {
        id: 'phys_5_2',
        unitId: 'phys_u5',
        code: 'P5.2',
        title: 'Electromagnetic Induction & Transformers',
        subtitle: 'Cutting field lines, Lenz’s Law, AC generator slip rings, Vp/Vs = Np/Ns & P_loss = I²R',
        estimatedMinutes: 16,
        learningObjectives: [
          'Explain induced EMF when a conductor cuts magnetic flux lines and apply Lenz’s Law.',
          'Solve transformer ratio problems Vp/Vs = Np/Ns and VpIp = VsIs (100% efficient).',
          'Explain why grid transmission uses high voltage (low I cuts I²R heating loss).',
        ],
        keyTerms: [
          { term: 'Transformer Equation', definition: 'Vp / Vs = Np / Ns; step-up transformers have Ns > Np.' },
        ],
        notes: [
          {
            heading: 'Why High-Voltage Power Lines Save Energy',
            summary: 'For constant power P = IV, stepping voltage UP reduces current I in cables, slashing resistive heating P_loss = I²R.',
            formula: {
              label: 'Transformer Ratio Equations',
              expression: 'Vₚ ÷ Vₛ = Nₚ ÷ Nₛ    ·    VₚIₚ = VₛIₛ (100% efficient)',
              example: '400 primary turns at 240 V, 50 secondary turns → Vₛ = 240 × (50/400) = 30 V (step-down).',
            },
            points: [
              'Transformers need AC so the changing magnetic flux in the soft iron core continuously cuts the secondary coil and induces an EMF.',
              'AC generators use slip rings (output reverses every half turn); DC motors use split-ring commutators.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_transformer_induction.svg',
              alt: 'Step-up transformer soft iron core diagram showing coil turns ratio, National Grid high-voltage I squared R loss reduction, and EM induction tips',
              caption: 'Transformers & EM Induction: turns ratio, why high-voltage cables cut I²R losses, and inducing larger e.m.f.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p5_2', topicId: 'phys_5_2', category: 'Formula', front: 'A transformer has 400 primary turns at 240 V and 50 secondary turns. Output voltage?', back: 'Vs = 240 × (50 / 400) = 30 V.' },
        ],
        questions: [
          {
            id: 'q_p5_2', topicId: 'phys_5_2', unitId: 'phys_u5', difficulty: 'Extended',
            question: 'Why must transformers operate on alternating current (AC) rather than steady DC?',
            options: [
              'Steady DC generates excessive eddy currents that melt copper coils',
              'A continuously changing magnetic flux is needed to induce secondary EMF',
              'AC electrons travel through the soft-iron core faster than DC electrons',
              'Steady DC cannot produce a magnetic field inside a laminated iron core',
            ], correctIndex: 1,
            explanation: 'Steady DC creates a static magnetic field with zero flux change, inducing zero voltage.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u6',
    number: 6,
    title: 'Nuclear & Space Physics',
    description: 'Atomic nucleus, alpha/beta/gamma decay, half-life, fission/fusion, orbits, stars & Big Bang redshift.',
    topics: [
      {
        id: 'phys_4_1',
        unitId: 'phys_u6',
        code: 'P6.1',
        title: 'Radioactivity, Half-Life & Nuclear Energy',
        subtitle: 'Alpha scattering, α/β/γ ionising/penetration, decay equations & half-life curves',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare α, β, and γ radiation by charge, mass, penetration, and ionising ability.',
          'Balance nuclear equations and calculate half-life after subtracting background radiation.',
        ],
        keyTerms: [
          { term: 'Half-Life', definition: 'Average time for half the unstable nuclei in a sample to decay (or corrected count rate to halve).' },
        ],
        notes: [
          {
            heading: 'Background Subtraction Rule',
            summary: 'Always subtract background count rate BEFORE halving, then add background back if asked for the final detector reading.',
            comparison: {
              headers: ['Radiation', 'Nature & Charge', 'Penetration / Ionising'],
              rows: [
                ['Alpha (α)', 'He nucleus (2p + 2n), +2', 'Stopped by paper · MOST ionising'],
                ['Beta (β⁻)', 'Fast electron, −1', 'Stopped by few mm Al · Medium ionising'],
                ['Gamma (γ)', 'EM wave, 0 charge/mass', 'Reduced by thick lead/concrete · LEAST ionising'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/phys_radioactivity_halflife.svg',
              alt: 'Alpha, beta, and gamma penetration through paper, aluminium, and lead beside an exponential half-life decay curve and fission vs fusion summary',
              caption: 'Radioactivity & Half-Life: ionising power vs penetration, exponential halving curve, and decay equations.',
            },
            examinerTip: 'Nuclear equations must balance BOTH top numbers (mass number A) AND bottom numbers (proton/atomic number Z)!',
          },
        ],
        flashcards: [
          { id: 'fc_p4_1', topicId: 'phys_4_1', category: 'Application', front: 'What changes happen to mass number A and atomic number Z during beta-minus (β⁻) decay?', back: 'A stays unchanged; Z increases by +1 (neutron turns into proton + electron).' },
        ],
        questions: [
          {
            id: 'q_p4_1', topicId: 'phys_4_1', unitId: 'phys_u6', difficulty: 'Extended',
            question: 'Corrected count rate drops from 320 cpm to 40 cpm in 18 minutes. What is the half-life?',
            options: ['3 minutes', '6 minutes', '9 minutes', '4.5 minutes'], correctIndex: 1,
            explanation: '320 → 160 → 80 → 40 is 3 half-lives; 18 ÷ 3 = 6 minutes.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_6_2',
        unitId: 'phys_u6',
        code: 'P6.2',
        title: 'Space Physics & The Expanding Universe',
        subtitle: 'Orbital speed v = 2πr/T, stellar life cycle, redshift & Cosmic Microwave Background (CMBR)',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate orbital speed v = 2πr / T and recall planet/comet/moon orbit shapes.',
          'Trace stellar evolution (nebula → protostar → main sequence → red giant/supergiant → white dwarf/neutron star/black hole).',
          'Explain cosmological redshift and CMBR as evidence for the Big Bang and Hubble’s Law.',
        ],
        keyTerms: [
          { term: 'Redshift', definition: 'Increase in observed wavelength of light from distant galaxies moving away, proving space is expanding.' },
          { term: 'Hubble Constant H₀', definition: 'H₀ = v / d ≈ 2.2 × 10⁻¹⁸ s⁻¹; 1 / H₀ estimates the age of the Universe.' },
        ],
        notes: [
          {
            heading: 'Big Bang Evidence',
            summary: 'Two key pillars: 1) Redshift of distant galaxies (further galaxies recede faster), 2) Uniform CMBR microwave echo across the entire sky.',
            formula: {
              label: 'Orbital Speed & Hubble’s Law',
              expression: 'v = 2πr ÷ T    ·    v = H₀d    ·    Age ≈ 1 ÷ H₀',
              example: 'If orbital radius r = 7.0 × 10⁶ m and period T = 5600 s: v = 2π(7.0×10⁶)/5600 ≈ 7850 m/s.',
            },
            points: [
              'Sun-sized star: Nebula → Protostar → Main Sequence → Red Giant → Planetary Nebula → White Dwarf.',
              'Massive star (>8× Sun): Main Sequence → Red Supergiant → Supernova → Neutron Star or Black Hole.',
            ],
            diagram: {
              src: '/assets/diagrams/phys_space_star_lifecycle.svg',
              alt: 'Star life cycle branching diagram for Sun-like and massive stars above spectral redshift lines and Big Bang CMBR evidence cards',
              caption: 'Star Life Cycle & Redshift: nebula to white dwarf vs supernova/black hole, plus evidence for the Big Bang.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p6_2', topicId: 'phys_6_2', category: 'Definition', front: 'What do the two pieces of Big Bang evidence (Redshift & CMBR) show?', back: 'Redshift shows galaxies are moving apart (expansion); CMBR is cooled residual thermal radiation from an early hot dense universe.' },
        ],
        questions: [
          {
            id: 'q_p6_2', topicId: 'phys_6_2', unitId: 'phys_u6', difficulty: 'Extended',
            question: 'What does a larger redshift from a distant galaxy indicate?',
            options: [
              'The galaxy has a lower surface temperature and emits dimmer light',
              'The galaxy is receding faster and lies farther away from Earth',
              'The galaxy is contracting rapidly under its own inward gravity',
              'The galaxy is moving toward Earth at a higher orbital velocity',
            ], correctIndex: 1,
            explanation: 'By Hubble’s Law v = H₀d, faster recession produces greater wavelength redshift.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const COMBINED_SCIENCE_UNITS: SyllabusUnit[] = [
  {
    id: 'csc_u1',
    number: 1,
    title: 'Biology B1–B4: Cells, Enzymes & Plant Nutrition',
    description: 'Cells, membrane transport, food tests, enzyme action & photosynthesis.',
    topics: [
      {
        id: 'csc_1_1',
        unitId: 'csc_u1',
        code: 'CS-B1',
        title: 'Cells, Osmosis & Biological Molecules',
        subtitle: 'Cell organelles, diffusion/osmosis, food tests & enzyme temperature/pH curves',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare plant and animal cells and apply magnification I = A × M.',
          'Explain diffusion, osmosis, food tests, and enzyme denaturation.',
        ],
        keyTerms: [
          { term: 'Turgid Cell', definition: 'Plant cell swollen with water pushing against its inelastic cell wall.' },
        ],
        notes: [
          {
            heading: 'Animal vs Plant Cells, Food Tests & Enzymes',
            summary: 'Plant cells contain every organelle found in animal cells plus three extras: cellulose cell wall, chloroplasts, and a large permanent vacuole. Enzymes are biological catalysts whose active site is complementary to one substrate.',
            comparison: {
              headers: ['Nutrient / Test', 'Reagent & Method', 'Positive Colour Change'],
              rows: [
                ['Starch', 'Iodine solution (room temp)', 'Orange-brown → Blue-black'],
                ['Reducing sugar', 'Benedict’s solution + heat (80°C)', 'Blue → Green → Yellow → Brick-red'],
                ['Protein', 'Biuret reagent (KOH + CuSO₄)', 'Blue → Lilac / Purple'],
                ['Lipids (Fats)', 'Ethanol then shake with cold water', 'Clear → Milky white emulsion'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bio_cell_structure.svg',
              alt: 'Illustrated comparison of animal cell and plant cell organelles',
              caption: 'Core Combined Science cell diagram: compare plant-only structures against animal cells.',
            },
            points: [
              'Amylase digests starch → maltose; protease digests protein → amino acids; lipase digests fats → fatty acids + glycerol.',
              'Above optimum temperature, hydrogen bonds break and the enzyme active site changes shape (denatures)—the substrate can no longer bind.',
            ],
            examinerTip:
              'Never write that enzymes are "killed" by heat—they are protein molecules, not living cells! Always use the word "denatured" and mention the active site shape.',
          },
        ],
        flashcards: [
          { id: 'fc_csc1_1', topicId: 'csc_1_1', category: 'Application', front: 'What happens to an enzyme above its optimum temperature?', back: 'Its active site changes shape (denatures) and can no longer bind substrate.' },
        ],
        questions: [
          {
            id: 'q_csc1_1', topicId: 'csc_1_1', unitId: 'csc_u1', difficulty: 'Core',
            question: 'Which reagent turns blue-black with starch?',
            options: ['Biuret', 'Iodine solution', 'Benedict’s', 'Ethanol'], correctIndex: 1,
            explanation: 'Iodine tests for starch (orange-brown → blue-black).', marks: 1,
          },
        ],
      },
      {
        id: 'csc_1_2',
        unitId: 'csc_u1',
        code: 'CS-B2',
        title: 'Photosynthesis & Human Digestion',
        subtitle: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, leaf adaptations & small intestine villi',
        estimatedMinutes: 14,
        learningObjectives: [
          'State photosynthesis word/symbol equations and limiting factors.',
          'Explain villi adaptations for nutrient absorption.',
        ],
        keyTerms: [
          { term: 'Stomata', definition: 'Leaf pores controlled by guard cells allowing CO₂ in and O₂/water vapour out.' },
        ],
        notes: [
          {
            heading: 'Limiting Factors',
            summary: 'Increasing light intensity speeds up photosynthesis until CO₂ or temperature becomes limiting.',
            formula: {
              label: 'Photosynthesis Balanced Equation',
              expression: '6CO₂ + 6H₂O —(light + chlorophyll)→ C₆H₁₂O₆ + 6O₂',
              example: 'At night, light intensity is zero so plants only respire (release CO₂, absorb O₂).',
            },
            points: [
              'Palisade mesophyll: tall cells packed with chloroplasts near upper surface for max light.',
              'Small intestine villi adaptations: huge surface area, thin 1-cell epithelium, rich capillary network + lacteal for fats.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc1_2', topicId: 'csc_1_2', category: 'Definition', front: 'Give the word equation for photosynthesis.', back: 'Carbon dioxide + water → glucose + oxygen (using light and chlorophyll).' },
        ],
        questions: [
          {
            id: 'q_csc1_2', topicId: 'csc_1_2', unitId: 'csc_u1', difficulty: 'Core',
            question: 'Where does most photosynthesis occur in a leaf?',
            options: ['Waxy cuticle', 'Palisade mesophyll', 'Xylem', 'Root hair'], correctIndex: 1,
            explanation: 'Palisade mesophyll cells contain dense chloroplasts near the top surface.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u2',
    number: 2,
    title: 'Biology B5–B10: Transport, Respiration & Ecology',
    description: 'Xylem/phloem, heart, lungs, respiration, reproduction & food webs.',
    topics: [
      {
        id: 'csc_2_1_b',
        unitId: 'csc_u2',
        code: 'CS-B3',
        title: 'Transport, Gas Exchange & Respiration',
        subtitle: 'Transpiration, heart/blood vessels, alveoli & aerobic vs anaerobic respiration',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare arteries, veins, capillaries and trace oxygenated/deoxygenated blood.',
          'Contrast aerobic respiration with lactic acid anaerobic respiration.',
        ],
        keyTerms: [
          { term: 'Aerobic Respiration', definition: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O releasing large amounts of energy in mitochondria.' },
        ],
        notes: [
          {
            heading: 'Plant vs Animal Transport',
            summary: 'Xylem carries water upward; phloem carries sucrose; arteries carry blood away from the heart at high pressure.',
            comparison: {
              headers: ['Vessel', 'Wall & Lumen', 'Pressure & Valves'],
              rows: [
                ['Artery', 'Thick muscular elastic wall, narrow lumen', 'High pressure, no valves (away from heart)'],
                ['Vein', 'Thin wall, wide lumen', 'Low pressure, one-way valves (to heart)'],
                ['Capillary', '1-cell thick permeable wall', 'Exchange of O₂, glucose & CO₂'],
              ],
            },
            points: [
              'Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (much energy). Anaerobic in muscle: glucose → lactic acid (less energy, causes oxygen debt).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc2_1b', topicId: 'csc_2_1_b', category: 'Definition', front: 'Which blood cells carry oxygen via haemoglobin?', back: 'Red blood cells.' },
        ],
        questions: [
          {
            id: 'q_csc2_1b', topicId: 'csc_2_1_b', unitId: 'csc_u2', difficulty: 'Core',
            question: 'Which blood vessel has valves to prevent backflow at low pressure?',
            options: ['Artery', 'Vein', 'Capillary', 'Aorta'], correctIndex: 1,
            explanation: 'Veins contain one-way valves.', marks: 1,
          },
        ],
      },
      {
        id: 'csc_2_2_b',
        unitId: 'csc_u2',
        code: 'CS-B4',
        title: 'Coordination, Reproduction & Ecosystems',
        subtitle: 'Reflex arc, adrenaline, flower pollination, food chains & carbon cycle',
        estimatedMinutes: 14,
        learningObjectives: [
          'Trace reflex arcs and explain adrenaline fight-or-flight effects.',
          'Describe pollination, human fertilisation, and carbon cycle transfers.',
        ],
        keyTerms: [
          { term: 'Trophic Level', definition: 'Feeding position in a food chain (producer → primary consumer → secondary consumer).' },
        ],
        notes: [
          {
            heading: 'Energy Loss in Food Chains',
            summary: 'Only ~10% of energy passes up each trophic level due to respiration, movement, and heat loss.',
            points: [
              'Reflex arc path: Stimulus → Receptor → Sensory neurone → Relay neurone (CNS) → Motor neurone → Effector (fast, automatic, protective).',
              'Insect-pollinated flowers: bright petals, scent, sticky pollen; Wind-pollinated: feathery stigmas, light smooth pollen, no nectar.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc2_2b', topicId: 'csc_2_2_b', category: 'Application', front: 'How does adrenaline prepare the body for action?', back: 'Increases heart rate and breathing rate, and converts glycogen to glucose for muscles.' },
        ],
        questions: [
          {
            id: 'q_csc2_2b', topicId: 'csc_2_2_b', unitId: 'csc_u2', difficulty: 'Core',
            question: 'Which process removes carbon dioxide from the atmosphere in the carbon cycle?',
            options: ['Respiration', 'Combustion', 'Photosynthesis', 'Decomposition'], correctIndex: 2,
            explanation: 'Producers absorb CO₂ during photosynthesis.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u3',
    number: 3,
    title: 'Chemistry C1–C6: Matter, Bonding & Reactions',
    description: 'States of matter, bonding, moles, electrolysis, energetics & rates.',
    topics: [
      {
        id: 'csc_2_1',
        unitId: 'csc_u3',
        code: 'CS-C1',
        title: 'Atoms, Bonding & Stoichiometry',
        subtitle: 'Atomic structure, ionic vs covalent lattices, equations & relative formula mass Mr',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain ionic vs covalent bonding and calculate Mr and moles.',
        ],
        keyTerms: [
          { term: 'Covalent Bond', definition: 'Shared pair of electrons between non-metal atoms.' },
        ],
        notes: [
          {
            heading: 'Balancing Equations',
            summary: 'Never change subscript formulas when balancing; adjust coefficients in front of formulas.',
            comparison: {
              headers: ['Bond Type', 'Particles & Electrons', 'Typical Properties'],
              rows: [
                ['Ionic', 'Metal → Non-metal electron transfer (ions)', 'High m.p., conducts when molten/aqueous'],
                ['Covalent (simple)', 'Shared electron pairs (non-metals)', 'Low m.p., does not conduct electricity'],
                ['Metallic', 'Positive ions + sea of delocalised e⁻', 'Malleable, conducts electricity as solid'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_csc2_1', topicId: 'csc_2_1', category: 'Formula', front: 'What is the charge on Group II ions such as Mg and Ca?', back: '2+ (lose two outer electrons).' },
        ],
        questions: [
          {
            id: 'q_csc2_1', topicId: 'csc_2_1', unitId: 'csc_u3', difficulty: 'Core',
            question: 'What type of bonding occurs between magnesium and oxygen in MgO?',
            options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'], correctIndex: 1,
            explanation: 'Metal + non-metal transfers electrons to form Mg²⁺ and O²⁻ ions.', marks: 1,
          },
        ],
      },
      {
        id: 'csc_3_2_c',
        unitId: 'csc_u3',
        code: 'CS-C2',
        title: 'Electrolysis, Energetics & Rates',
        subtitle: 'Molten/aqueous electrolysis, exo/endo reactions & collision theory rates',
        estimatedMinutes: 14,
        learningObjectives: [
          'Predict electrodes products and explain exothermic/endothermic profiles and reaction rates.',
        ],
        keyTerms: [
          { term: 'Exothermic', definition: 'Transfers heat energy to surroundings, causing temperature to rise.' },
        ],
        notes: [
          {
            heading: 'Rates Summary',
            summary: 'Higher concentration, smaller pieces (larger surface area), higher temperature, and catalysts all increase reaction rate.',
            points: [
              'Electrolysis: OIL RIG — Oxidation (loss of e⁻) at Anode (+); Reduction (gain of e⁻) at Cathode (−).',
              'Collision theory: faster rate occurs when there are MORE frequent successful collisions with energy ≥ activation energy.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc3_2c', topicId: 'csc_3_2_c', category: 'Definition', front: 'Which electrode attracts positive metal ions?', back: 'The negative cathode.' },
        ],
        questions: [
          {
            id: 'q_csc3_2c', topicId: 'csc_3_2_c', unitId: 'csc_u3', difficulty: 'Core',
            question: 'Which change increases reaction rate without being used up?',
            options: ['Lowering temperature', 'Adding a catalyst', 'Diluting the acid', 'Using larger marble chips'], correctIndex: 1,
            explanation: 'Catalysts lower activation energy without being consumed.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u4',
    number: 4,
    title: 'Chemistry C7–C12: Acids, Metals, Air & Organics',
    description: 'Acids/salts, Periodic Table, metal extraction, environment & hydrocarbons.',
    topics: [
      {
        id: 'csc_4_1_c',
        unitId: 'csc_u4',
        code: 'CS-C3',
        title: 'Acids, Bases, Periodic Table & Metals',
        subtitle: 'pH scale, neutralisation, Group I/VII trends & blast furnace iron extraction',
        estimatedMinutes: 15,
        learningObjectives: [
          'Write acid + base/carbonate/metal reactions and predict Group I/VII reactivity.',
        ],
        keyTerms: [
          { term: 'Neutralisation', definition: 'H⁺(aq) + OH⁻(aq) → H₂O(l).' },
        ],
        notes: [
          {
            heading: 'Gas Tests',
            summary: 'H₂ burns with a squeaky pop; CO₂ turns limewater milky; O₂ relights a glowing splint.',
            points: [
              'Acid + Metal → Salt + Hydrogen; Acid + Base → Salt + Water; Acid + Carbonate → Salt + Water + CO₂.',
              'Group I metals get MORE reactive down the group (outer e⁻ further from nucleus); Group VII halogens get LESS reactive down the group.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc4_1c', topicId: 'csc_4_1_c', category: 'Application', front: 'Products of acid + metal carbonate?', back: 'Salt + Water + Carbon Dioxide.' },
        ],
        questions: [
          {
            id: 'q_csc4_1c', topicId: 'csc_4_1_c', unitId: 'csc_u4', difficulty: 'Core',
            question: 'Which gas pops with a lighted splint?',
            options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'], correctIndex: 2,
            explanation: 'Hydrogen reacts explosively with oxygen in air giving a squeaky pop.', marks: 1,
          },
        ],
      },
      {
        id: 'csc_4_2_c',
        unitId: 'csc_u4',
        code: 'CS-C4',
        title: 'Air, Water & Organic Fuels',
        subtitle: 'Atmospheric gases, greenhouse effect, fractional distillation, alkanes & alkenes',
        estimatedMinutes: 14,
        learningObjectives: [
          'Describe fractional distillation of petroleum and test alkanes vs alkenes with bromine water.',
        ],
        keyTerms: [
          { term: 'Unsaturated Hydrocarbon', definition: 'Alkene containing a C=C double bond that decolourises bromine water.' },
        ],
        notes: [
          {
            heading: 'Air Composition, Greenhouse Gases & Organic Fuels',
            summary: 'Clean dry air: ~78% N₂, 21% O₂, 0.9% Ar, 0.04% CO₂. Fractional distillation separates crude oil by boiling point (short chains rise to the cool top; long viscous chains leave at the hot bottom).',
            comparison: {
              headers: ['Hydrocarbon Family', 'Bond & Formula', 'Bromine Water Test'],
              rows: [
                ['Alkanes (saturated)', 'Single C–C only · CₙH₂ₙ₊₂', 'Stays orange-brown (no reaction)'],
                ['Alkenes (unsaturated)', 'Contains C=C double bond · CₙH₂ₙ', 'Turns orange-brown → colourless'],
                ['Complete Combustion', 'Plenty of O₂ available', 'Produces CO₂ + H₂O (not toxic CO)'],
              ],
            },
            examinerTip: 'Never forget: greenhouse gases like CO₂ and methane trap outgoing infrared radiation—say "absorbs and re-emits infrared radiation", NOT "traps UV light".',
          },
        ],
        flashcards: [
          { id: 'fc_csc4_2c', topicId: 'csc_4_2_c', category: 'Definition', front: 'Percentage of nitrogen and oxygen in clean dry air?', back: '78% nitrogen and 21% oxygen.' },
        ],
        questions: [
          {
            id: 'q_csc4_2c', topicId: 'csc_4_2_c', unitId: 'csc_u4', difficulty: 'Core',
            question: 'Which fraction of crude oil has the lowest boiling point and leaves at the top of the column?',
            options: ['Bitumen', 'Diesel', 'Refinery gas', 'Kerosene'], correctIndex: 2,
            explanation: 'Shortest-chain hydrocarbons condense at the coolest top of the column.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u5',
    number: 5,
    title: 'Physics P1–P3: Motion, Energy, Thermal & Waves',
    description: 'Speed/acceleration, forces, energy conservation, thermal physics, waves & light.',
    topics: [
      {
        id: 'csc_3_1',
        unitId: 'csc_u5',
        code: 'CS-P1',
        title: 'Motion, Forces, Energy & Thermal Physics',
        subtitle: 'Speed-time graphs, W = Fd, KE/GPE, density ρ = m/V & conduction/convection/radiation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate speed, acceleration, density, work, and power; explain thermal transfer methods.',
        ],
        keyTerms: [
          { term: 'Convection', definition: 'Heat transfer in fluids where warmer, less dense fluid rises and cooler, denser fluid sinks.' },
        ],
        notes: [
          {
            heading: 'Core Mechanics Formulas',
            summary: 'v = d/t, ρ = m/V, W = Fd, P = E/t, KE = ½mv², GPE = mgh.',
            points: [
              'Conduction = solids (metals best); Convection = fluids (hot rises, cool sinks); Radiation = infrared waves (works in vacuum; matte black absorbs/emits best).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc3_1', topicId: 'csc_3_1', category: 'Formula', front: 'Formula for electrical/mechanical power?', back: 'P = Energy transferred ÷ time (or P = IV).' },
        ],
        questions: [
          {
            id: 'q_csc3_1', topicId: 'csc_3_1', unitId: 'csc_u5', difficulty: 'Core',
            question: 'A block has mass 240 g and volume 80 cm³. What is its density?',
            options: ['0.33 g/cm³', '3.0 g/cm³', '160 g/cm³', '19200 g/cm³'], correctIndex: 1,
            explanation: 'ρ = m/V = 240 / 80 = 3.0 g/cm³.', marks: 1,
          },
        ],
      },
      {
        id: 'csc_5_2_p',
        unitId: 'csc_u5',
        code: 'CS-P2',
        title: 'Waves, Optics, EM Spectrum & Sound',
        subtitle: 'v = fλ, reflection, refraction, converging lenses, EM spectrum & sound echoes',
        estimatedMinutes: 14,
        learningObjectives: [
          'Apply v = fλ and recall EM spectrum uses from radio waves to gamma rays.',
        ],
        keyTerms: [
          { term: 'Refraction', definition: 'Change in wave direction caused by a change in speed when crossing a boundary.' },
        ],
        notes: [
          {
            heading: 'Wave Speed Equation & EM Spectrum',
            summary: 'v = fλ works for both water/sound waves and electromagnetic waves. All EM waves travel at 3.0 × 10⁸ m/s in a vacuum, ordered from longest wavelength (radio) to shortest (gamma).',
            formula: {
              label: 'Wave Speed Relationship',
              expression: 'v = f × λ    (m/s = Hz × m)',
              example: 'A 500 Hz sound wave with λ = 0.68 m travels at v = 500 × 0.68 = 340 m/s.',
            },
            points: [
              'Transverse waves (light, EM, water ripples): oscillations are perpendicular to energy transfer; longitudinal (sound): parallel compressions & rarefactions.',
              'Sound echoes: remember the pulse travels THERE AND BACK, so divide total distance or time by 2 (d = v × t ÷ 2).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc5_2p', topicId: 'csc_5_2_p', category: 'Definition', front: 'Which EM radiation has the shortest wavelength and highest frequency?', back: 'Gamma rays.' },
        ],
        questions: [
          {
            id: 'q_csc5_2p', topicId: 'csc_5_2_p', unitId: 'csc_u5', difficulty: 'Core',
            question: 'Which quantity increases when a sound becomes higher in pitch?',
            options: ['Amplitude', 'Wavelength', 'Frequency', 'Speed'], correctIndex: 2,
            explanation: 'Higher frequency produces a higher pitch; larger amplitude makes it louder.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u6',
    number: 6,
    title: 'Physics P4–P6: Electricity, Nuclear & Space',
    description: 'Circuits, V = IR, mains safety, radioactivity, half-life & solar system.',
    topics: [
      {
        id: 'csc_6_1_p',
        unitId: 'csc_u6',
        code: 'CS-P3',
        title: 'Electricity, Circuits & Safety',
        subtitle: 'V = IR, series/parallel resistance, P = IV, fuses & earthing',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate resistance, power, and energy in series and parallel circuits.',
        ],
        keyTerms: [
          { term: 'Fuse', definition: 'Thin wire in the live lead that melts to break the circuit if current exceeds a safe rating.' },
        ],
        notes: [
          {
            heading: 'Series vs Parallel Circuits',
            summary: 'Series: R_total = R₁ + R₂ (current same everywhere). Parallel: voltage same across branches, current splits.',
            formula: {
              label: 'Core Circuit Equations',
              expression: 'V = I × R    ·    P = I × V    ·    E = P × t',
              example: '230 V kettle drawing 10 A → P = 2300 W (use 13 A fuse on live wire).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_csc6_1p', topicId: 'csc_6_1_p', category: 'Formula', front: 'Calculate power when a 230 V kettle draws 10 A.', back: 'P = IV = 10 × 230 = 2300 W (2.3 kW).' },
        ],
        questions: [
          {
            id: 'q_csc6_1p', topicId: 'csc_6_1_p', unitId: 'csc_u6', difficulty: 'Core',
            question: 'In a series circuit with two identical lamps, what happens to total resistance if a third lamp is added in series?',
            options: ['Decreases', 'Stays the same', 'Increases', 'Becomes zero'], correctIndex: 2,
            explanation: 'Adding series resistors increases total resistance and lowers current.', marks: 1,
          },
        ],
      },
      {
        id: 'csc_6_2_p',
        unitId: 'csc_u6',
        code: 'CS-P4',
        title: 'Space Physics & Solar System',
        subtitle: 'Orbits, day/night/seasons, planets & light-year distances',
        estimatedMinutes: 12,
        learningObjectives: [
          'Explain seasons (Earth’s 23.5° axial tilt), Moon phases, and gravitational orbits.',
        ],
        keyTerms: [
          { term: 'Light-Year', definition: 'Distance travelled by light in one year in a vacuum (~9.5 × 10¹⁵ m).' },
        ],
        notes: [
          {
            heading: 'Gravitational Attraction in Orbits',
            summary: 'Inner rocky planets experience stronger solar gravity and orbit faster than outer gas giants. Gravity supplies the inward centripetal force keeping planets, moons, and satellites on curved paths.',
            formula: {
              label: 'Average Orbital Speed',
              expression: 'v = (2 × π × r) ÷ T',
              example: 'Convert orbital radius r to km (or m) and period T to hours (or s) so units match cleanly.',
            },
            points: [
              'Day & night = Earth’s 24-hour spin on its axis; Seasons = Earth’s 23.5° axial tilt changing daylight hours and sunlight intensity across the year.',
              'Planet order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_csc6_2p', topicId: 'csc_6_2_p', category: 'Definition', front: 'What causes Earth’s seasons?', back: 'The 23.5° tilt of Earth’s spin axis as it orbits the Sun.' },
        ],
        questions: [
          {
            id: 'q_csc6_2p', topicId: 'csc_6_2_p', unitId: 'csc_u6', difficulty: 'Core',
            question: 'What force keeps planets in orbit around the Sun?',
            options: ['Electrostatic force', 'Magnetic force', 'Gravitational attraction', 'Nuclear force'], correctIndex: 2,
            explanation: 'Gravity acts as the inward centripetal force maintaining orbits.', marks: 1,
          },
        ],
      },
    ],
  },
];
