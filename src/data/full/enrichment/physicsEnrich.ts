import type { RevisionBlock } from '../../../types/study';

export const PHYSICS_ENRICHMENT: Record<string, RevisionBlock[]> = {
  phys_1_1: [
    {
      heading: 'Worked Terminal Velocity Walkthrough (4 Marks)',
      summary: 'Compare weight against air resistance explicitly at every stage using Newton’s Second Law (F = ma).',
      points: [
        'Stage 1 (Release): weight downward, air resistance ≈ 0 → large downward resultant force → accelerates at 9.8 m/s².',
        'Stage 2 (Accelerating): speed increases → air resistance increases → downward resultant force decreases → acceleration falls (speed–time curve becomes less steep).',
        'Stage 3 (Terminal velocity): air resistance = weight → resultant force = 0 → constant maximum speed (horizontal plateau).',
        'Stage 4 (Parachute opens): large surface area → air resistance >> weight → upward resultant force → rapid deceleration until balanced at a lower terminal velocity.',
      ],
    },
    {
      heading: 'Speed–Time vs Distance–Time Check',
      summary: 'Never confuse flat lines across the two motion graphs.',
      points: [
        'Flat on distance–time = STOPPED (speed = 0). Flat on speed–time = CONSTANT SPEED (acceleration = 0).',
        'Area under a speed–time graph equals total distance — break trapeziums into simple rectangles and ½bh triangles.',
      ],
    },
  ],
  phys_1_2: [
    {
      heading: 'Moments, Momentum & Impulse Safety Questions',
      summary: 'Use perpendicular pivot distance for moments and pick one positive direction sign for momentum.',
      points: [
        'Equilibrium (2 conditions): (1) zero resultant force; (2) sum of clockwise moments = sum of anticlockwise moments about any pivot.',
        'Momentum conservation: m₁u₁ + m₂u₂ = (m₁ + m₂)v. Remember to give objects moving in the opposite direction a MINUS sign!',
        'Safety devices (airbags, crumple zones, helmets): write “INCREASES stopping/collision time Δt, so for the same change in momentum Δp, the average impact force F = Δp ÷ Δt DECREASES.”',
      ],
      examinerTip: 'Never say airbags “absorb momentum” or “reduce momentum to zero” — the object stops either way, so Δp is identical; only collision TIME changes!',
    },
  ],
  phys_1_3: [
    {
      heading: 'Density, Hooke’s Law & Pressure Calculations',
      summary: 'Convert units early — especially cm² → m² (÷10,000) and g/cm³ → kg/m³ (×1000).',
      formula: {
        label: 'Core Mechanics Formulas',
        expression: 'ρ = m ÷ V   ·   F = kx   ·   P = F ÷ A   ·   p = ρgh',
        example: 'Spring extends from 8 cm to 14 cm under 3 N → x = 6 cm → k = 3 ÷ 6 = 0.5 N/cm.',
      },
      points: [
        'Extension x = stretched length − unstretched original length (never plug total length into F = kx!).',
        'Limit of proportionality: the exact point where a Force–Extension graph stops being a straight line through the origin.',
        'Liquid pressure increases with depth h and liquid density ρ — independent of container width or shape!',
      ],
    },
  ],
  phys_2_1: [
    {
      heading: 'Conduction, Convection, Radiation & Gas Laws',
      summary: 'Explain thermal transfer strictly via particle vibration, density currents, or infrared EM waves.',
      comparison: {
        headers: ['Process', 'Medium Needed?', 'Core Mechanism'],
        rows: [
          ['Conduction', 'Solids (best in metals)', 'Lattice vibrations + fast free electrons'],
          ['Convection', 'Fluids (liquids/gases)', 'Hot expands → less dense → rises; cool sinks'],
          ['Radiation', 'None (vacuum ok)', 'Infrared waves; matt black best emitter/absorber'],
        ],
      },
      points: [
        'Kinetic model of gas pressure: moving molecules strike container walls repeatedly, changing momentum and exerting force per unit area.',
        'Boyle’s Law (constant temperature): P₁V₁ = P₂V₂. Halving volume doubles collision frequency per second, doubling pressure.',
      ],
    },
  ],
  phys_2_2: [
    {
      heading: 'Energy Stores, Work Done, Power & Efficiency',
      summary: 'Track energy transfers clearly — total energy in a closed system is always conserved.',
      formula: {
        label: 'Energy & Power Toolkit',
        expression: 'KE = ½mv²   ·   GPE = mgh   ·   W = Fd   ·   P = E ÷ t   ·   Eff = (useful ÷ total) × 100%',
        example: 'A 2 kg stone falls 5 m (g = 10): GPE = 100 J → KE = 100 J → v = √(2×100/2) = 10 m/s.',
      },
      points: [
        'Doubling speed quadruples kinetic energy (v²!) — why braking distance rises sharply at motorway speeds.',
        'Power is energy transferred per second (1 W = 1 J/s). Useful output is ALWAYS less than total input because friction/resistance dissipates heat.',
      ],
    },
  ],
  phys_2_3: [
    {
      heading: 'Specific Heat Capacity (SHC) vs Latent Heat (SLH)',
      summary: 'Ask one question first: is the TEMPERATURE changing (E = mcΔT) or is the STATE changing (E = mL)?',
      points: [
        'SHC (c): energy needed to raise 1 kg of a substance by 1 °C (units: J/(kg °C)).',
        'SLH (L): energy needed to change the state of 1 kg without changing temperature (units: J/kg).',
        'Practical SHC tip (Paper 6): wrap the metal block/beaker in insulation/lagging, add a lid, and wait briefly after switching off heater so thermometer records peak steady temperature.',
      ],
    },
  ],
  phys_3_1_w: [
    {
      heading: 'Total Internal Reflection & Optical Fibres',
      summary: 'Link wave speed v = fλ directly with frequency constancy across media boundaries.',
      points: [
        'Two mandatory conditions for TIR: (1) light travels from optically DENSER → LESS dense medium (e.g. glass → air); (2) angle of incidence i > critical angle c.',
        'Critical angle formula: sin c = 1 ÷ n. Optical fibres guide internet laser signals around bends via continuous TIR.',
        'When light enters glass from air: speed ↓, wavelength ↓, frequency stays CONSTANT.',
      ],
    },
  ],
  phys_3_2: [
    {
      heading: 'Thin Converging Lens Ray Diagram Guide',
      summary: 'Always draw 2 crisp ruled rays from the top of the object to locate the sharp image cleanly.',
      comparison: {
        headers: ['Object Position', 'Image Type & Orientation', 'Size & Example Use'],
        rows: [
          ['Beyond 2F', 'Real, inverted', 'Diminished (camera, eye)'],
          ['At 2F', 'Real, inverted', 'Same size (photocopier)'],
          ['Between F and 2F', 'Real, inverted', 'Magnified (projector)'],
          ['Closer than F', 'Virtual, upright', 'Magnified (magnifying glass)'],
        ],
      },
      points: [
        'Ray 1: parallel to principal axis → refracts through principal focus F. Ray 2: straight through optical centre O (undeviated).',
        'Prism dispersion: violet light slows down most and refracts MOST; red light refracts LEAST.',
      ],
    },
  ],
  phys_3_3: [
    {
      heading: 'EM Spectrum Uses, Hazards & Sound Echoes',
      summary: 'All EM waves are transverse and travel at 3.0 × 10⁸ m/s in a vacuum.',
      points: [
        'Long λ (low f, safe) → Short λ (high f, ionising): Radio · Microwave · Infrared · Visible · Ultraviolet · X-ray · Gamma.',
        'Hazards: Microwaves (internal tissue heating) · IR (skin burns) · UV (sunburn, skin cancer, eye damage) · X-rays & Gamma (cell mutation & cancer).',
        'Echo formula: distance to cliff = (speed × total echo time) ÷ 2 — don’t forget the sound goes there AND back!',
        'Pitch = frequency; loudness = amplitude; ultrasound = frequency > 20,000 Hz (used in prenatal scans & metal flaw testing).',
      ],
    },
  ],
  phys_3_1: [
    {
      heading: 'I–V Characteristic Curves & Ohm’s Law',
      summary: 'Sketch and recognise the three classic I–V graphs on Paper 4.',
      points: [
        'Ohmic resistor (constant T): straight line through the origin (I ∝ V). Resistance stays constant.',
        'Filament lamp: S-curve flattening at high V because rising temperature increases metal lattice vibration → resistance INCREASES.',
        'Diode: practically zero current in reverse bias; conducts steeply above threshold voltage in forward bias.',
        'Remember: ammeters connect in SERIES (low R); voltmeters connect in PARALLEL (very high R).',
      ],
    },
  ],
  phys_4_2: [
    {
      heading: 'Parallel Resistance & Sensor Circuit Walkthrough',
      summary: 'Adding resistors in parallel ALWAYS lowers total resistance below the smallest individual branch.',
      points: [
        'Two resistors in parallel shortcut: R_total = (R₁ × R₂) ÷ (R₁ + R₂).',
        'LDR rule: bright light → LOW resistance → takes smaller voltage share in series potential divider.',
        'NTC Thermistor rule: hot → LOW resistance → takes smaller voltage share, pushing higher voltage across fixed resistor (great for heat alarms!).',
      ],
    },
  ],
  phys_4_3: [
    {
      heading: 'Mains Electricity Safety & kWh Energy Cost',
      summary: 'Protect users from shock and fires using correctly wired safety features.',
      formula: {
        label: 'Electrical Power & Billing',
        expression: 'P = IV = I²R = V²/R   ·   E = IVt   ·   Cost = Power(kW) × Time(h) × rate',
        example: '3 kW kettle run for 20 min (1/3 h) at $0.18/kWh → 1 kWh × $0.18 = $0.18.',
      },
      points: [
        'Fuse placement: ALWAYS in the LIVE wire so if a fault melts the fuse, the appliance casing is disconnected from high voltage.',
        'Double-insulated plastic appliances need NO earth wire because no metal outer casing can become live.',
      ],
    },
  ],
  phys_5_1: [
    {
      heading: 'DC Motors, Right-Hand Grip & Fleming’s Left-Hand Rule',
      summary: 'Check whether you need the wire field shape (Right-Hand Grip) or the force direction on a wire (Fleming’s Left-Hand).',
      points: [
        'Fleming’s Left-Hand Rule (MOTOR): Thumb = Force/Motion · First finger = Magnetic Field (N → S) · Second finger = Conventional Current (+ → −).',
        'Split-ring commutator reverses current inside the coil EVERY half-turn so the turning force stays in the SAME rotational direction.',
        'Stronger electromagnet: increase current, add more coil turns, or insert a soft-iron core (NOT steel — steel stays permanently magnetised!).',
      ],
    },
  ],
  phys_5_2: [
    {
      heading: 'Lenz’s Law, Generators & Grid Transformers',
      summary: 'Induced e.m.f. always opposes the motion or flux change that caused it (conservation of energy!).',
      formula: {
        label: 'Transformer Ratios',
        expression: 'Vp ÷ Vs = Np ÷ Ns   ·   VpIp = VsIs (100% ideal)',
        example: '230 V to 11.5 V with 400 primary turns → Ns = 400 × (11.5 / 230) = 20 turns.',
      },
      points: [
        'Increase induced voltage in a generator: spin faster, use stronger magnet, or wind more coil turns.',
        'Why grid transmits at high voltage: P = IV means high V gives low current I → I²R thermal heat loss in long cables drops massively!',
      ],
    },
  ],
  phys_4_1: [
    {
      heading: 'Nuclear Decay Equations & Background-Corrected Half-Life',
      summary: 'Balance BOTH top (mass number A) and bottom (proton number Z) across every nuclear equation.',
      comparison: {
        headers: ['Radiation', 'Symbol & Charge', 'Shielding & Ionisation'],
        rows: [
          ['Alpha (α)', '⁴₂He (+2)', 'Paper · very strongly ionising'],
          ['Beta (β⁻)', '⁰₋₁e (−1)', 'mm aluminium · moderately ionising'],
          ['Gamma (γ)', 'EM wave (0)', 'cm lead / concrete · weakly ionising'],
        ],
      },
      points: [
        'Background count trap: ALWAYS subtract background count rate from every reading BEFORE halving to find half-life — then add background back if asked for the measured count!',
        'Nuclear fission splits heavy U-235 nuclei (power stations); nuclear fusion joins light H nuclei (powers the Sun!).',
      ],
    },
  ],
  phys_6_2: [
    {
      heading: 'Stellar Life Cycles & Redshift Big Bang Proof',
      summary: 'Memorise the branch split between Sun-like stars and high-mass stars.',
      points: [
        'Average star: Nebula → Protostar → Main Sequence → Red Giant → Planetary Nebula → White Dwarf.',
        'Massive star: Nebula → Protostar → Main Sequence → Red Supergiant → Supernova → Neutron Star / Black Hole.',
        'Redshift evidence: light from distant galaxies shifts toward longer (redder) wavelengths, and more distant galaxies recede faster (Hubble’s Law: v = H₀d) → universe is expanding from the Big Bang.',
        'CMBR (Cosmic Microwave Background Radiation): uniform low-level microwave echo filling all space from the hot early universe.',
      ],
    },
  ],
};
