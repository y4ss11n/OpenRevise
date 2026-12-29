import type { RevisionBlock } from '../../../types/study';

export const MATHS_ENRICHMENT: Record<string, RevisionBlock[]> = {
  // === IGCSE MATHS (0580 / 4MA1) ===
  math_1_1: [
    {
      heading: 'Worked Walkthrough: Indices, Surds & Reverse Percentages',
      summary: 'Follow exact algebraic steps without rounding intermediate values when combining index laws, surds, and percentage multipliers.',
      points: [
        'Fractional & negative indices: 27^(-2/3) = 1 ÷ (∛27)² = 1 ÷ 3² = 1/9. Always take the root BEFORE raising to the power to keep numbers small.',
        'Rationalising the denominator (conjugate): multiply 6 ÷ (3 - √3) by (3 + √3)/(3 + √3) → 6(3 + √3) ÷ (9 - 3) = 3 + √3.',
        'Reverse percentage: if a jacket costs $84 after a 30% discount, $84 = 70% = 0.70 × Original → Original = 84 ÷ 0.70 = $120 (never add 30% of 84!).',
        'Compound interest: $2,000 at 4% p.a. for 3 years = 2000 × 1.04³ = $2,249.73 (interest earned = $249.73).',
      ],
      examinerTip: 'Never compute 30% of the discounted price during a reverse-percentage question — always divide by the decimal multiplier (e.g. 0.70 or 1.15).',
    },
  ],
  math_1_2: [
    {
      heading: 'Upper & Lower Bounds Rules (All Four Operations)',
      summary: 'When a value x is rounded to interval w, its lower bound is x - w/2 and upper bound is x + w/2.',
      comparison: {
        headers: ['Operation', 'To Find Maximum (Upper Bound)', 'To Find Minimum (Lower Bound)'],
        rows: [
          ['a + b', 'UB(a) + UB(b)', 'LB(a) + LB(b)'],
          ['a - b', 'UB(a) - LB(b)', 'LB(a) - UB(b)'],
          ['a × b (positive)', 'UB(a) × UB(b)', 'LB(a) × LB(b)'],
          ['a ÷ b (positive)', 'UB(a) ÷ LB(b)', 'LB(a) ÷ UB(b)'],
        ],
      },
      points: [
        'To prove a value is correct to k s.f. or d.p., calculate BOTH upper and lower bounds and show they both round to the exact same answer.',
        'Worked example: A = 12.4 (1 d.p.) → [12.35, 12.45). B = 4.0 (1 d.p.) → [3.95, 4.05). Max(A - B) = 12.45 - 3.95 = 8.50.',
        'Direct proportion: y ∝ xⁿ ⇒ y = kxⁿ. Inverse proportion: y ∝ 1/xⁿ ⇒ y = k/xⁿ. Substitute the given pair FIRST to find k, then write the formula before solving.',
      ],
    },
    {
      heading: 'Common Exam Mistakes & Mark-Scheme Checklist',
      summary: 'Bound questions typically award 3–4 marks — one for stating the exact bounds, one for picking the right combination, and one for the final value.',
      points: [
        'Write down the half-unit bounds (e.g. 12.35 and 12.45, NOT 12.44) immediately before substituting.',
        'Check whether proportion is linear (x), squared (x²), or cubed (x³) — read wording like “inversely proportional to the square of r” carefully.',
      ],
    },
  ],
  math_1_3: [
    {
      heading: 'Prime Factor Trees, HCF, LCM & Standard Form',
      summary: 'Express every number as a product of prime factors first, then use exponents or Venn diagrams to avoid missing shared factors.',
      points: [
        'HCF = product of COMMON primes raised to their LOWEST power. LCM = product of ALL primes raised to their HIGHEST power.',
        'Worked example: 60 = 2² × 3 × 5 and 90 = 2 × 3² × 5 → HCF = 2 × 3 × 5 = 30; LCM = 2² × 3² × 5 = 180.',
        'Standard form A × 10ⁿ requires 1 ≤ A < 10. For addition/subtraction without a calculator, convert both numbers to the same power of 10 first.',
        'Compound rates: Speed = Distance ÷ Time (check minutes vs hours: 45 min = 0.75 h, NOT 0.45 h!). Density = Mass ÷ Volume.',
      ],
    },
    {
      heading: 'Quick Exam Check',
      summary: 'Units and rounding are the easiest marks lost on Paper 2 and Paper 4.',
      points: [
        'Convert currency/unit chains step-by-step using clear ratios rather than guessing multiply vs divide.',
        'Keep at least 4–5 significant figures in working steps, then round only at the very final line.',
      ],
    },
  ],
  math_2_1: [
    {
      heading: 'Choosing the Right Quadratic Method',
      summary: 'Match each quadratic equation directly to the fastest, most reliable algebraic method.',
      comparison: {
        headers: ['Signal in Question', 'Best Method', 'Key Check'],
        rows: [
          ['Simple integer/fraction roots', 'Factorise: (px + q)(rx + s) = 0', 'Expand brackets to verify middle term'],
          ['“Give answers to 2 d.p.” / surds', 'Quadratic formula', 'Put (-b) and b² in brackets on calculator'],
          ['“Write as a(x + p)² + q” / turning pt', 'Complete the square', 'Turning point is (-p, q), NOT (+p, q)'],
          ['Difference of two squares', 'a² - b² = (a - b)(a + b)', 'Factorise coefficients too (e.g. 9x² = (3x)²)'],
        ],
      },
      points: [
        'Worked algebraic fraction: (x² - 9) ÷ (x² + 5x + 6) = [(x - 3)(x + 3)] ÷ [(x + 2)(x + 3)] = (x - 3) ÷ (x + 2).',
        'When solving simultaneous linear + quadratic equations, isolate one variable from the linear equation, substitute, simplify to = 0, and find BOTH paired coordinates.',
      ],
    },
    {
      heading: 'Common Exam Mistakes',
      summary: 'Protect method marks by keeping algebraic layout spotless.',
      points: [
        'Never divide both sides by x in x² = 5x — you lose the solution x = 0! Always rearrange to x(x - 5) = 0.',
        'Never cancel individual added terms across a fraction bar (e.g. (x + 3)/3 ≠ x + 1).',
      ],
    },
  ],
  math_2_2: [
    {
      heading: 'Functions, Inverse Functions & Sequences Step-by-Step',
      summary: 'Master composite order, inverse swapping, and nth-term formulas for linear and quadratic sequences.',
      points: [
        'Composite functions read RIGHT to LEFT: fg(x) means put g(x) INSIDE f(x). Usually fg(x) ≠ gf(x).',
        'Inverse function f⁻¹(x): write y = f(x), swap x and y, then rearrange to make y the subject.',
        'Quadratic sequence nth term (an² + bn + c): compute 2nd differences (always constant). Then a = (2nd diff) ÷ 2; subtract an² from the original terms to leave a simple linear sequence bn + c.',
        'Linear inequality rule: whenever you multiply or divide BOTH sides by a negative number, FLIP the inequality sign.',
      ],
    },
    {
      heading: 'Graphing Linear Inequalities Checklist',
      summary: 'Follow three consistent steps for shaded-region questions.',
      points: [
        'Draw < or > with a DASHED line; draw ≤ or ≥ with a SOLID line.',
        'Test a simple point like (0, 0) to confirm which side satisfies the inequality, and clearly label the wanted region R.',
      ],
    },
  ],
  math_2_3: [
    {
      heading: 'Coordinate Geometry Toolkit',
      summary: 'Memorise the four core formulas that unlock every straight-line geometry problem.',
      comparison: {
        headers: ['Property', 'Formula', 'Worked Example: A(2, 3), B(6, 11)'],
        rows: [
          ['Gradient m', '(y₂ - y₁) ÷ (x₂ - x₁)', '(11 - 3) ÷ (6 - 2) = 2'],
          ['Midpoint M', '((x₁ + x₂)/2, (y₁ + y₂)/2)', '(4, 7)'],
          ['Length AB', '√[(x₂ - x₁)² + (y₂ - y₁)²]', '√(4² + 8²) = √80 ≈ 8.94'],
          ['Perpendicular line', 'm₁ × m₂ = -1', 'm₂ = -1/2 (negative reciprocal)'],
        ],
      },
      points: [
        'Parallel lines have identical gradients (m₁ = m₂). Perpendicular lines meet at 90° and have gradients that multiply to -1.',
        'To find the perpendicular bisector of AB: find midpoint M, find gradient m of AB, take negative reciprocal -1/m, then substitute M into y = mx + c.',
      ],
    },
    {
      heading: 'Simultaneous Equations Strategy',
      summary: 'Eliminate cleanly and always check your final pair in BOTH original equations.',
      points: [
        'Same sign before matching coefficients → SUBTRACT. Opposite signs → ADD (“Same Signs Subtract”).',
        'Give answers clearly as paired values (e.g. x = 3, y = -2) — do not leave them separated or swapped.',
      ],
    },
  ],
  math_3_1_geom: [
    {
      heading: 'Polygons & Similarity Scale Factors (Length, Area, Volume)',
      summary: 'Never apply a length scale factor directly to areas or volumes — always square for area and cube for volume.',
      comparison: {
        headers: ['Quantity', 'Scale Factor Rule', 'Example if Length Ratio = 1 : 3'],
        rows: [
          ['Length / Perimeter', 'k', '1 : 3'],
          ['Area / Surface Area', 'k²', '1² : 3² = 1 : 9'],
          ['Volume / Capacity (same material)', 'k³', '1³ : 3³ = 1 : 27'],
        ],
      },
      points: [
        'Polygon interior angles sum = (n - 2) × 180°. Sum of EXTERIOR angles of ANY convex polygon = 360°.',
        'Regular polygon quick trick: exterior angle = 360° ÷ n, interior angle = 180° - exterior angle.',
        'Parallel line angles: Alternate (Z-angles, equal), Corresponding (F-angles, equal), Co-interior/Allied (C-angles, sum to 180°).',
      ],
    },
    {
      heading: 'Proving Similarity vs Congruence',
      summary: 'Always state the exact mathematical reason, not “they look the same”.',
      points: [
        'Congruence conditions: SSS, SAS, ASA, RHS (remember AAA only proves similarity, NOT congruence!).',
        'Similarity condition: all three angles equal (AA/AAA), OR all three pairs of sides in the exact same ratio.',
      ],
    },
  ],
  math_3_2: [
    {
      heading: 'How to Tackle Multi-Step Circle Theorem Questions',
      summary: 'Write the exact geometric theorem name beside every angle you calculate — Cambridge and Edexcel often award 1 mark strictly for the wording.',
      points: [
        'Look first for: (1) a diameter (creates a 90° angle at the circumference), (2) two radii (isosceles triangle with equal base angles), (3) a tangent meeting a radius (90°), (4) two tangents from one external point (equal length).',
        'Alternate segment theorem spotter: look for a tangent touching one vertex of a triangle inscribed inside the circle.',
        'Cyclic quadrilateral check: confirm ALL FOUR vertices actually touch the circumference before saying opposite angles add to 180°!',
      ],
    },
  ],
  math_3_3: [
    {
      heading: 'Essential 2D & 3D Mensuration Formulas',
      summary: 'Double-check whether the question gives radius (r) or diameter (d), and keep π exact until the final rounding line.',
      comparison: {
        headers: ['Shape', 'Area / Surface Area', 'Volume / Arc'],
        rows: [
          ['Sector (angle θ°)', '(θ/360) × πr²', 'Arc = (θ/360) × 2πr'],
          ['Cylinder', '2πr² + 2πrh (closed)', 'πr²h'],
          ['Cone (slant height l)', 'πr² + πrl (closed)', '(1/3)πr²h'],
          ['Sphere / Hemisphere', '4πr² / 3πr² (closed)', '(4/3)πr³ / (2/3)πr³'],
        ],
      },
      points: [
        'Slant height of a cone uses Pythagoras: l = √(r² + h²). Do NOT mix vertical height h and slant height l.',
        'Unit conversions trap: 1 m² = 100² = 10,000 cm²; 1 m³ = 100³ = 1,000,000 cm³ = 1,000 litres; 1 cm³ = 1 mL.',
      ],
    },
    {
      heading: 'Composite Solids Strategy',
      summary: 'Break unfamiliar shapes into familiar prisms, cylinders, cones, or hemispheres before calculating.',
      points: [
        'For total surface area of joined solids, DO NOT include the hidden internal base face where the two shapes are glued together.',
        'For hollow pipes or frustums, subtract the small inner volume from the large outer volume.',
      ],
    },
  ],
  math_4_1_trig: [
    {
      heading: 'Bearings & Angle of Elevation/Depression Walkthrough',
      summary: 'Combine North lines, parallel-line angles, and SOHCAHTOA carefully on navigation questions.',
      points: [
        'Always write bearings with 3 digits measured CLOCKWISE from North (e.g. 048°, NOT 48°).',
        'Return bearing rule: if bearing of B from A is < 180°, add 180°. If ≥ 180°, subtract 180°.',
        'Angle of depression from a cliff down to a boat equals the angle of elevation from the boat up to the cliff (alternate Z-angles).',
      ],
    },
  ],
  math_3_1: [
    {
      heading: 'When to Use Sine Rule, Cosine Rule & Area Formula',
      summary: 'Match what you know about any non-right-angled triangle directly to the right formula.',
      points: [
        'Matching opposite pair (angle + opposite side) known → SINE RULE: a/sin A = b/sin B.',
        'Two sides + INCLUDED angle (SAS) OR all three sides (SSS) → COSINE RULE: a² = b² + c² - 2bc cos A.',
        'Remember the ambiguous case of Sine Rule: if finding an obtuse angle, compute 180° - acute angle.',
        'Triangle area (SAS): Area = ½ab sin C — never forget the ½!',
      ],
    },
  ],
  math_4_3: [
    {
      heading: '3D Trigonometry Step-by-Step Method',
      summary: 'Solve 3D problems by slicing the solid into two simple flat right-angled triangles.',
      points: [
        'Identify the vertical height line and its projection (shadow) on the horizontal base plane.',
        'Step 1: use Pythagoras on the base rectangle/triangle to find the diagonal length across the floor.',
        'Step 2: draw a separate 2D right-angled triangle containing that floor diagonal, the vertical height, and the required angle to the base.',
        'For trig graphs: sin x & cos x have period 360° and amplitude 1 (between -1 and +1); tan x has period 180° with vertical asymptotes at 90°, 270°.',
      ],
    },
    {
      heading: 'Solving Trig Equations (0° to 360°)',
      summary: 'Every sin/cos equation in 0°–360° usually has TWO solutions!',
      points: [
        'sin θ: second solution = 180° - θ (e.g. sin θ = 0.5 → 30° and 150°).',
        'cos θ: second solution = 360° - θ (e.g. cos θ = 0.5 → 60° and 300°).',
        'tan θ: second solution = 180° + θ (e.g. tan θ = 1 → 45° and 225°).',
      ],
    },
  ],
  math_5_1: [
    {
      heading: 'Exact Descriptions for All Four Transformations',
      summary: 'Missing even one required detail (like “about the origin” or “centre of enlargement”) costs 1 full mark every time.',
      comparison: {
        headers: ['Transformation', 'Required Details for Full Marks', 'Common Mistake'],
        rows: [
          ['Translation', '“Translation by column vector (x, y)”', 'Writing words instead of a column vector'],
          ['Reflection', '“Reflection in the line [equation]”', 'Forgetting x = k vs y = k'],
          ['Rotation', 'Angle + Direction (CW/ACW) + Centre (x, y)', 'Omitting direction or centre'],
          ['Enlargement', 'Scale factor (negative flips!) + Centre (x, y)', 'Mixing up object → image order'],
        ],
      },
      points: [
        'Quick line check: y = x goes diagonally bottom-left to top-right; y = -x goes top-left to bottom-right.',
        'To find a centre of enlargement, draw straight rays connecting corresponding vertices (A→A′, B→B′) — they intersect at the centre.',
      ],
    },
    {
      heading: 'Negative & Fractional Scale Factors',
      summary: 'A negative scale factor flips the shape 180° onto the opposite side of the centre.',
      points: [
        'Measure distance from centre to vertex, multiply by |k|, and step in the OPPOSITE direction for negative k.',
      ],
    },
  ],
  math_5_2: [
    {
      heading: 'Vector Geometry & Collinearity Proofs',
      summary: 'Vectors represent both magnitude (length) and direction — reversing the travel direction flips the sign.',
      points: [
        'Key triangle identity: vector AB = OB - OA (“end minus start”). Magnitude |a| = √(x² + y²).',
        'To show two vectors are PARALLEL, prove one is a scalar multiple of the other (e.g. PQ = 2 × RS).',
        'To show three points A, B, C are COLLINEAR (on one straight line): prove AB = k × BC AND state that they share the common point B.',
        'Ratios on lines: if M divides AB in ratio 2 : 3, then AM = (2/5) AB — always add the ratio parts (2 + 3 = 5) for the denominator!',
      ],
    },
    {
      heading: 'Notation Tip',
      summary: 'Make your vector notation unambiguous for examiners.',
      points: [
        'Write column vectors vertically with brackets, never with a horizontal fraction bar.',
        'Underline lowercase vector letters (e.g. a, b) when writing on paper so they are clearly distinguished from scalars.',
      ],
    },
  ],
  math_5_3: [
    {
      heading: 'Set Notation Cheat Sheet',
      summary: 'Read Venn diagram symbols calmly before shading or counting.',
      points: [
        'A ∩ B (intersection): in BOTH A and B. A ∪ B (union): in A, B, or both.',
        'A′ (complement): everything OUTSIDE A (remember the outer box inside ξ!).',
        'n(A): the NUMBER of elements inside set A (a single integer, NOT a list of elements).',
        'x ∈ A means x is a member of A; A ⊆ B means A is a subset of B; ∅ means empty set.',
      ],
    },
    {
      heading: 'Filling Venn Diagrams Without Double-Counting',
      summary: 'Always work from the inside outward.',
      points: [
        'Fill the centre intersection (A ∩ B ∩ C) FIRST, then subtract it when filling pairwise overlaps, then single circles, then the outside box.',
        'Check that ALL numbers placed in the diagram add up to n(ξ).',
      ],
    },
  ],
  math_4_1: [
    {
      heading: 'Probability Trees & Conditional Probability',
      summary: 'Distinguish “with replacement” (constant denominators) from “without replacement” (denominators decrease by 1).',
      points: [
        'Multiply ALONG branches for AND events; ADD down branch outcomes for OR events.',
        'Each split of branches from any single node must always sum to 1 (e.g. 3/8 + 5/8 = 1).',
        '“At least one” shortcut: P(at least one) = 1 - P(none). Much faster and avoids missing branches!',
        'Conditional wording: “given that…” shrinks the denominator to ONLY the group satisfying the condition.',
      ],
    },
    {
      heading: 'Common Exam Mistakes',
      summary: 'Double-check whether probabilities are requested as fractions, decimals, or percentages.',
      points: [
        'Never write probability as a ratio (2:5) or word (“likely”) — always give a value between 0 and 1.',
      ],
    },
  ],
  math_6_2: [
    {
      heading: 'Grouped Mean, Spread & Cumulative Frequency Curves',
      summary: 'Always read cumulative frequency curves accurately from the vertical axis before projecting down to the horizontal axis.',
      points: [
        'Estimated mean from grouped table = Σ(midpoint × frequency) ÷ Σ(frequency). Always use the midpoint of each interval!',
        'Median = value at (n/2). Lower quartile Q₁ = value at (n/4). Upper quartile Q₃ = value at (3n/4). Interquartile range IQR = Q₃ - Q₁.',
        'Plot cumulative frequency points at the UPPER boundary of each class interval, and join with a smooth S-curve.',
        'Compare two distributions with TWO statements: (1) an average (median/mean) in context, and (2) a measure of spread/consistency (IQR/range).',
      ],
    },
    {
      heading: 'Exam Trap',
      summary: 'Check “more than” questions carefully on cumulative frequency graphs.',
      points: [
        'If asked “how many scored MORE than 60?”, read the CF value at 60 and subtract it from total n!',
      ],
    },
  ],
  math_6_3: [
    {
      heading: 'Histograms & Frequency Density Explained',
      summary: 'On a histogram, the AREA of each bar (not its height!) represents frequency.',
      formula: {
        label: 'Frequency Density',
        expression: 'Frequency Density = Frequency ÷ Class Width',
        example: '18 students in 20 ≤ t < 35 (width = 15) → FD = 18 ÷ 15 = 1.2.',
      },
      points: [
        'To read frequency back from a histogram: Frequency = Bar Width × Bar Height (FD).',
        'Scatter graphs: describe correlation as strong/weak positive, negative, or zero correlation. Draw a line of best fit with roughly equal points above and below it.',
        'Avoid extrapolation: predictions far outside the plotted data range are unreliable.',
      ],
    },
    {
      heading: 'Quick Checklist',
      summary: 'Keep histogram axes clearly labelled and evenly scaled.',
      points: [
        'Check unequal class widths carefully — e.g. 0–10 has width 10, while 10–30 has width 20 (twice as wide!).',
      ],
    },
  ],

  // === ADDITIONAL MATHS (0606) ===
  am_1_1: [
    {
      heading: 'Domain, Range & Modulus Graphs',
      summary: 'The domain of f⁻¹(x) equals the range of f(x), and the range of f⁻¹(x) equals the domain of f(x).',
      points: [
        'Restricting a quadratic to one side of its turning point makes it one-to-one so an inverse exists.',
        'Graphing y = |f(x)|: reflect any portion of y = f(x) BELOW the x-axis upward above the x-axis, leaving positive parts unchanged.',
        'Solving |ax + b| = |cx + d|: square both sides OR solve ax + b = ±(cx + d), then ALWAYS substitute back to reject extraneous roots!',
      ],
    },
    {
      heading: 'Modulus Inequality Trap',
      summary: 'Sketch both graphs on the same axes to confirm which intervals satisfy < or >.',
      points: [
        'For |x - a| < b: -b < x - a < b (single closed interval). For |x - a| > b: two separate outside intervals.',
      ],
    },
  ],
  am_1_2: [
    {
      heading: 'Discriminant (b² - 4ac) Decision Table',
      summary: 'Use the discriminant immediately whenever a question mentions “two distinct roots”, “tangent”, “equal roots”, or “does not intersect”.',
      comparison: {
        headers: ['Condition', 'Roots / Intersections', 'Visual Meaning'],
        rows: [
          ['b² - 4ac > 0', '2 real distinct roots', 'Curve crosses x-axis twice'],
          ['b² - 4ac = 0', '1 repeated real root', 'Line is tangent / touches curve'],
          ['b² - 4ac < 0', 'No real roots', 'Curve stays completely above/below x-axis'],
          ['b² - 4ac ≥ 0', 'Real roots (distinct or equal)', 'Includes tangent boundary'],
        ],
      },
      points: [
        'To solve line-curve tangency: set y₁ = y₂, rearrange to Ax² + Bx + C = 0, then apply B² - 4AC = 0.',
        'Always sketch the quadratic parabola before writing the final range of a quadratic inequality.',
      ],
    },
  ],
  am_1_3: [
    {
      heading: 'Factor & Remainder Theorems in Practice',
      summary: 'Plug x = a into P(x) to test factors cleanly before doing polynomial long division.',
      points: [
        'Remainder Theorem: when P(x) is divided by (ax - b), the remainder is P(b/a).',
        'Factor Theorem: (ax - b) is a factor of P(x) if and only if P(b/a) = 0.',
        'Solving a cubic equation: test ±1, ±2, ±3 to find one factor (x - r), divide P(x) by (x - r) (or equate coefficients) to leave a quadratic, then factorise or use the quadratic formula.',
      ],
    },
    {
      heading: 'Equating Coefficients Shortcut',
      summary: 'Faster and less error-prone than long division once you have one linear factor.',
      points: [
        'Write P(x) = (x - r)(Ax² + Bx + C), expand mentally to match x³, constant, and x² terms to read A, B, C directly.',
      ],
    },
  ],
  am_2_1: [
    {
      heading: 'Laws of Logarithms & Exponential Solving',
      summary: 'Convert between log form and index form seamlessly: logₐ(b) = c ⇔ aᶜ = b (requires b > 0, a > 0, a ≠ 1).',
      comparison: {
        headers: ['Law', 'Expression', 'Common Trap'],
        rows: [
          ['Product', 'log(xy) = log x + log y', 'log(x + y) ≠ log x + log y'],
          ['Quotient', 'log(x/y) = log x - log y', 'Divide insides, NOT logs'],
          ['Power', 'log(xⁿ) = n log x', 'Only works when power is on x alone'],
          ['Change of base', 'logₐ(b) = ln b ÷ ln a', 'Check base matches log button'],
        ],
      },
      points: [
        'Always check final answers back inside the original equation — reject any x that makes the inside of a log ≤ 0.',
        'Hidden quadratic trick: for 2^(2x) - 5 × 2ˣ + 4 = 0, substitute u = 2ˣ to solve u² - 5u + 4 = 0.',
      ],
    },
  ],
  am_2_2: [
    {
      heading: 'Linearising Non-Linear Laws (Y = mX + c)',
      summary: 'Turn curves into straight lines by taking logs so you can read constants directly from gradient and y-intercept.',
      points: [
        'Power law y = axⁿ → ln y = n ln x + ln a. Plot ln y against ln x: gradient m = n, y-intercept c = ln a (so a = eᶜ).',
        'Exponential law y = abˣ → ln y = (ln b)x + ln a. Plot ln y against x: gradient m = ln b (b = eᵐ), intercept c = ln a.',
        'To read a linear law directly from a straight-line graph given two points: find m and c first, then reverse the log or rearrangement back to y in terms of x.',
      ],
    },
    {
      heading: 'Check the Axes!',
      summary: 'Examiners routinely swap lg (base 10) and ln (base e).',
      points: [
        'If axes use lg y, then c = lg a gives a = 10ᶜ. If axes use ln y, c = ln a gives a = eᶜ.',
      ],
    },
  ],
  am_2_3: [
    {
      heading: 'Circular Measure in Radians',
      summary: 'Keep your calculator in RAD mode whenever using arc length, sector area, or calculus with trig functions!',
      formula: {
        label: 'Essential Radian Formulas',
        expression: 's = rθ   |   A(sector) = ½r²θ   |   A(segment) = ½r²(θ - sin θ)',
        example: '180° = π rad  |  90° = π/2  |  60° = π/3  |  45° = π/4  |  30° = π/6.',
      },
      points: [
        'Perimeter of a sector = r + r + s = 2r + rθ (do not forget the two straight radii!).',
        'Perimeter of a segment = arc length rθ + chord length 2r sin(θ/2).',
      ],
    },
    {
      heading: 'Mode Check',
      summary: 'The #1 Add Maths mark killer is leaving a calculator in DEG mode during a radian question.',
      points: [
        'Verify sin(π/6) = 0.5 quickly before starting any paper containing radians.',
      ],
    },
  ],
  am_3_1_trig: [
    {
      heading: 'Core Identities & Proving Workflow',
      summary: 'Work from the more complicated side (usually LHS) toward the simpler side using the two fundamental identities.',
      points: [
        'tan θ ≡ sin θ ÷ cos θ and sin²θ + cos²θ ≡ 1 (plus sec²θ = 1 + tan²θ, cosec²θ = 1 + cot²θ).',
        'Convert sec, cosec, cot into cos and sin early if stuck, then combine fractions with a common denominator.',
        'For equations like sin(2x - π/3) = 0.5, expand the working range FIRST (for 2x - π/3), find ALL angles, then solve for x.',
      ],
    },
    {
      heading: 'Never Divide by sin x or cos x!',
      summary: 'Factorise instead so you do not lose zero solutions.',
      points: [
        'For sin x cos x = sin x, rearrange to sin x(cos x - 1) = 0 rather than cancelling sin x.',
      ],
    },
  ],
  am_3_2: [
    {
      heading: 'Permutations, Combinations & Binomial Expansion',
      summary: 'First ask one question: does ORDER matter? If yes → nPr (arrangement). If no → nCr (selection).',
      points: [
        'Objects MUST stay together → glue them into 1 super-block, arrange blocks, then multiply by internal arrangements of the glued block.',
        'Objects CANNOT be together → Total arrangements minus “together” arrangements (or slot them into gaps).',
        'Binomial expansion general term: (a + b)ⁿ has (r + 1)-th term nCr × aⁿ⁻ʳ × bʳ.',
        'Independent-of-x term: combine powers of x from aⁿ⁻ʳ and bʳ, set the exponent equal to 0 to solve for r.',
      ],
    },
    {
      heading: 'Sign Check',
      summary: 'Negative signs inside binomial brackets cause most errors.',
      points: [
        'Always enclose negative terms inside brackets: e.g. (-2/x)ʳ so (-1)ʳ is preserved accurately.',
      ],
    },
  ],
  am_3_3: [
    {
      heading: 'Arithmetic & Geometric Progressions Toolkit',
      summary: 'Identify constant difference d (AP) vs constant ratio r (GP) before selecting formulas.',
      comparison: {
        headers: ['Property', 'Arithmetic (AP)', 'Geometric (GP)'],
        rows: [
          ['nth term', 'a + (n - 1)d', 'arⁿ⁻¹'],
          ['Sum of n terms', '(n/2)[2a + (n - 1)d]', 'a(1 - rⁿ) ÷ (1 - r)'],
          ['Sum to infinity', 'Does not converge', 'S∞ = a ÷ (1 - r), ONLY if |r| < 1'],
        ],
      },
      points: [
        'Test convergence: always state |r| < 1 explicitly when justifying why S∞ exists.',
        'Find common difference d = u₂ - u₁ and common ratio r = u₂ ÷ u₁ (check u₃/u₂ matches!).',
      ],
    },
  ],
  am_4_1: [
    {
      heading: 'Unit Vectors & Vector Geometry Steps',
      summary: 'To find a unit vector in the direction of v, divide v by its magnitude |v|.',
      points: [
        'Unit vector û = v ÷ |v|. For a vector of length k in the direction of v, compute k × û.',
        'Position vector equations: use OA + λ × AB to express any point along segment AB and equate i and j components separately.',
        'Two-variable intersection method: express point P along two different paths (using λ and μ), then solve simultaneous equations on i and j components.',
      ],
    },
    {
      heading: 'Check Your Final Answer',
      summary: 'Confirm magnitudes match expectations.',
      points: [
        'Verify your unit vector really has length 1: √(x² + y²) = 1.',
      ],
    },
  ],
  am_4_2: [
    {
      heading: 'Constant Velocity & Relative Position Vectors',
      summary: 'Any object moving with constant velocity v from initial position r₀ sits at r(t) = r₀ + tv.',
      points: [
        'Speed = |v| = √(vₓ² + vᵧ²). Direction/bearing uses trigonometry on the velocity triangle.',
        'Collision condition: set r_A(t) = r_B(t); solve t from the i-component AND verify the exact same t satisfies the j-component!',
        'Closest approach: minimise distance squared |r_A(t) - r_B(t)|² by setting relative position perpendicular to relative velocity (or completing the square).',
      ],
    },
  ],
  am_5_1: [
    {
      heading: 'Product, Quotient, Chain Rules & Stationary Points',
      summary: 'Master dy/dx applications: gradients, tangents/normals, connected rates of change, and second-derivative nature tests.',
      points: [
        'Chain rule: d/dx[f(g(x))] = f′(g(x)) × g′(x). Always multiply by the derivative of the inner bracket.',
        'Product rule: u × v′ + v × u′. Quotient rule: (v × u′ - u × v′) ÷ v² (order matters in quotient!).',
        'Connected rates of change: dy/dt = (dy/dx) × (dx/dt). Units help confirm which way fractions align.',
        'Stationary points (dy/dx = 0): d²y/dx² > 0 ⇒ minimum; d²y/dx² < 0 ⇒ maximum; d²y/dx² = 0 ⇒ check sign change of dy/dx either side.',
      ],
    },
  ],
  am_3_1: [
    {
      heading: 'Integration Rules, +C & Area Under Curves',
      summary: 'Integration reverses differentiation — never forget the constant +c on indefinite integrals.',
      points: [
        'Basic power: ∫ axⁿ dx = a × xⁿ⁺¹/(n + 1) + c (n ≠ -1). Special: ∫ (1/x) dx = ln|x| + c, ∫ eᵏˣ dx = (1/k) eᵏˣ + c.',
        'Reverse chain rule: ∫(ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ ÷ [a(n + 1)] + c.',
        'Area between curves: ∫(top curve - bottom curve) dx between intersection x-limits. Split integrals across x-intercepts so negative areas below the x-axis don’t cancel positive areas!',
      ],
    },
    {
      heading: 'Finding +C',
      summary: 'Use the given coordinate (x, y) on the curve right after integrating.',
      points: [
        'Write down the complete curve equation including the numeric value of c as your final answer.',
      ],
    },
  ],
  am_5_3: [
    {
      heading: 'Kinematics with Calculus (s, v, a Chain)',
      summary: 'Differentiate going DOWN the chain (s → v → a); integrate going UP (a → v → s).',
      points: [
        'Instantaneously at rest: solve v = 0. Maximum/minimum velocity: solve a = dv/dt = 0.',
        'Displacement vs TOTAL distance travelled: integrate v directly for displacement; if v changes sign (crosses 0 at t₁), compute |s(t₁) - s(0)| + |s(T) - s(t₁)|!',
        'Initial conditions (“starts from rest at origin”) mean v = 0 and s = 0 when t = 0.',
      ],
    },
    {
      heading: 'Exam Check',
      summary: 'Never forget units: m for s, m/s for v, m/s² for a.',
      points: [
        'Always check whether a question asks for “displacement” or “distance travelled in the first T seconds”.',
      ],
    },
  ],
};
