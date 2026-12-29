import type { SyllabusUnit } from '../types/study';

export const MATHS_UNITS: SyllabusUnit[] = [
  {
    id: 'math_u1',
    number: 1,
    title: 'Number, Indices & Percentages',
    description: 'Indices, surds, standard form, compound interest, reverse percentages & bounds.',
    topics: [
      {
        id: 'math_1_1',
        unitId: 'math_u1',
        code: 'M1.1',
        title: 'Indices, Surds & Percentages',
        subtitle: 'Index laws, compound interest, reverse percentages & standard form',
        estimatedMinutes: 14,
        learningObjectives: [
          'Apply positive, negative, and fractional index laws accurately.',
          'Calculate compound interest and reverse percentages without rounding errors.',
          'Express very large or small quantities in standard form A × 10ⁿ.',
        ],
        keyTerms: [
          { term: 'Reverse Percentage', definition: 'Dividing the final amount by the multiplier (e.g., ÷ 1.15 for a 15% increase) to recover the original value.' },
          { term: 'Fractional Index', definition: 'a^(m/n) equals the nth root of a raised to the power m.' },
        ],
        notes: [
          {
            heading: 'Compound Growth & Reverse Percentages',
            summary: 'Always use decimal multipliers rather than subtracting percentages backwards from the final price.',
            formula: {
              label: 'Compound Interest & Multiplier',
              expression: 'Final Value = Initial × (1 ± r/100)^n',
              example: '$2,000 invested at 4% compound interest for 3 years = 2000 × 1.04³ = $2,249.73.',
            },
            examinerTip: 'If a jacket costs $84 after a 30% discount, divide $84 by 0.70 (= $120). Never add 30% of $84!',
          },
        ],
        flashcards: [
          { id: 'fc_m1_1', topicId: 'math_1_1', category: 'Formula', front: 'What is 27^(-2/3)?', back: '1 / (∛27)² = 1 / 3² = 1/9.' },
          { id: 'fc_m1_2', topicId: 'math_1_1', category: 'Application', front: 'A price rises by 12% to $168. How do you find the original price?', back: 'Divide by the multiplier 1.12: $168 ÷ 1.12 = $150.' },
        ],
        questions: [
          {
            id: 'q_m1_1', topicId: 'math_1_1', unitId: 'math_u1', difficulty: 'Extended',
            question: 'After a 20% sale discount, a laptop costs $640. What was the original price?',
            options: ['$768', '$780', '$800', '$840'], correctIndex: 2,
            explanation: 'Multiplier for a 20% discount is 0.80. Original price = $640 ÷ 0.80 = $800.', marks: 2,
          },
          {
            id: 'q_m1_2', topicId: 'math_1_1', unitId: 'math_u1', difficulty: 'Extended',
            question: 'Evaluate 16^(3/4).',
            options: ['4', '8', '12', '64'], correctIndex: 1,
            explanation: 'Fourth root of 16 is 2, and 2³ = 8.', marks: 2,
          },
        ],
      },
      {
        id: 'math_1_2',
        unitId: 'math_u1',
        code: 'M1.2',
        title: 'Upper/Lower Bounds & Ratio',
        subtitle: 'Rounding error intervals, upper/lower bound arithmetic & direct/inverse proportion',
        estimatedMinutes: 14,
        learningObjectives: [
          'Find upper and lower bounds (half a unit either side of the rounded digit).',
          'Calculate maximum quotient (UB ÷ LB) and minimum difference (LB - UB).',
          'Solve direct (y = kxⁿ) and inverse (y = k/xⁿ) proportion equations.',
        ],
        keyTerms: [
          { term: 'Upper Bound', definition: 'Maximum possible value before rounding down; equal to value + 0.5 × degree of accuracy.' },
          { term: 'Inverse Proportion', definition: 'Relationship where y = k / x; doubling x halves y.' },
        ],
        notes: [
          {
            heading: 'Bounds Arithmetic Strategy',
            summary: 'To maximise A ÷ B, take Upper(A) ÷ Lower(B); to minimise A - B, take Lower(A) - Upper(B).',
          },
        ],
        flashcards: [
          { id: 'fc_m1_2b', topicId: 'math_1_2', category: 'Formula', front: 'A length is 14.6 cm correct to 1 d.p. State its bounds.', back: '14.55 ≤ L < 14.65 cm.' },
        ],
        questions: [
          {
            id: 'q_m1_2b', topicId: 'math_1_2', unitId: 'math_u1', difficulty: 'Extended',
            question: 'A rectangle has length 8 cm and width 5 cm, both measured to the nearest cm. What is the upper bound of its area?',
            options: ['40 cm²', '42.25 cm²', '46.75 cm²', '49.5 cm²'], correctIndex: 2,
            explanation: 'Upper bounds: 8.5 × 5.5 = 46.75 cm².', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u2',
    number: 2,
    title: 'Algebra, Quadratics & Functions',
    description: 'Factorising, quadratic formula, completing the square, composite/inverse functions & sequences.',
    topics: [
      {
        id: 'math_2_1',
        unitId: 'math_u2',
        code: 'M2.1',
        title: 'Quadratics, Functions & Sequences',
        subtitle: 'Quadratic formula, inverse/composite functions & nth term of sequences',
        estimatedMinutes: 16,
        learningObjectives: [
          'Solve quadratics by factorising, completing the square, and the quadratic formula.',
          'Find composite f(g(x)) and inverse f⁻¹(x) functions.',
          'Find the nth term of linear and quadratic sequences.',
        ],
        keyTerms: [
          { term: 'Inverse Function f⁻¹(x)', definition: 'Reverses the mapping of f(x); found by writing y = f(x), swapping x and y, and rearranging for y.' },
          { term: 'Quadratic Sequence', definition: 'A sequence whose second difference is constant (nth term starts with ½d₂ · n²).' },
        ],
        notes: [
          {
            heading: 'Quadratic Formula & Composite Functions',
            summary: 'Check whether the paper specifies "give your answers to 2 decimal places"—that is the examiner’s signal to use the quadratic formula instead of factorising.',
            formula: {
              label: 'Quadratic Formula',
              expression: 'x = (-b ± √(b² - 4ac)) / (2a)',
              example: 'For 2x² - 5x - 3 = 0: x = (5 ± √(25 + 24)) / 4 = 3 or -0.5.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m2_1', topicId: 'math_2_1', category: 'Formula', front: 'If f(x) = 3x - 4 and g(x) = x², what is f(g(2))?', back: 'g(2) = 4, then f(4) = 3(4) - 4 = 8.' },
          { id: 'fc_m2_2', topicId: 'math_2_1', category: 'Formula', front: 'What is the nth term of 5, 9, 13, 17...?', back: 'Common difference +4 -> 4n + 1.' },
        ],
        questions: [
          {
            id: 'q_m2_1', topicId: 'math_2_1', unitId: 'math_u2', difficulty: 'Extended',
            question: 'Given f(x) = (2x + 1)/3, what is f⁻¹(x)?',
            options: ['(3x - 1)/2', '(3x + 1)/2', '3/(2x + 1)', '(2x - 1)/3'], correctIndex: 0,
            explanation: 'Set y = (2x + 1)/3 -> 3y = 2x + 1 -> x = (3y - 1)/2 -> f⁻¹(x) = (3x - 1)/2.', marks: 2,
          },
          {
            id: 'q_m2_2', topicId: 'math_2_1', unitId: 'math_u2', difficulty: 'Core',
            question: 'What are the solutions to x² - 7x + 12 = 0?',
            options: ['x = -3, -4', 'x = 3, 4', 'x = 2, 6', 'x = -2, 6'], correctIndex: 1,
            explanation: 'Factorises into (x - 3)(x - 4) = 0, giving x = 3 or x = 4.', marks: 2,
          },
        ],
      },
      {
        id: 'math_2_2',
        unitId: 'math_u2',
        code: 'M2.2',
        title: 'Simultaneous Equations & Inequalities',
        subtitle: 'Linear & linear-quadratic simultaneous systems, gradient/intercept & shaded regions',
        estimatedMinutes: 14,
        learningObjectives: [
          'Solve linear and non-linear simultaneous equations by substitution.',
          'Sketch linear inequalities using solid (≤, ≥) vs dashed (<, >) lines.',
        ],
        keyTerms: [
          { term: 'Perpendicular Gradient', definition: 'Two lines are perpendicular when the product of their gradients m₁ × m₂ = -1.' },
        ],
        notes: [
          {
            heading: 'Coordinate Geometry Lines',
            summary: 'Always put lines into y = mx + c before reading gradient m or finding perpendicular negative-reciprocal gradient -1/m.',
          },
        ],
        flashcards: [
          { id: 'fc_m2_3', topicId: 'math_2_2', category: 'Formula', front: 'Line L has equation y = 2x - 5. What is the gradient of a perpendicular line?', back: 'Negative reciprocal: m = -1/2.' },
        ],
        questions: [
          {
            id: 'q_m2_3', topicId: 'math_2_2', unitId: 'math_u2', difficulty: 'Core',
            question: 'A line passes through (0, 3) and has gradient 4. What is its equation?',
            options: ['y = 3x + 4', 'y = 4x + 3', 'y = -4x + 3', 'y = ¼x + 3'], correctIndex: 1,
            explanation: 'Using y = mx + c with m = 4 and y-intercept c = 3 gives y = 4x + 3.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u3',
    number: 3,
    title: 'Geometry, Trigonometry & Calculus',
    description: 'Circle theorems, sine/cosine rules, vectors, mensuration & differentiation.',
    topics: [
      {
        id: 'math_3_1',
        unitId: 'math_u3',
        code: 'M3.1',
        title: 'Trigonometry, Circle Theorems & Differentiation',
        subtitle: 'SOHCAHTOA, sine & cosine rules, angles in circles & gradient functions',
        estimatedMinutes: 16,
        learningObjectives: [
          'Use Sine Rule and Cosine Rule for non-right-angled triangles.',
          'Apply circle theorems (angle at centre, cyclic quadrilaterals, alternate segment).',
          'Differentiate polynomials dy/dx to find gradients and stationary points (4MA1 & 0580 Extended).',
        ],
        keyTerms: [
          { term: 'Cyclic Quadrilateral', definition: 'A four-sided shape whose four vertices all lie on a circle; opposite angles sum to 180°.' },
          { term: 'Stationary Point', definition: 'Point on a curve where gradient dy/dx = 0 (maximum or minimum).' },
        ],
        notes: [
          {
            heading: 'Non-Right Triangles & Differentiation',
            summary: 'Use the Cosine Rule when you know all 3 sides or 2 sides + the included angle; otherwise use the Sine Rule.',
            formula: {
              label: 'Cosine Rule & Power Rule Differentiation',
              expression: 'a² = b² + c² - 2bc cos(A)  |  d/dx (axⁿ) = n × a·x^(n-1)',
              example: 'If y = 3x² - 12x + 5, dy/dx = 6x - 12. Setting dy/dx = 0 gives turning point at x = 2.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m3_1', topicId: 'math_3_1', category: 'Formula', front: 'State the area formula for any triangle using trigonometry.', back: 'Area = ½ ab sin(C).' },
          { id: 'fc_m3_2', topicId: 'math_3_1', category: 'Definition', front: 'What is the angle in a semicircle?', back: 'Always 90° (angle subtended at the circumference by a diameter).' },
        ],
        questions: [
          {
            id: 'q_m3_1', topicId: 'math_3_1', unitId: 'math_u3', difficulty: 'Extended',
            question: 'If y = 2x³ - 6x + 4, what is the gradient of the curve at x = 2?',
            options: ['6', '12', '18', '24'], correctIndex: 2,
            explanation: 'dy/dx = 6x² - 6. At x = 2, dy/dx = 6(4) - 6 = 18.', marks: 3,
          },
          {
            id: 'q_m3_2', topicId: 'math_3_1', unitId: 'math_u3', difficulty: 'Core',
            question: 'In a cyclic quadrilateral, one interior angle is 74°. What is the opposite angle?',
            options: ['74°', '90°', '106°', '148°'], correctIndex: 2,
            explanation: 'Opposite angles in a cyclic quadrilateral add up to 180°: 180° - 74° = 106°.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u4',
    number: 4,
    title: 'Vectors, Probability & Statistics',
    description: 'Column vectors, similarity (length/area/volume ratios), tree diagrams, histograms & cumulative frequency.',
    topics: [
      {
        id: 'math_4_1',
        unitId: 'math_u4',
        code: 'M4.1',
        title: 'Histograms, Cumulative Frequency & Probability',
        subtitle: 'Frequency density, IQR from cumulative graphs, conditional tree diagrams & similarity scale factors',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate Frequency Density = Frequency ÷ Class Width for unequal-width histograms.',
          'Read Median, Upper/Lower Quartiles, and IQR from cumulative frequency curves.',
          'Apply scale factors k (length), k² (area), and k³ (volume) to similar shapes.',
        ],
        keyTerms: [
          { term: 'Frequency Density', definition: 'Height of a histogram bar calculated as Frequency ÷ Class Width so bar area equals frequency.' },
          { term: 'Interquartile Range (IQR)', definition: 'Upper Quartile (75th percentile) minus Lower Quartile (25th percentile), measuring middle 50% spread.' },
        ],
        notes: [
          {
            heading: 'Similarity Scale Factors (k, k², k³)',
            summary: 'Never multiply volume by the linear scale factor—cube it first! If lengths double (k = 2), area × 4 and volume × 8.',
            formula: {
              label: 'Similar Shapes & Histograms',
              expression: 'Area Factor = k²  |  Volume Factor = k³  |  Freq Density = Freq ÷ Width',
              example: 'Two similar cones have heights 3 cm and 9 cm (k = 3). Volume ratio is 1 : 27.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m4_1', topicId: 'math_4_1', category: 'Formula', front: 'If two similar solids have a length ratio of 2 : 5, what is their volume ratio?', back: 'Cube the ratio: 2³ : 5³ = 8 : 125.' },
        ],
        questions: [
          {
            id: 'q_m4_1', topicId: 'math_4_1', unitId: 'math_u4', difficulty: 'Extended',
            question: 'Two similar cylinders have surface areas 16 cm² and 36 cm². If the smaller cylinder has volume 40 cm³, what is the volume of the larger?',
            options: ['90 cm³', '135 cm³', '180 cm³', '270 cm³'], correctIndex: 1,
            explanation: 'Area factor = 36/16 = 9/4, so length factor k = √(9/4) = 1.5. Volume = 40 × 1.5³ = 40 × 3.375 = 135 cm³.', marks: 3,
          },
        ],
      },
    ],
  },
];

export const PHYSICS_UNITS: SyllabusUnit[] = [
  {
    id: 'phys_u1',
    number: 1,
    title: 'Motion, Forces & Energy',
    description: 'Kinematics graphs, F = ma, momentum, moments, energy conservation & pressure.',
    topics: [
      {
        id: 'phys_1_1',
        unitId: 'phys_u1',
        code: 'P1.1',
        title: 'Forces, Momentum & Energy Conservation',
        subtitle: 'Acceleration, Newton’s 2nd law, impulse, GPE, KE and efficiency',
        estimatedMinutes: 15,
        learningObjectives: [
          'Interpret distance–time and speed–time graphs (gradient = acceleration, area = distance).',
          'Calculate resultant force F = ma, momentum p = mv, and impulse FΔt = Δp.',
          'Apply conservation of energy between gravitational potential and kinetic energy.',
        ],
        keyTerms: [
          { term: 'Momentum', definition: 'Mass × velocity (kg m/s); total momentum is conserved in collisions with no external forces.' },
          { term: 'Terminal Velocity', definition: 'Constant maximum speed reached when upward drag equals downward weight (resultant force = 0).' },
        ],
        notes: [
          {
            heading: 'Core Mechanics Equations',
            summary: 'Always convert mass to kg and speed to m/s before substituting into energy or momentum equations.',
            formula: {
              label: 'Key Mechanics Equations',
              expression: 'F = ma  |  KE = ½mv²  |  GPE = mgh  |  Work = Fd  |  Power = W/t',
              example: 'A 2 kg ball dropped 5 m (g = 9.8 m/s²) loses 2 × 9.8 × 5 = 98 J GPE and gains 98 J KE.',
            },
            examinerTip: 'State "air resistance increases with speed until it balances weight, so resultant force becomes zero" when explaining terminal velocity!',
          },
        ],
        flashcards: [
          { id: 'fc_p1_1', topicId: 'phys_1_1', category: 'Formula', front: 'What does the area under a speed–time graph represent?', back: 'Total distance travelled.' },
          { id: 'fc_p1_2', topicId: 'phys_1_1', category: 'Application', front: 'How do seatbelts and airbags reduce injury force in a crash?', back: 'They increase the impact stopping time Δt, reducing average force F = Δp / Δt.' },
        ],
        questions: [
          {
            id: 'q_p1_1', topicId: 'phys_1_1', unitId: 'phys_u1', difficulty: 'Extended',
            question: 'A 1,200 kg car accelerates from rest at 2.5 m/s². What resultant force acts on it?',
            options: ['480 N', '1,200 N', '3,000 N', '6,000 N'], correctIndex: 2,
            explanation: 'F = ma = 1,200 kg × 2.5 m/s² = 3,000 N.', marks: 2,
          },
          {
            id: 'q_p1_2', topicId: 'phys_1_1', unitId: 'phys_u1', difficulty: 'Extended',
            question: 'A 4 kg object moves at 5 m/s. What is its kinetic energy?',
            options: ['20 J', '40 J', '50 J', '100 J'], correctIndex: 2,
            explanation: 'KE = ½ × 4 × 5² = 2 × 25 = 50 J.', marks: 2,
          },
        ],
      },
      {
        id: 'phys_1_2',
        unitId: 'phys_u1',
        code: 'P1.2',
        title: 'Moments, Hooke’s Law & Pressure',
        subtitle: 'Principle of moments, centre of mass, F = kx & liquid pressure P = ρgh',
        estimatedMinutes: 14,
        learningObjectives: [
          'Apply Principle of Moments (sum of clockwise = sum of anticlockwise moments at equilibrium).',
          'Calculate pressure in solids (P = F/A) and liquids (P = ρgh).',
        ],
        keyTerms: [
          { term: 'Moment', definition: 'Turning effect of a force about a pivot: Moment = Force × perpendicular distance (N m).' },
          { term: 'Limit of Proportionality', definition: 'Point on a force–extension graph where Hooke’s law (F = kx) stops being linear.' },
        ],
        notes: [
          {
            heading: 'Equilibrium Conditions',
            summary: 'For complete equilibrium, two things must hold: resultant force = 0 AND resultant moment = 0.',
          },
        ],
        flashcards: [
          { id: 'fc_p1_3', topicId: 'phys_1_2', category: 'Formula', front: 'State the equation for pressure beneath a liquid surface.', back: 'ΔP = ρ × g × Δh (density × gravity × depth).' },
        ],
        questions: [
          {
            id: 'q_p1_3', topicId: 'phys_1_2', unitId: 'phys_u1', difficulty: 'Core',
            question: 'A uniform seesaw balances when a 300 N child sits 2.0 m left of the pivot. Where must a 400 N child sit on the right?',
            options: ['1.0 m', '1.5 m', '2.0 m', '2.67 m'], correctIndex: 1,
            explanation: '300 × 2.0 = 400 × d -> d = 600 ÷ 400 = 1.5 m.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u2',
    number: 2,
    title: 'Thermal Physics & Waves',
    description: 'Kinetic particle model, specific heat capacity, conduction/convection/radiation, optics & EM spectrum.',
    topics: [
      {
        id: 'phys_2_1',
        unitId: 'phys_u2',
        code: 'P2.1',
        title: 'Thermal Energy, Specific Heat & Waves',
        subtitle: 'Q = mcΔT, v = fλ, Snell’s law n = sin(i)/sin(r) & total internal reflection',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate thermal energy transfer using E = mcΔT.',
          'Apply v = fλ and Snell’s law n = sin(i)/sin(r).',
          'State conditions for Total Internal Reflection (optical fibres, endoscopes).',
        ],
        keyTerms: [
          { term: 'Specific Heat Capacity', definition: 'Energy required to raise the temperature of 1 kg of a substance by 1°C (or 1 K).' },
          { term: 'Total Internal Reflection', definition: 'Occurs when light travels from a denser to less dense medium at an angle of incidence greater than the critical angle.' },
        ],
        notes: [
          {
            heading: 'Waves, Refraction & Thermal Capacity',
            summary: 'Remember that dark matte surfaces are the BEST emitters AND absorbers of infrared radiation, while shiny silver surfaces reflect it.',
            formula: {
              label: 'Waves & Thermal Equations',
              expression: 'v = fλ  |  n = 1 / sin(c)  |  ΔE = mcΔT',
              example: 'A wave of frequency 50 Hz and wavelength 0.4 m travels at v = 50 × 0.4 = 20 m/s.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p2_1', topicId: 'phys_2_1', category: 'Definition', front: 'Give the two conditions needed for Total Internal Reflection.', back: '1) Light travels from a higher to lower refractive index medium; 2) Angle of incidence > critical angle.' },
        ],
        questions: [
          {
            id: 'q_p2_1', topicId: 'phys_2_1', unitId: 'phys_u2', difficulty: 'Core',
            question: 'A wave has frequency 50 Hz and wavelength 0.4 m. What is its wave speed?',
            options: ['12.5 m/s', '20 m/s', '50.4 m/s', '125 m/s'], correctIndex: 1,
            explanation: 'v = fλ = 50 × 0.4 = 20 m/s.', marks: 2,
          },
          {
            id: 'q_p2_2', topicId: 'phys_2_1', unitId: 'phys_u2', difficulty: 'Extended',
            question: 'Which surface best emits AND absorbs thermal infrared radiation?',
            options: ['Shiny silver foil', 'White gloss paint', 'Matte black surface', 'Polished copper'], correctIndex: 2,
            explanation: 'Dull matte black surfaces are both the strongest absorbers and emitters of infrared radiation.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u3',
    number: 3,
    title: 'Electricity & Magnetism',
    description: 'Ohm’s law, series/parallel circuits, V = IR, P = IV, motors & electromagnetic induction.',
    topics: [
      {
        id: 'phys_3_1',
        unitId: 'phys_u3',
        code: 'P3.1',
        title: 'Circuits, Transformers & Electromagnetism',
        subtitle: 'Series/parallel rules, LDR/thermistor dividers, Fleming’s Left-Hand Rule & Vp/Vs = Np/Ns',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate combined resistance in series (R₁ + R₂) and parallel (1/R = 1/R₁ + 1/R₂).',
          'Apply P = IV, E = IVt, and transformer turns ratio Vp/Vs = Np/Ns.',
        ],
        keyTerms: [
          { term: 'Electromagnetic Induction', definition: 'Inducing an EMF/voltage across a conductor when it cuts magnetic flux lines or experiences a changing magnetic field.' },
        ],
        notes: [
          {
            heading: 'Circuits & National Grid Transformers',
            summary: 'Current is identical everywhere in series; voltage is identical across parallel branches.',
            formula: {
              label: 'Circuit & Transformer Equations',
              expression: 'V = IR  |  P = IV = I²R  |  Vp / Vs = Np / Ns  |  VpIp = VsIs',
              example: 'Step-up transformer doubles primary turns (Np:Ns = 1:2) -> 230 V becomes 460 V, halving current.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_p3_1', topicId: 'phys_3_1', category: 'Definition', front: 'Why are high voltages used in national power grid cables?', back: 'High voltage reduces current for the same power (P = IV), drastically cutting I²R thermal energy loss in cables.' },
        ],
        questions: [
          {
            id: 'q_p3_1', topicId: 'phys_3_1', unitId: 'phys_u3', difficulty: 'Extended',
            question: 'A 100%-efficient transformer steps 240 V down to 12 V. If the secondary coil draws 4.0 A, what current flows in the primary coil?',
            options: ['0.2 A', '0.5 A', '2.0 A', '80 A'], correctIndex: 0,
            explanation: 'VpIp = VsIs -> 240 × Ip = 12 × 4.0 = 48 -> Ip = 48 / 240 = 0.2 A.', marks: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'phys_u4',
    number: 4,
    title: 'Nuclear & Space Physics',
    description: 'Alpha/beta/gamma decay, half-life, fission vs fusion, redshift & star life cycle.',
    topics: [
      {
        id: 'phys_4_1',
        unitId: 'phys_u4',
        code: 'P4.1',
        title: 'Radioactivity, Half-Life & Astrophysics',
        subtitle: 'Alpha/beta/gamma properties, nuclear equations, half-life decay & Big Bang redshift',
        estimatedMinutes: 15,
        learningObjectives: [
          'Balance nuclear decay equations for alpha (⁴₂He) and beta (⁰₋₁e) emission.',
          'Calculate remaining activity/mass over multiple half-lives subtracting background count.',
          'Explain redshift and CMBR as evidence for the expanding Universe (Big Bang).',
        ],
        keyTerms: [
          { term: 'Half-life', definition: 'The average time taken for half of the unstable nuclei in a radioactive sample to decay.' },
          { term: 'Redshift', definition: 'Increase in observed wavelength of light from distant galaxies moving away from Earth.' },
        ],
        notes: [
          {
            heading: 'Decay Rules & Background Radiation',
            summary: 'Always subtract background count rate BEFORE halving, then add background back at the end if asked for total count rate!',
          },
        ],
        flashcards: [
          { id: 'fc_p4_1', topicId: 'phys_4_1', category: 'Application', front: 'Which radiation is most ionising and least penetrating?', back: 'Alpha (α) particles — stopped by paper or a few cm of air.' },
        ],
        questions: [
          {
            id: 'q_p4_1', topicId: 'phys_4_1', unitId: 'phys_u4', difficulty: 'Extended',
            question: 'A radioactive isotope has a half-life of 6 hours. Starting at 800 Bq, what activity remains after 18 hours?',
            options: ['400 Bq', '200 Bq', '100 Bq', '50 Bq'], correctIndex: 2,
            explanation: '18 hours ÷ 6 hours = 3 half-lives. 800 -> 400 -> 200 -> 100 Bq.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const CHEMISTRY_UNITS: SyllabusUnit[] = [
  {
    id: 'chem_u1',
    number: 1,
    title: 'Atomic Structure, Bonding & Stoichiometry',
    description: 'Isotopes, ionic/covalent/metallic bonding, moles, titration & empirical formulas.',
    topics: [
      {
        id: 'chem_1_1',
        unitId: 'chem_u1',
        code: 'C1.1',
        title: 'Bonding, Moles & Stoichiometry',
        subtitle: 'Structure & properties, mole equations, concentration & reacting masses',
        estimatedMinutes: 15,
        learningObjectives: [
          'Relate melting point and electrical conductivity to ionic, simple molecular, giant covalent, and metallic structures.',
          'Calculate moles using n = m/Mr, n = cV, and gas volume (24 dm³ at r.t.p.).',
        ],
        keyTerms: [
          { term: 'Isotopes', definition: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
          { term: 'Ionic Bond', definition: 'Strong electrostatic attraction between oppositely charged ions formed by electron transfer.' },
        ],
        notes: [
          {
            heading: 'Mole Calculations & Giant Structures',
            summary: 'Always explain conductivity in terms of mobile electrons OR mobile ions—never say "electrons move in ionic liquids"!',
            formula: {
              label: 'Mole Equations',
              expression: 'n = mass / Mr  |  n = conc (mol/dm³) × vol (dm³)  |  Gas vol = n × 24 dm³',
              example: 'Moles in 11 g of CO₂ (Mr = 44) = 11 / 44 = 0.25 mol -> occupies 0.25 × 24 = 6 dm³.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_c1_1', topicId: 'chem_1_1', category: 'Evaluation', front: 'Why does molten NaCl conduct electricity while solid NaCl does not?', back: 'In solid NaCl, ions are fixed in a lattice; when molten, ions are free to move and carry charge.' },
          { id: 'fc_c1_2', topicId: 'chem_1_1', category: 'Definition', front: 'Why is graphite soft and conductive while diamond is hard and insulating?', back: 'Graphite has layers with weak intermolecular forces and 1 delocalised electron per carbon; diamond has 4 strong covalent bonds per carbon.' },
        ],
        questions: [
          {
            id: 'q_c1_1', topicId: 'chem_1_1', unitId: 'chem_u1', difficulty: 'Extended',
            question: 'What volume does 0.5 mol of oxygen gas (O₂) occupy at room temperature and pressure (r.t.p.)?',
            options: ['12 dm³', '24 dm³', '32 dm³', '48 dm³'], correctIndex: 0,
            explanation: 'At r.t.p., 1 mol of any gas occupies 24 dm³. 0.5 × 24 = 12 dm³.', marks: 1,
          },
          {
            id: 'q_c1_2', topicId: 'chem_1_1', unitId: 'chem_u1', difficulty: 'Core',
            question: 'Which particle difference defines two isotopes of chlorine (³⁵Cl and ³⁷Cl)?',
            options: ['Number of protons', 'Number of electrons', 'Number of neutrons', 'Atomic number'], correctIndex: 2,
            explanation: 'Isotopes have identical proton/electron counts (17) but different neutron numbers (18 vs 20).', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u2',
    number: 2,
    title: 'Electrochemistry, Acids & Metals',
    description: 'Electrolysis rules, reactivity series, blast furnace iron extraction, acids/bases & salts.',
    topics: [
      {
        id: 'chem_2_1',
        unitId: 'chem_u2',
        code: 'C2.1',
        title: 'Electrolysis, Redox & Salt Preparation',
        subtitle: 'Aqueous vs molten electrolysis half-equations, OILRIG & titration/insoluble base methods',
        estimatedMinutes: 15,
        learningObjectives: [
          'Predict cathode and anode products in molten and aqueous electrolysis.',
          'Write ionic half-equations using OILRIG (Oxidation Is Loss, Reduction Is Gain of electrons).',
          'Select titration (soluble alkali) vs excess insoluble base/carbonate for pure salt crystals.',
        ],
        keyTerms: [
          { term: 'Redox (OILRIG)', definition: 'Oxidation is loss of electrons (at anode); Reduction is gain of electrons (at cathode).' },
          { term: 'Cryolite', definition: 'Added to aluminium oxide (Al₂O₃) to lower the melting point from ~2050°C to ~950°C, saving energy.' },
        ],
        notes: [
          {
            heading: 'Aqueous Electrolysis Rules',
            summary: 'At the cathode, the LESS reactive cation discharges (H₂ gas forms unless Cu²⁺ or Ag⁺ is present). At the anode, halides (Cl⁻, Br⁻, I⁻) discharge if concentrated; otherwise O₂ forms from OH⁻.',
          },
        ],
        flashcards: [
          { id: 'fc_c2_1', topicId: 'chem_2_1', category: 'Application', front: 'Why is cryolite added during aluminium extraction?', back: 'Lowers the melting point of aluminium oxide, reducing electricity demand and operating cost.' },
        ],
        questions: [
          {
            id: 'q_c2_1', topicId: 'chem_2_1', unitId: 'chem_u2', difficulty: 'Extended',
            question: 'In aqueous electrolysis of dilute sulfuric acid using inert platinum electrodes, what gas forms at the cathode?',
            options: ['Oxygen', 'Sulfur dioxide', 'Hydrogen', 'Chlorine'], correctIndex: 2,
            explanation: 'H⁺ ions are attracted to the negative cathode and gain electrons: 2H⁺ + 2e⁻ -> H₂.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u3',
    number: 3,
    title: 'Energetics, Rates & Equilibrium',
    description: 'Exothermic/endothermic ΔH, bond energies, collision theory & Le Chatelier’s principle.',
    topics: [
      {
        id: 'chem_3_1',
        unitId: 'chem_u3',
        code: 'C3.1',
        title: 'Collision Theory, ΔH & Reversible Equilibrium',
        subtitle: 'Rate graphs, catalysts, Haber/Contact processes & bond-energy ΔH calculations',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain rate changes using collision frequency and activation energy.',
          'Calculate enthalpy change ΔH = Σ(Bonds Broken) - Σ(Bonds Made).',
          'Predict equilibrium shifts for temperature, pressure, and concentration changes.',
        ],
        keyTerms: [
          { term: 'Catalyst', definition: 'A substance that increases reaction rate by providing an alternative pathway with lower activation energy, remaining chemically unchanged.' },
          { term: 'Dynamic Equilibrium', definition: 'Forward and backward reaction rates are equal in a closed system, keeping concentrations constant.' },
        ],
        notes: [
          {
            heading: 'Le Chatelier & Enthalpy Rules',
            summary: 'Increasing pressure shifts equilibrium toward FEWER gas moles; raising temperature favours the ENDOTHERMIC direction.',
            formula: {
              label: 'Bond Energy Enthalpy Formula',
              expression: 'ΔH = Energy to Break Reactant Bonds - Energy Released Making Product Bonds',
              example: 'Negative ΔH = Exothermic (releases heat); Positive ΔH = Endothermic.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_c3_1', topicId: 'chem_3_1', category: 'Definition', front: 'In the Haber process N₂ + 3H₂ ⇌ 2NH₃, what happens if pressure increases?', back: 'Equilibrium shifts right (toward NH₃) because there are fewer gas molecules on the right (2 vs 4).' },
        ],
        questions: [
          {
            id: 'q_c3_1', topicId: 'chem_3_1', unitId: 'chem_u3', difficulty: 'Core',
            question: 'Why does increasing temperature speed up a chemical reaction?',
            options: [
              'It lowers the activation energy',
              'Particles move faster, collide more frequently, and more collisions exceed activation energy',
              'It increases the mass of reactants',
              'It acts as a catalyst',
            ],
            correctIndex: 1,
            explanation: 'Higher kinetic energy raises collision frequency and the proportion of successful collisions with E ≥ Ea.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'chem_u4',
    number: 4,
    title: 'Organic Chemistry & Chemical Analysis',
    description: 'Fractional distillation, cracking, alkanes/alkenes/alcohols/carboxylic acids, polymers & ion tests.',
    topics: [
      {
        id: 'chem_4_1',
        unitId: 'chem_u4',
        code: 'C4.1',
        title: 'Hydrocarbons, Alcohols, Polymers & Ion Tests',
        subtitle: 'Cracking, addition vs condensation polymerisation, esterification & flame/precipitate tests',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish alkanes (CₙH₂ₙ₊₂) from alkenes (CₙH₂ₙ, bromine water test).',
          'Compare addition polymerisation (poly(ethene)) vs condensation polymerisation (nylon/PET, loses H₂O).',
          'Recall cation (NaOH/NH₃), anion (AgNO₃/BaCl₂), and gas tests.',
        ],
        keyTerms: [
          { term: 'Cracking', definition: 'Breaking long-chain alkanes into shorter alkanes and alkenes using heat and a catalyst.' },
          { term: 'Condensation Polymerisation', definition: 'Joining monomers with two functional groups while eliminating a small molecule such as H₂O.' },
        ],
        notes: [
          {
            heading: 'Key Chemical Tests',
            summary: 'When describing the alkene test, state: "Add bromine water; it turns from orange-brown to colourless" (never say "clear"!).',
          },
        ],
        flashcards: [
          { id: 'fc_c4_1', topicId: 'chem_4_1', category: 'Application', front: 'What is the chemical test for an unsaturated alkene?', back: 'Shake with bromine water — changes from orange-brown to colourless.' },
        ],
        questions: [
          {
            id: 'q_c4_1', topicId: 'chem_4_1', unitId: 'chem_u4', difficulty: 'Extended',
            question: 'Which compound decolourises aqueous bromine rapidly at room temperature?',
            options: ['Ethane (C₂H₆)', 'Propane (C₃H₈)', 'Ethene (C₂H₄)', 'Methane (CH₄)'], correctIndex: 2,
            explanation: 'Ethene is an unsaturated alkene containing a C=C double bond that undergoes addition with bromine.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const BIOLOGY_UNITS: SyllabusUnit[] = [
  {
    id: 'bio_u1',
    number: 1,
    title: 'Cells, Enzymes & Membrane Transport',
    description: 'Cell organelles, magnification, diffusion, osmosis, active transport & enzyme kinetics.',
    topics: [
      {
        id: 'bio_1_1',
        unitId: 'bio_u1',
        code: 'B1.1',
        title: 'Membrane Transport & Enzymes',
        subtitle: 'Diffusion, osmosis, active transport & lock-and-key enzyme specificity',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate magnification using I = A × M and convert mm to µm (× 1,000).',
          'Distinguish passive diffusion/osmosis from energy-requiring active transport.',
          'Explain how temperature and pH affect enzyme active site shape (denaturation).',
        ],
        keyTerms: [
          { term: 'Osmosis', definition: 'Net movement of water molecules from higher water potential to lower water potential across a partially permeable membrane.' },
          { term: 'Denatured', definition: 'Permanent change in an enzyme’s active site shape due to extreme heat or pH so substrate no longer fits.' },
        ],
        notes: [
          {
            heading: 'Active Transport & Enzyme Denaturation',
            summary: 'Active transport moves ions against a concentration gradient using ATP energy from respiration.',
            formula: {
              label: 'Magnification Equation',
              expression: 'Magnification = Image Size ÷ Actual Size  (1 mm = 1,000 µm)',
              example: 'An image is 40 mm wide and actual cell size is 80 µm (0.08 mm). M = 40 ÷ 0.08 = ×500.',
            },
            examinerTip: 'Never say an enzyme is "killed" at high temperatures—enzymes are protein molecules, not living organisms. Say "denatured"!',
          },
        ],
        flashcards: [
          { id: 'fc_b1_1', topicId: 'bio_1_1', category: 'Definition', front: 'How does Active Transport differ from Diffusion?', back: 'Active transport moves substances AGAINST a concentration gradient (low -> high) and requires ATP energy from respiration.' },
          { id: 'fc_b1_2', topicId: 'bio_1_1', category: 'Application', front: 'What happens to a plant cell placed in pure water?', back: 'Water enters by osmosis; the cell becomes turgid, and the tough cellulose cell wall prevents bursting.' },
        ],
        questions: [
          {
            id: 'q_b1_1', topicId: 'bio_1_1', unitId: 'bio_u1', difficulty: 'Core',
            question: 'How do root hair cells absorb mineral ions from soil where soil concentration is lower than inside the cell?',
            options: ['Osmosis', 'Diffusion', 'Active transport', 'Transpiration'], correctIndex: 2,
            explanation: 'Moving minerals against a concentration gradient requires active transport using energy from respiration.', marks: 1,
          },
          {
            id: 'q_b1_2', topicId: 'bio_1_1', unitId: 'bio_u1', difficulty: 'Extended',
            question: 'Why does amylase stop digesting starch at 75°C?',
            options: [
              'The starch freezes',
              'Heat breaks bonds in the enzyme, changing the active site shape (denaturation)',
              'The enzyme dies',
              'pH drops to 1',
            ],
            correctIndex: 1,
            explanation: 'High thermal energy disrupts bonds maintaining the 3D structure, altering the active site so substrate can no longer bind.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u2',
    number: 2,
    title: 'Nutrition, Transport & Gas Exchange',
    description: 'Photosynthesis, human digestion, heart/blood vessels, xylem/phloem & alveoli.',
    topics: [
      {
        id: 'bio_2_1',
        unitId: 'bio_u2',
        code: 'B2.1',
        title: 'Photosynthesis, Transport & Circulation',
        subtitle: 'Limiting factors, double circulation, xylem vs phloem & transpiration stream',
        estimatedMinutes: 15,
        learningObjectives: [
          'Write balanced equations for photosynthesis and explain limiting factors.',
          'Compare arteries, veins, and capillaries, plus xylem (water/minerals up) vs phloem (sucrose translocation).',
        ],
        keyTerms: [
          { term: 'Translocation', definition: 'Movement of sucrose and amino acids in phloem from sources (leaves) to sinks (roots/fruits).' },
          { term: 'Transpiration', definition: 'Loss of water vapour from plant leaves by evaporation through mesophyll surfaces and diffusion through stomata.' },
        ],
        notes: [
          {
            heading: 'Blood Vessels & Plant Transport',
            summary: 'Higher temperature, wind speed, and light intensity speed up transpiration; high humidity slows it down by flattening the water vapour gradient.',
          },
        ],
        flashcards: [
          { id: 'fc_b2_1', topicId: 'bio_2_1', category: 'Definition', front: 'Why does the left ventricle have a thicker muscular wall than the right ventricle?', back: 'It pumps oxygenated blood at higher pressure all around the entire systemic body, whereas the right pumps only to nearby lungs.' },
        ],
        questions: [
          {
            id: 'q_b2_1', topicId: 'bio_2_1', unitId: 'bio_u2', difficulty: 'Core',
            question: 'Which environmental change DECREASES the rate of transpiration from a leafy shoot?',
            options: ['Higher air temperature', 'Stronger wind', 'Higher atmospheric humidity', 'Brighter sunlight'], correctIndex: 2,
            explanation: 'High humidity reduces the water vapour concentration gradient between air spaces inside the leaf and outside air.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u3',
    number: 3,
    title: 'Respiration, Coordination & Homeostasis',
    description: 'Aerobic/anaerobic respiration, nervous reflexes, hormones, thermoregulation & kidneys.',
    topics: [
      {
        id: 'bio_3_1',
        unitId: 'bio_u3',
        code: 'B3.1',
        title: 'Respiration, Reflex Arc & Homeostasis',
        subtitle: 'Oxygen debt, synapse transmission, insulin/glucagon & negative feedback',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare aerobic vs anaerobic respiration in mammals and yeast, plus oxygen debt.',
          'Trace a reflex arc (receptor -> sensory -> relay -> motor -> effector) and insulin blood-glucose control.',
        ],
        keyTerms: [
          { term: 'Oxygen Debt', definition: 'Extra oxygen required after vigorous exercise to break down accumulated lactic acid in the liver.' },
          { term: 'Homeostasis', definition: 'Maintenance of a constant internal environment (blood glucose, temperature, water potential) via negative feedback.' },
        ],
        notes: [
          {
            heading: 'Aerobic vs Anaerobic & Negative Feedback',
            summary: 'When blood glucose rises, pancreas secretes insulin so liver converts glucose into insoluble glycogen for storage.',
          },
        ],
        flashcards: [
          { id: 'fc_b3_1', topicId: 'bio_3_1', category: 'Application', front: 'How does vasodilation help cool the body when hot?', back: 'Arterioles near the skin surface widen, allowing more blood near the surface so more thermal energy radiates to the air.' },
        ],
        questions: [
          {
            id: 'q_b3_1', topicId: 'bio_3_1', unitId: 'bio_u3', difficulty: 'Core',
            question: 'What is produced during anaerobic respiration in human muscle cells?',
            options: ['Ethanol and CO₂', 'Lactic acid', 'Glucose and oxygen', 'Water only'], correctIndex: 1,
            explanation: 'Vigorous muscle contraction produces lactic acid without oxygen, causing muscle fatigue and oxygen debt.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'bio_u4',
    number: 4,
    title: 'Genetics, Evolution & Ecology',
    description: 'Mitosis/meiosis, monohybrid crosses, sex linkage, natural selection & carbon/nitrogen cycles.',
    topics: [
      {
        id: 'bio_4_1',
        unitId: 'bio_u4',
        code: 'B4.1',
        title: 'Inheritance, Natural Selection & Nutrient Cycles',
        subtitle: 'Punnett squares, mitosis vs meiosis, antibiotic resistance & eutrophication',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish mitosis (diploid growth/clones) from meiosis (haploid varied gametes).',
          'Solve monohybrid and codominant genetic crosses.',
          'Explain natural selection and eutrophication step by step.',
        ],
        keyTerms: [
          { term: 'Allele', definition: 'An alternative form of a gene (e.g., dominant T or recessive t).' },
          { term: 'Eutrophication', definition: 'Fertiliser leaching -> algal bloom -> blocked sunlight -> plant death -> bacterial respiration -> oxygen depletion -> fish death.' },
        ],
        notes: [
          {
            heading: 'Monohybrid Crosses & Eutrophication',
            summary: 'Two heterozygous parents (Tt × Tt) produce a classic 3:1 dominant-to-recessive phenotype ratio.',
          },
        ],
        flashcards: [
          { id: 'fc_b4_1', topicId: 'bio_4_1', category: 'Definition', front: 'Distinguish Mitosis from Meiosis.', back: 'Mitosis produces 2 genetically identical diploid cells; Meiosis produces 4 genetically varied haploid gametes.' },
        ],
        questions: [
          {
            id: 'q_b4_1', topicId: 'bio_4_1', unitId: 'bio_u4', difficulty: 'Extended',
            question: 'In pea plants, tall (T) is dominant over dwarf (t). Two heterozygous tall plants (Tt × Tt) are crossed. What percentage of offspring are expected to be dwarf?',
            options: ['0%', '25%', '50%', '75%'], correctIndex: 1,
            explanation: 'Punnett square gives TT, Tt, Tt, tt — 1 out of 4 (25%) is homozygous recessive (tt, dwarf).', marks: 2,
          },
        ],
      },
    ],
  },
];
