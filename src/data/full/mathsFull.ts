import type { SyllabusUnit } from '../../types/study';

export const MATHS_UNITS: SyllabusUnit[] = [
  {
    id: 'math_u1',
    number: 1,
    title: 'Number, Indices & Proportional Reasoning',
    description: 'Indices, surds, standard form, HCF/LCM, compound interest, reverse percentages, bounds & ratio.',
    topics: [
      {
        id: 'math_1_1',
        unitId: 'math_u1',
        code: 'M1.1',
        title: 'Indices, Surds & Percentages',
        subtitle: 'Index laws, compound interest, reverse percentages & rationalising denominators',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply positive, negative, zero, and fractional index laws to simplify expressions.',
          'Calculate compound growth/decay and recover original values using reverse percentage multipliers.',
          'Simplify surds and rationalise denominators of the form a/√b or a/(b + √c).',
        ],
        keyTerms: [
          { term: 'Reverse Percentage', definition: 'Dividing the final value by the percentage multiplier (e.g. ÷ 0.85 for a 15% discount) to recover the original amount.' },
          { term: 'Fractional Index', definition: 'a^(m/n) equals (ⁿ√a)^m; negative powers denote reciprocals: a^(-n) = 1 / a^n.' },
          { term: 'Rationalising the Denominator', definition: 'Multiplying numerator and denominator by a surd or conjugate to remove roots from the denominator.' },
        ],
        notes: [
          {
            heading: 'Compound Growth & Reverse Percentages',
            summary: 'Always convert percentage changes into decimal multipliers before multiplying or dividing.',
            points: [
              'An increase of r% uses multiplier (1 + r/100); a decrease of r% uses (1 - r/100).',
              'Simple interest adds fixed interest P × r × t ÷ 100 each year; compound interest multiplies by (1 + r/100)ⁿ.',
            ],
            formula: {
              label: 'Compound Interest',
              expression: 'A = P × (1 + r/100)ⁿ   (use - instead of + for decrease/decay)',
              example: '$2,500 at 4% p.a. compound interest for 3 years = 2500 × 1.04³ = $2,812.16.',
            },
            examinerTip: 'When a question says "after a 20% discount the price is $64", divide 64 by 0.80 (= $80). Never add 20% of $64.',
            diagram: {
              src: '/assets/diagrams/math_indices_surds_pct.svg',
              alt: 'Diagram showing laws of indices, surds rationalising steps, and percentage change multipliers.',
              caption: 'Core rules for index laws, surd simplification, and reverse/compound percentage multipliers.',
            },
          },
          {
            heading: 'Surds & Index Equations',
            summary: 'Express bases as common prime powers when solving exponential equations such as 8^x = 32.',
            points: [
              '√(ab) = √a × √b, e.g. √72 = √36 × √2 = 6√2.',
              'To rationalise 1/(3 + √2), multiply top and bottom by the conjugate (3 - √2).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_m1_1', topicId: 'math_1_1', category: 'Formula', front: 'Evaluate 27^(-2/3).', back: '1 / (∛27)² = 1 / 3² = 1/9.' },
          { id: 'fc_m1_2', topicId: 'math_1_1', category: 'Application', front: 'A jacket rises 12% to $168. Find the original price.', back: '$168 ÷ 1.12 = $150.' },
          { id: 'fc_m1_3', topicId: 'math_1_1', category: 'Formula', front: 'Rationalise 6 / √3.', back: '(6√3) / 3 = 2√3.' },
        ],
        questions: [
          {
            id: 'q_m1_1', topicId: 'math_1_1', unitId: 'math_u1', difficulty: 'Extended',
            question: 'After a 20% sale discount, a laptop costs $640. What was its original price?',
            options: ['$768', '$780', '$800', '$840'], correctIndex: 2,
            explanation: 'Original price = $640 ÷ 0.80 = $800.', marks: 2,
          },
          {
            id: 'q_m1_2', topicId: 'math_1_1', unitId: 'math_u1', difficulty: 'Extended',
            question: 'Evaluate 16^(3/4).',
            options: ['4', '8', '12', '64'], correctIndex: 1,
            explanation: 'Fourth root of 16 is 2, and 2³ = 8.', marks: 2,
          },
          {
            id: 'q_m1_3', topicId: 'math_1_1', unitId: 'math_u1', difficulty: 'Extended',
            question: 'Simplify √50 + √18.',
            options: ['√68', '8√2', '15√2', '4√2'], correctIndex: 1,
            explanation: '√50 = 5√2 and √18 = 3√2, so their sum is 8√2.', marks: 2,
          },
        ],
      },
      {
        id: 'math_1_2',
        unitId: 'math_u1',
        code: 'M1.2',
        title: 'Upper/Lower Bounds & Proportion',
        subtitle: 'Rounding error intervals, bound arithmetic & direct/inverse variation',
        estimatedMinutes: 14,
        learningObjectives: [
          'Write error intervals using inequalities a ≤ x < b for rounded measurements.',
          'Find upper and lower bounds of sums, differences, products, and quotients.',
          'Formulate equations for direct (y = kxⁿ) and inverse (y = k/xⁿ) proportion.',
        ],
        keyTerms: [
          { term: 'Upper Bound', definition: 'The maximum limit of a rounded measurement: rounded value + half the unit of accuracy.' },
          { term: 'Direct Proportion', definition: 'Two variables linked by y = kxⁿ where the ratio y/xⁿ remains constant.' },
          { term: 'Inverse Proportion', definition: 'Two variables linked by y = k/xⁿ where increasing x decreases y.' },
        ],
        notes: [
          {
            heading: 'Bounds Arithmetic Strategy',
            summary: 'Check whether each input should be maximised or minimised before performing division or subtraction.',
            comparison: {
              headers: ['Expression', 'Upper Bound', 'Lower Bound'],
              rows: [
                ['A + B', 'UB(A) + UB(B)', 'LB(A) + LB(B)'],
                ['A - B', 'UB(A) - LB(B)', 'LB(A) - UB(B)'],
                ['A ÷ B (positive)', 'UB(A) ÷ LB(B)', 'LB(A) ÷ UB(B)'],
              ],
            },
            examinerTip: 'Never round intermediate bounds before the final calculation step—use exact decimals like 14.55 and 14.65.',
            diagram: {
              src: '/assets/diagrams/math_bounds_proportion.svg',
              alt: 'Diagram illustrating upper and lower error bounds rules for arithmetic plus direct and inverse proportion.',
              caption: 'Bounds calculations (max/min combinations) alongside direct (y = kx) and inverse (y = k/x) proportion.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m1_2b', topicId: 'math_1_2', category: 'Formula', front: 'Length = 14.6 cm (1 d.p.). State the error interval.', back: '14.55 ≤ L < 14.65 cm.' },
          { id: 'fc_m1_2c', topicId: 'math_1_2', category: 'Application', front: 'How do you find the lower bound of A ÷ B?', back: 'Lower Bound(A) ÷ Upper Bound(B).' },
        ],
        questions: [
          {
            id: 'q_m1_2b', topicId: 'math_1_2', unitId: 'math_u1', difficulty: 'Extended',
            question: 'A rectangle has length 8 cm and width 5 cm to the nearest cm. What is the upper bound of its area?',
            options: ['40 cm²', '42.25 cm²', '46.75 cm²', '49.5 cm²'], correctIndex: 2,
            explanation: 'Upper bounds: 8.5 × 5.5 = 46.75 cm².', marks: 2,
          },
          {
            id: 'q_m1_2c', topicId: 'math_1_2', unitId: 'math_u1', difficulty: 'Extended',
            question: 'y is inversely proportional to x². When x = 2, y = 12. Find y when x = 4.',
            options: ['3', '6', '24', '48'], correctIndex: 0,
            explanation: 'k = yx² = 12 × 4 = 48. When x = 4, y = 48 / 16 = 3.', marks: 2,
          },
        ],
      },
      {
        id: 'math_1_3',
        unitId: 'math_u1',
        code: 'M1.3',
        title: 'HCF, LCM, Standard Form & Rates',
        subtitle: 'Prime factorisation, standard form operations, currency & speed-distance-time',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use prime factor trees to calculate HCF and LCM of integers.',
          'Add, subtract, multiply, and divide numbers in standard form A × 10ⁿ (1 ≤ A < 10).',
          'Convert compound units (km/h to m/s, cm² to m²) and solve exchange rate problems.',
        ],
        keyTerms: [
          { term: 'Standard Form', definition: 'Writing numbers as A × 10ⁿ where 1 ≤ A < 10 and n is an integer.' },
          { term: 'HCF vs LCM', definition: 'HCF takes lowest powers of shared prime factors; LCM takes highest powers of all prime factors.' },
        ],
        notes: [
          {
            heading: 'Compound Unit Conversions & Standard Form',
            summary: 'Remember to square or cube length conversion factors when converting areas or volumes.',
            points: [
              '1 m² = 100 × 100 = 10,000 cm²; 1 m³ = 1,000,000 cm³.',
              '1 km/h = 1000 / 3600 m/s = 5/18 m/s.',
            ],
            examinerTip: 'When multiplying in standard form, always check the coefficient A is still < 10 at the end (e.g. 24 × 10⁵ = 2.4 × 10⁶).',
            diagram: {
              src: '/assets/diagrams/math_hcf_lcm_standard_form.svg',
              alt: 'Diagram covering prime factor trees for HCF and LCM, standard form notation, and compound measure triangles.',
              caption: 'Prime factorisation for HCF/LCM, standard form rules, and speed/density/pressure triangles.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m1_3a', topicId: 'math_1_3', category: 'Formula', front: 'How many cm² are in 1 m²?', back: '100² = 10,000 cm².' },
          { id: 'fc_m1_3b', topicId: 'math_1_3', category: 'Application', front: 'Find the LCM of 18 (2 × 3²) and 24 (2³ × 3).', back: '2³ × 3² = 72.' },
        ],
        questions: [
          {
            id: 'q_m1_3a', topicId: 'math_1_3', unitId: 'math_u1', difficulty: 'Core',
            question: 'Express 0.00047 in standard form.',
            options: ['4.7 × 10⁻⁴', '4.7 × 10⁻³', '47 × 10⁻⁵', '4.7 × 10⁴'], correctIndex: 0,
            explanation: 'Decimal point moves 4 places right to give 4.7, so exponent is -4.', marks: 1,
          },
          {
            id: 'q_m1_3b', topicId: 'math_1_3', unitId: 'math_u1', difficulty: 'Extended',
            question: 'Convert 72 km/h into m/s.',
            options: ['12 m/s', '20 m/s', '25 m/s', '36 m/s'], correctIndex: 1,
            explanation: '72,000 m ÷ 3,600 s = 20 m/s.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u2',
    number: 2,
    title: 'Algebra, Equations, Graphs & Functions',
    description: 'Quadratics, algebraic fractions, functions, inequalities, sequences & coordinate geometry.',
    topics: [
      {
        id: 'math_2_1',
        unitId: 'math_u2',
        code: 'M2.1',
        title: 'Quadratics, Factorising & Algebraic Fractions',
        subtitle: 'Difference of two squares, completing the square, quadratic formula & simplifying fractions',
        estimatedMinutes: 16,
        learningObjectives: [
          'Factorise quadratics ax² + bx + c including a > 1 and difference of two squares.',
          'Solve quadratics by factorising, completing the square, or the quadratic formula.',
          'Simplify, add, subtract, and solve equations involving algebraic fractions.',
        ],
        keyTerms: [
          { term: 'Completing the Square', definition: 'Rewriting x² + bx + c as (x + b/2)² - (b/2)² + c to locate the turning point.' },
          { term: 'Turning Point', definition: 'For y = a(x - h)² + k, the vertex/minimum or maximum point lies at (h, k).' },
        ],
        notes: [
          {
            heading: 'Quadratic Methods & Turning Points',
            summary: 'Choose factorising when roots are rational, the formula when decimals/surds are requested, and completing the square for minimum values.',
            formula: {
              label: 'Quadratic Formula',
              expression: 'x = [-b ± √(b² - 4ac)] ÷ (2a)',
              example: 'For 2x² - 5x - 3 = 0: x = (5 ± √49) / 4 → x = 3 or -0.5.',
            },
            diagram: {
              src: '/assets/diagrams/math_quadratics_parabola.svg',
              alt: 'Cartoon graph of a quadratic parabola showing roots, y-intercept, turning point, symmetry line, and completed-square form',
              caption: 'Every quadratic parabola shows roots (y = 0), y-intercept (x = 0), and turning point from completing the square.',
            },
            examinerTip: 'Always factorise numerator and denominator completely BEFORE cancelling terms in an algebraic fraction—never cancel individual added terms.',
          },
        ],
        flashcards: [
          { id: 'fc_m2_1', topicId: 'math_2_1', category: 'Formula', front: 'Write x² - 6x + 11 in the form (x + p)² + q.', back: '(x - 3)² + 2, giving minimum point (3, 2).' },
          { id: 'fc_m2_1b', topicId: 'math_2_1', category: 'Formula', front: 'Factorise 9x² - 25y².', back: '(3x - 5y)(3x + 5y).' },
        ],
        questions: [
          {
            id: 'q_m2_1', topicId: 'math_2_1', unitId: 'math_u2', difficulty: 'Extended',
            question: 'What are the coordinates of the minimum point of y = (x - 4)² + 7?',
            options: ['(-4, 7)', '(4, 7)', '(4, -7)', '(7, 4)'], correctIndex: 1,
            explanation: '(x - 4)² ≥ 0 with minimum 0 at x = 4, giving y = 7.', marks: 2,
          },
          {
            id: 'q_m2_1b', topicId: 'math_2_1', unitId: 'math_u2', difficulty: 'Extended',
            question: 'Simplify (x² - 9) / (x² + 5x + 6).',
            options: ['(x - 3)/(x + 2)', '(x + 3)/(x + 2)', '(x - 3)/(x - 2)', '-9 / (5x + 6)'], correctIndex: 0,
            explanation: 'Factorise to [(x - 3)(x + 3)] ÷ [(x + 2)(x + 3)] and cancel (x + 3) to leave (x - 3)/(x + 2).', marks: 3,
          },
        ],
      },
      {
        id: 'math_2_2',
        unitId: 'math_u2',
        code: 'M2.2',
        title: 'Functions, Inequalities & Sequences',
        subtitle: 'Composite fg(x), inverse f⁻¹(x), quadratic nth terms & graphical inequalities',
        estimatedMinutes: 15,
        learningObjectives: [
          'Evaluate and simplify composite functions fg(x) and find inverse functions f⁻¹(x).',
          'Solve linear and quadratic inequalities and shade feasible regions on graphs.',
          'Find the nth term of linear, quadratic, geometric, and cubic sequences.',
        ],
        keyTerms: [
          { term: 'Composite Function fg(x)', definition: 'Applying g first and substituting the result into f: f(g(x)).' },
          { term: 'Inverse Function f⁻¹(x)', definition: 'Reverses f(x); found by setting y = f(x), swapping x and y, and making y the subject.' },
        ],
        notes: [
          {
            heading: 'Quadratic Sequence nth Term',
            summary: 'If second differences are constant and equal to d, the coefficient of n² is d ÷ 2.',
            points: [
              'Subtract (d/2)n² from each term to leave a linear remainder sequence.',
              'When multiplying/dividing an inequality by a negative number, reverse the inequality sign.',
            ],
            examinerTip: 'Remember fg(x) means g is evaluated FIRST, then fed into f—do not confuse fg(x) with f(x) × g(x).',
            diagram: {
              src: '/assets/diagrams/math_functions_sequences.svg',
              alt: 'Diagram showing composite and inverse functions, arithmetic and quadratic nth term sequences, and inequalities.',
              caption: 'Function machines for fg(x) and f⁻¹(x), linear/quadratic nth terms, and inequality sign rules.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m2_2', topicId: 'math_2_2', category: 'Application', front: 'If f(x) = 3x - 2 and g(x) = x², find fg(4).', back: 'g(4) = 16, then f(16) = 3(16) - 2 = 46.' },
          { id: 'fc_m2_2b', topicId: 'math_2_2', category: 'Formula', front: 'Find f⁻¹(x) for f(x) = (2x + 5)/3.', back: '(3x - 5) / 2.' },
        ],
        questions: [
          {
            id: 'q_m2_2', topicId: 'math_2_2', unitId: 'math_u2', difficulty: 'Extended',
            question: 'Given f(x) = 2x + 1 and g(x) = x - 5, find gf(3).',
            options: ['2', '-3', '7', '12'], correctIndex: 0,
            explanation: 'f(3) = 7, then g(7) = 7 - 5 = 2.', marks: 2,
          },
          {
            id: 'q_m2_2b', topicId: 'math_2_2', unitId: 'math_u2', difficulty: 'Extended',
            question: 'Find the nth term of the sequence 5, 11, 21, 35, 53...',
            options: ['2n² + 3', 'n² + 4', '2n² + 2n + 1', '3n² + 2'], correctIndex: 0,
            explanation: 'First differences: 6, 10, 14, 18; second difference = 4 → 2n². Subtracting 2n² (2, 8, 18, 32...) leaves +3.', marks: 3,
          },
        ],
      },
      {
        id: 'math_2_3',
        unitId: 'math_u2',
        code: 'M2.3',
        title: 'Coordinate Geometry & Simultaneous Equations',
        subtitle: 'Gradients, perpendicular lines, midpoints, length & linear-quadratic intersections',
        estimatedMinutes: 14,
        learningObjectives: [
          'Find gradient, midpoint, and exact distance between two coordinates (x₁, y₁) and (x₂, y₂).',
          'Use m₁ × m₂ = -1 to find equations of perpendicular bisectors.',
          'Solve simultaneous linear and linear-quadratic equations algebraically.',
        ],
        keyTerms: [
          { term: 'Perpendicular Gradient', definition: 'Negative reciprocal gradient: if m₁ = a/b then m₂ = -b/a.' },
          { term: 'Midpoint', definition: 'Average of coordinates: ((x₁ + x₂)/2, (y₁ + y₂)/2).' },
        ],
        notes: [
          {
            heading: 'Straight Lines & Intersections',
            summary: 'Write line equations in y = mx + c or ax + by + c = 0; substitute linear into quadratic to find intersection points.',
            formula: {
              label: 'Distance & Gradient',
              expression: 'm = (y₂ - y₁)/(x₂ - x₁)  |  d = √[(x₂ - x₁)² + (y₂ - y₁)²]',
              example: 'Between (1, 2) and (5, 10): m = 8/4 = 2; d = √(16 + 64) = √80 = 4√5.',
            },
            diagram: {
              src: '/assets/diagrams/math_coordinate_geometry.svg',
              alt: 'Diagram of straight line geometry showing gradient, midpoint, distance, parallel and perpendicular slopes.',
              caption: 'Coordinate geometry toolkit: y = mx + c, midpoint, length, and perpendicular gradient rule (m₁m₂ = -1).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m2_3a', topicId: 'math_2_3', category: 'Formula', front: 'Line L has gradient 3/4. What is the gradient perpendicular to L?', back: '-4/3 (negative reciprocal).' },
        ],
        questions: [
          {
            id: 'q_m2_3a', topicId: 'math_2_3', unitId: 'math_u2', difficulty: 'Extended',
            question: 'A line passes through (2, 5) and is perpendicular to y = 2x - 1. What is its equation?',
            options: ['y = 2x + 1', 'y = -0.5x + 6', 'y = -0.5x + 4', 'y = 0.5x + 4'], correctIndex: 1,
            explanation: 'Perpendicular gradient = -0.5. Substituting (2, 5): 5 = -0.5(2) + c → c = 6.', marks: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u3',
    number: 3,
    title: 'Geometry, Circle Theorems & Mensuration',
    description: 'Polygons, congruence, similarity, circle theorems, arcs, sectors, cones & spheres.',
    topics: [
      {
        id: 'math_3_1_geom',
        unitId: 'math_u3',
        code: 'M3.1',
        title: 'Polygons, Similarity & Scale Factors',
        subtitle: 'Interior/exterior angles, area ratio k² & volume ratio k³',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate interior and exterior angles of regular and irregular n-sided polygons.',
          'Prove triangles are congruent (SSS, SAS, ASA, RHS) or similar (AAA).',
          'Apply length (k), area (k²), and volume (k³) scale factors for similar shapes.',
        ],
        keyTerms: [
          { term: 'Exterior Angle Sum', definition: 'Always 360° for any convex polygon; for regular n-gons, each exterior angle = 360°/n.' },
          { term: 'Area & Volume Scale', definition: 'If lengths scale by k, areas scale by k² and volumes/masses scale by k³.' },
        ],
        notes: [
          {
            heading: 'Similarity Ratio Rule',
            summary: 'Convert area or volume ratios back to the linear scale factor k FIRST using square roots or cube roots.',
            formula: {
              label: 'Polygon Interior Sum',
              expression: 'Sum = (n - 2) × 180°',
              example: 'Regular octagon (n = 8): exterior = 360/8 = 45°, interior = 180 - 45 = 135°.',
            },
            diagram: {
              src: '/assets/diagrams/math_polygons_similarity.svg',
              alt: 'Diagram showing regular polygon interior and exterior angles plus similar shape scale factors k, k squared, and k cubed.',
              caption: 'Polygon angle formulas and 1D/2D/3D scale factor powers (k, k², k³) for similar solids.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m3_1g', topicId: 'math_3_1_geom', category: 'Application', front: 'Two similar cones have surface areas 36 cm² and 100 cm². Find their volume ratio.', back: 'Length ratio = √36 : √100 = 3 : 5 → Volume ratio = 3³ : 5³ = 27 : 125.' },
        ],
        questions: [
          {
            id: 'q_m3_1g', topicId: 'math_3_1_geom', unitId: 'math_u3', difficulty: 'Extended',
            question: 'Two mathematically similar bottles have heights 12 cm and 18 cm. The smaller holds 240 ml. How much does the larger hold?',
            options: ['360 ml', '540 ml', '810 ml', '720 ml'], correctIndex: 2,
            explanation: 'Length scale factor k = 18/12 = 1.5. Volume = 240 × 1.5³ = 240 × 3.375 = 810 ml.', marks: 3,
          },
        ],
      },
      {
        id: 'math_3_2',
        unitId: 'math_u3',
        code: 'M3.2',
        title: 'Circle Theorems & Tangents',
        subtitle: 'Angle at centre, cyclic quadrilaterals, alternate segment theorem & tangents',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply all standard circle theorems and quote exact geometric reasons in exam answers.',
          'Identify cyclic quadrilaterals, semicircles, and angles in the same segment.',
          'Use the alternate segment theorem and equal-length tangents from an external point.',
        ],
        keyTerms: [
          { term: 'Cyclic Quadrilateral', definition: 'A four-sided shape with all vertices on a circumference; opposite angles sum to 180°.' },
          { term: 'Alternate Segment Theorem', definition: 'Angle between a tangent and chord equals the angle subtended by the chord in the opposite segment.' },
        ],
        notes: [
          {
            heading: 'Essential Circle Theorem Reasons',
            summary: 'Examiners award reasoning marks only when full standard theorem phrasing is used. Memorise the four core shapes first—arrowhead, semicircle, bowtie, and cyclic quad.',
            points: [
              'Angle at the centre is twice the angle at the circumference (subtended by the same arc).',
              'Angle in a semicircle is 90°; a radius always meets a tangent at 90° (perpendicular).',
              'Angles in the same segment (subtended by the same chord) are equal.',
              'Opposite angles of a cyclic quadrilateral add up to 180° — all 4 vertices MUST touch the circumference.',
              'Tangents drawn from the same external point to a circle are equal in length (forming an isosceles triangle with the chord).',
              'Alternate segment theorem: the angle between a tangent and chord equals the angle in the opposite (alternate) segment.',
            ],
            diagram: {
              src: '/assets/diagrams/math_circle_theorems.svg',
              alt: 'Four illustrated circle theorems: angle at centre, semicircle 90 degrees, same segment, and cyclic quadrilateral',
              caption: 'Four must-know circle theorems with their visual patterns and quick examples.',
            },
            formula: {
              label: 'Worked Strategy (Multi-Step Angle Proofs)',
              expression: '1. Mark radii (isosceles!) → 2. Check diameter (90°) → 3. Find cyclic quad (180°)',
              example: 'If O is the centre and ∠ACB = 55°, then ∠AOB = 2 × 55° = 110°. In △OAB, OA = OB so ∠OAB = (180° - 110°) ÷ 2 = 35°.',
            },
            examinerTip:
              'Never write shorthand like "Z-angle", "butterfly rule", or "opposite angles = 180°" without naming "cyclic quadrilateral". Examiners reject vague labels for reason marks.',
          },
        ],
        flashcards: [
          { id: 'fc_m3_2', topicId: 'math_3_2', category: 'Definition', front: 'What is the angle between a radius and a tangent at the point of contact?', back: '90° (perpendicular).' },
        ],
        questions: [
          {
            id: 'q_m3_2', topicId: 'math_3_2', unitId: 'math_u3', difficulty: 'Extended',
            question: 'A, B, C, D lie on a circle. Angle DAB = 74°. Find angle BCD.',
            options: ['74°', '106°', '148°', '16°'], correctIndex: 1,
            explanation: 'Opposite angles in a cyclic quadrilateral sum to 180°: 180 - 74 = 106°.', marks: 2,
          },
        ],
      },
      {
        id: 'math_3_3',
        unitId: 'math_u3',
        code: 'M3.3',
        title: 'Mensuration: Arcs, Sectors, Cones & Spheres',
        subtitle: 'Sectors, segments, frustums, prisms, pyramids, cones & spheres',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate arc length and sector area in degrees.',
          'Compute volume and total surface area of cylinders, cones, pyramids, and spheres.',
          'Solve problems involving compound solids and melted-and-recast shapes.',
        ],
        keyTerms: [
          { term: 'Sector Area', definition: '(θ / 360) × πr²; Arc length = (θ / 360) × 2πr.' },
          { term: 'Cone Surface Area', definition: 'Curved surface area πrl plus circular base πr², where l is slant height.' },
        ],
        notes: [
          {
            heading: '3D Volume & Surface Area Formulas',
            summary: 'Keep answers in terms of π when requested, otherwise carry full calculator precision until the final rounding.',
            formula: {
              label: 'Cone & Sphere',
              expression: 'V_cone = (1/3)πr²h  |  V_sphere = (4/3)πr³  |  SA_sphere = 4πr²',
              example: 'A sphere of radius 3 cm has volume (4/3)π(27) = 36π cm³ and surface area 36π cm².',
            },
            diagram: {
              src: '/assets/diagrams/math_mensuration_3d.svg',
              alt: 'Diagram showing formulas for arc length, sector area, cone volume and curved surface area, sphere, and cylinder.',
              caption: 'Essential 2D sector and 3D solid mensuration formulas, including slant height l² = r² + h².',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m3_3', topicId: 'math_3_3', category: 'Formula', front: 'State the curved surface area of a cone with radius r and slant height l.', back: 'πrl.' },
        ],
        questions: [
          {
            id: 'q_m3_3', topicId: 'math_3_3', unitId: 'math_u3', difficulty: 'Extended',
            question: 'A sector has radius 6 cm and angle 60°. Leave its area in terms of π.',
            options: ['2π cm²', '6π cm²', '12π cm²', '36π cm²'], correctIndex: 1,
            explanation: '(60/360) × π × 6² = (1/6) × 36π = 6π cm².', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u4',
    number: 4,
    title: 'Trigonometry & Calculus',
    description: 'SOHCAHTOA, bearings, Sine & Cosine Rules, 3D trigonometry, differentiation & stationary points.',
    topics: [
      {
        id: 'math_4_1_trig',
        unitId: 'math_u4',
        code: 'M4.1',
        title: 'Right-Angled Trigonometry & Bearings',
        subtitle: 'Pythagoras, SOHCAHTOA, angles of elevation/depression & 3-figure bearings',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use Pythagoras and SOHCAHTOA to find missing sides and angles in right-angled triangles.',
          'Measure and calculate 3-figure bearings clockwise from North (e.g. 045°).',
          'Solve shortest-distance problems from a point to a line.',
        ],
        keyTerms: [
          { term: 'Three-Figure Bearing', definition: 'Angle measured clockwise from North, written with three digits (e.g. 068°).' },
          { term: 'Back Bearing', definition: 'Reverse bearing from B to A: add or subtract 180° from the bearing A to B.' },
        ],
        notes: [
          {
            heading: 'Right-Angled Trigonometry (SOH CAH TOA) & Pythagoras',
            summary:
              'Always label the Hypotenuse (H, opposite 90°), Opposite (O, across from the marked angle θ), and Adjacent (A, touching θ) before picking a ratio.',
            points: [
              'SOH: sin θ = Opposite ÷ Hypotenuse',
              'CAH: cos θ = Adjacent ÷ Hypotenuse',
              'TOA: tan θ = Opposite ÷ Adjacent',
              'Pythagoras’ Theorem: a² + b² = c² (use to find a third side when two sides are known — c is always the Hypotenuse).',
              'When finding an angle, use inverse keys: sin⁻¹, cos⁻¹, or tan⁻¹.',
            ],
            diagram: {
              src: '/assets/diagrams/math_trigonometry_rules.svg',
              alt: 'Right-angled triangle labeled with H, O, A and SOH CAH TOA beside non-right triangle ABC opposite sides a, b, c with Sine Rule and Cosine Rule',
              caption: 'Complete IGCSE Trigonometry rules: right-angled and non-right-angled triangles',
            },
          },
          {
            heading: 'Three-Figure Bearings & North Lines',
            summary:
              'Draw a vertical North arrow at EVERY point mentioned, measure clockwise from North, and write angles with three digits (e.g. 042°, not 42°).',
            points: [
              'Parallel North lines create co-interior angles summing to 180°.',
              'Back bearing rule: if bearing from A to B is x, then bearing from B to A is x + 180° (when x < 180°) or x - 180° (when x ≥ 180°).',
            ],
            examinerTip:
              'Read "bearing of B FROM A" carefully — always stand at the word FROM and turn clockwise toward the destination.',
          },
        ],
        flashcards: [
          { id: 'fc_m4_1t', topicId: 'math_4_1_trig', category: 'Application', front: 'The bearing of B from A is 065°. What is the bearing of A from B?', back: '065° + 180° = 245°.' },
        ],
        questions: [
          {
            id: 'q_m4_1t', topicId: 'math_4_1_trig', unitId: 'math_u4', difficulty: 'Core',
            question: 'The bearing of P from Q is 290°. What is the bearing of Q from P?',
            options: ['070°', '110°', '020°', '200°'], correctIndex: 1,
            explanation: '290° - 180° = 110°.', marks: 2,
          },
        ],
      },
      {
        id: 'math_3_1',
        unitId: 'math_u4',
        code: 'M4.2',
        title: 'Sine Rule, Cosine Rule & Differentiation',
        subtitle: 'Non-right-angled triangles, 3D trigonometry, dy/dx gradients & turning points',
        estimatedMinutes: 16,
        learningObjectives: [
          'Apply Sine Rule, Cosine Rule, and Area = ½ab sin C to non-right-angled triangles.',
          'Find the angle between a line and a plane in 3D cuboids and pyramids.',
          'Differentiate polynomials axⁿ to find gradients, tangents, and stationary points.',
        ],
        keyTerms: [
          { term: 'Cosine Rule', definition: 'a² = b² + c² - 2bc cos A (used for SAS or SSS triangles).' },
          { term: 'Stationary Point', definition: 'Point on a curve where dy/dx = 0 (local maximum, minimum, or inflection).' },
        ],
        notes: [
          {
            heading: 'Choosing Between Sine Rule, Cosine Rule & Area Formula',
            summary:
              'In any non-right triangle ABC, always match lowercase sides a, b, c strictly OPPOSITE uppercase angles A, B, C.',
            comparison: {
              headers: ['What You Are Given', 'Rule to Use', 'Formula'],
              rows: [
                [
                  'Opposite pair (angle & its opposite side)',
                  'Sine Rule',
                  'a / sin A = b / sin B = c / sin C',
                ],
                [
                  'SAS (2 sides + included angle) or SSS (3 sides)',
                  'Cosine Rule',
                  'a² = b² + c² - 2bc cos A   |   cos A = (b²+c²-a²) ÷ 2bc',
                ],
                [
                  '2 sides + included angle (area wanted)',
                  'Trig Area',
                  'Area = ½ a b sin C',
                ],
              ],
            },
            diagram: {
              src: '/assets/diagrams/math_trigonometry_rules.svg',
              alt: 'Right-angled triangle labeled with H, O, A and SOH CAH TOA beside non-right triangle ABC opposite sides a, b, c with Sine Rule and Cosine Rule',
              caption: 'Match side a strictly opposite angle A, side b opposite B, and side c opposite C',
            },
          },
          {
            heading: 'Differentiation & Stationary Points',
            summary:
              'Check your calculator is in DEGREE mode for trigonometry; use second derivative d²y/dx² to classify stationary points (positive = minimum, negative = maximum).',
            formula: {
              label: 'Power Rule Differentiation',
              expression: 'If y = axⁿ, then dy/dx = anxⁿ⁻¹',
              example: 'For y = x³ - 12x, dy/dx = 3x² - 12 = 0 at x = ±2.',
            },
            examinerTip:
              'For ambiguous Sine Rule questions where the context says an angle is obtuse, subtract the acute calculator answer from 180° because sin(180° - θ) = sin θ.',
          },
        ],
        flashcards: [
          { id: 'fc_m3_1', topicId: 'math_3_1', category: 'Formula', front: 'Formula for the area of any triangle with sides a, b and included angle C.', back: 'Area = ½ ab sin C.' },
          { id: 'fc_m3_1b', topicId: 'math_3_1', category: 'Formula', front: 'Differentiate y = 4x³ - 5x + 9.', back: 'dy/dx = 12x² - 5.' },
        ],
        questions: [
          {
            id: 'q_m3_1', topicId: 'math_3_1', unitId: 'math_u4', difficulty: 'Extended',
            question: 'For y = 2x³ - 6x + 5, find the x-coordinates of the stationary points.',
            options: ['x = ±1', 'x = ±2', 'x = 0 and 3', 'x = ±√3'], correctIndex: 0,
            explanation: 'dy/dx = 6x² - 6 = 0 → x² = 1 → x = ±1.', marks: 3,
          },
          {
            id: 'q_m3_1b', topicId: 'math_3_1', unitId: 'math_u4', difficulty: 'Extended',
            question: 'Triangle ABC has a = 8 cm, b = 10 cm, and angle C = 30°. What is its area?',
            options: ['20 cm²', '40 cm²', '20√3 cm²', '80 cm²'], correctIndex: 0,
            explanation: 'Area = ½ × 8 × 10 × sin(30°) = 40 × 0.5 = 20 cm².', marks: 2,
          },
        ],
      },
      {
        id: 'math_4_3',
        unitId: 'math_u4',
        code: 'M4.3',
        title: '3D Trigonometry & Trig Graphs',
        subtitle: 'Line-to-plane angles, solving sin/cos/tan equations in 0°–360° & exact values',
        estimatedMinutes: 14,
        learningObjectives: [
          'Sketch y = sin x, y = cos x, and y = tan x and recall exact values at 0°, 30°, 45°, 60°, 90°.',
          'Find all solutions of trig equations in 0° ≤ x ≤ 360° using symmetry.',
          'Resolve 3D problems by dropping a perpendicular onto the base plane.',
        ],
        keyTerms: [
          { term: 'Exact Trig Values', definition: 'sin 30° = 0.5, cos 60° = 0.5, sin 45° = cos 45° = √2/2, tan 45° = 1.' },
        ],
        notes: [
          {
            heading: 'Solving Trig Equations in 0°–360°',
            summary: 'Use a quick sketch or ASTC quadrants: sin is + in Q1/Q2 (180-θ), cos in Q1/Q4 (360-θ), tan in Q1/Q3 (180+θ).',
            comparison: {
              headers: ['Angle', 'sin θ', 'cos θ / tan θ'],
              rows: [
                ['30°', '½', 'cos = √3/2 · tan = √3/3'],
                ['45°', '√2/2', 'cos = √2/2 · tan = 1'],
                ['60°', '√3/2', 'cos = ½ · tan = √3'],
              ],
            },
            points: [
              'Always find the acute base angle α = invTrig(+value) FIRST, then place it into the correct two quadrants.',
            ],
            diagram: {
              src: '/assets/diagrams/math_trig_graphs_3d.svg',
              alt: 'Diagram displaying sine, cosine, and tangent graphs from 0 to 360 degrees alongside a 3D cuboid space diagonal.',
              caption: 'Trig graphs with key angles and asymptotes, plus the 2-step 3D cuboid diagonal strategy.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m4_3', topicId: 'math_4_3', category: 'Application', front: 'Solve cos x = 0.5 for 0° ≤ x ≤ 360°.', back: 'x = 60° and x = 300°.' },
        ],
        questions: [
          {
            id: 'q_m4_3', topicId: 'math_4_3', unitId: 'math_u4', difficulty: 'Extended',
            question: 'Solve sin x = 0.5 for 0° ≤ x ≤ 360°.',
            options: ['30° only', '30° and 150°', '30° and 330°', '60° and 120°'], correctIndex: 1,
            explanation: 'Sine is positive in quadrants 1 and 2: 30° and 180° - 30° = 150°.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u5',
    number: 5,
    title: 'Transformations, Vectors & Sets',
    description: 'Single transformations, column vectors, vector geometry proofs & Venn diagrams.',
    topics: [
      {
        id: 'math_5_1',
        unitId: 'math_u5',
        code: 'M5.1',
        title: 'Transformations on Coordinate Grids',
        subtitle: 'Translation, reflection, rotation & positive/fractional/negative enlargements',
        estimatedMinutes: 13,
        learningObjectives: [
          'Describe transformations completely with all required geometric parameters.',
          'Perform enlargements with fractional and negative scale factors from a given centre.',
        ],
        keyTerms: [
          { term: 'Enlargement Specification', definition: 'Requires 3 details: "Enlargement", scale factor k, and centre (x, y).' },
          { term: 'Rotation Specification', definition: 'Requires 3 details: "Rotation", angle & direction (or 180°), and centre (x, y).' },
        ],
        notes: [
          {
            heading: 'Avoiding Lost Description Marks',
            summary: 'Never combine two transformations when the question asks for a single transformation; negative scale factor inverts the shape through the centre.',
            comparison: {
              headers: ['Transformation', 'Required Parameters', 'Invariant / Note'],
              rows: [
                ['Translation', 'Column vector (x, y)', 'Shape & orientation unchanged'],
                ['Reflection', 'Equation of mirror line (e.g. y = x)', 'Flips orientation'],
                ['Rotation / Enlargement', 'Angle, dir & centre · SF & centre', 'Enlargement changes size by k, area by k²'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/math_transformations.svg',
              alt: 'Diagram showing reflection, rotation, translation vector, and enlargement with required exam descriptions.',
              caption: 'The 4 geometric transformations and the exact details needed to score full “describe fully” marks.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m5_1', topicId: 'math_5_1', category: 'Application', front: 'Which 3 items must be stated to describe a rotation?', back: '1) Rotation, 2) Angle & direction (clockwise/anticlockwise), 3) Centre of rotation.' },
        ],
        questions: [
          {
            id: 'q_m5_1', topicId: 'math_5_1', unitId: 'math_u5', difficulty: 'Core',
            question: 'Point (3, -2) is reflected in the line y = x. What is its image?',
            options: ['(-3, -2)', '(3, 2)', '(-2, 3)', '(2, -3)'], correctIndex: 2,
            explanation: 'Reflection in y = x swaps x and y coordinates: (x, y) → (y, x) = (-2, 3).', marks: 1,
          },
        ],
      },
      {
        id: 'math_5_2',
        unitId: 'math_u5',
        code: 'M5.2',
        title: 'Column Vectors & Vector Geometry',
        subtitle: 'Vector magnitude, parallel vectors, collinear points & midpoint vector paths',
        estimatedMinutes: 14,
        learningObjectives: [
          'Add, subtract, scale column vectors and compute magnitude √(x² + y²).',
          'Prove vectors are parallel or three points are collinear using scalar multiples.',
        ],
        keyTerms: [
          { term: 'Collinear Points', definition: 'Points A, B, C lie on a single straight line if vector AB = k × BC (parallel and share point B).' },
        ],
        notes: [
          {
            heading: 'Vector Geometry Strategy',
            summary: 'Express AB = -OA + OB; always simplify vector fractions clearly to compare parallel multiples.',
            formula: {
              label: 'Vector Magnitude & Collinearity',
              expression: '|(x, y)| = √(x² + y²)    ·    Parallel iff AB = k × BC',
              example: 'PQ = 2a + 4b, QR = 3a + 6b = 1.5(PQ) → parallel AND share point Q → collinear!',
            },
            diagram: {
              src: '/assets/diagrams/math_vectors_geometry.svg',
              alt: 'Diagram showing column vectors, magnitude formula, triangle law AB = b - a, and collinear proof steps.',
              caption: 'Column vector magnitude, triangle law of addition, and parallel/collinear proof criteria.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m5_2', topicId: 'math_5_2', category: 'Formula', front: 'Find the magnitude of vector (6, -8).', back: '√(6² + (-8)²) = √100 = 10.' },
        ],
        questions: [
          {
            id: 'q_m5_2', topicId: 'math_5_2', unitId: 'math_u5', difficulty: 'Extended',
            question: 'Vector PQ = 2a + 4b and QR = 3a + 6b. What can be deduced about P, Q, and R?',
            options: ['They form a right triangle', 'P, Q, and R are collinear', 'PQ and QR are perpendicular', 'P = R'], correctIndex: 1,
            explanation: 'QR = 1.5 × PQ so they are parallel and share point Q, proving collinearity.', marks: 2,
          },
        ],
      },
      {
        id: 'math_5_3',
        unitId: 'math_u5',
        code: 'M5.3',
        title: 'Sets & Venn Diagrams',
        subtitle: 'Set notation (∪, ∩, ′, ∈, ⊂, n(A)), shading regions & solving 3-set problems',
        estimatedMinutes: 13,
        learningObjectives: [
          'Interpret union (∪), intersection (∩), complement (A′), and cardinality n(A).',
          'Use Venn diagrams to solve survey problems with unknown intersections.',
        ],
        keyTerms: [
          { term: 'A ∩ B′', definition: 'Elements in set A AND NOT in set B (A only).' },
        ],
        notes: [
          {
            heading: 'Filling Venn Diagrams',
            summary: 'Always fill the innermost intersection FIRST, working outwards and subtracting overlaps from region totals.',
            points: [
              'A ∪ B (union): in A OR B OR both.   A ∩ B (intersection): in BOTH A AND B.',
              'A′ (complement): everything OUTSIDE A.   n(A): count of elements in set A.',
              'Quick 2-set check: n(A ∪ B) = n(A) + n(B) - n(A ∩ B).',
            ],
            diagram: {
              src: '/assets/diagrams/math_venn_sets.svg',
              alt: 'Diagram showing Venn diagram shadings for intersection, union, complement, set symbols, and worked example.',
              caption: 'Set notation shading guide and step-by-step method for filling a Venn diagram from the overlap out.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m5_3', topicId: 'math_5_3', category: 'Definition', front: 'What does n(A ∪ B)′ represent?', back: 'The number of elements outside both A and B (neither A nor B).' },
        ],
        questions: [
          {
            id: 'q_m5_3', topicId: 'math_5_3', unitId: 'math_u5', difficulty: 'Core',
            question: 'In a class of 30, 18 study French, 15 study Spanish, and 4 study neither. How many study both?',
            options: ['3', '7', '11', '14'], correctIndex: 1,
            explanation: 'Inside F ∪ S = 30 - 4 = 26. Overlap = 18 + 15 - 26 = 7.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'math_u6',
    number: 6,
    title: 'Probability & Statistics',
    description: 'Conditional probability, tree diagrams, cumulative frequency, quartiles & histograms.',
    topics: [
      {
        id: 'math_4_1',
        unitId: 'math_u6',
        code: 'M6.1',
        title: 'Probability, Trees & Conditional Events',
        subtitle: 'Independent vs dependent ("without replacement") events & Venn probabilities',
        estimatedMinutes: 14,
        learningObjectives: [
          'Construct tree diagrams with and without replacement.',
          'Compute P(A and B) by multiplying along branches and P(at least one) via 1 - P(none).',
          'Calculate conditional probability P(A | B) from tables and Venn diagrams.',
        ],
        keyTerms: [
          { term: 'Without Replacement', definition: 'Dependent events where both numerator and denominator decrease by 1 on the second draw.' },
        ],
        notes: [
          {
            heading: 'Tree Diagram Multiplication & Addition',
            summary: 'Multiply probabilities along a path (AND), then add complete matching paths (OR).',
            examinerTip: 'For "at least one", subtract P(none) from 1 to avoid missing combinations.',
            diagram: {
              src: '/assets/diagrams/math_probability_trees.svg',
              alt: 'Diagram showing a conditional probability tree diagram without replacement with AND multiply and OR add rules.',
              caption: 'Tree diagram without replacement showing dropping denominators, AND (×), OR (+), and “at least one”.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m4_1', topicId: 'math_4_1', category: 'Application', front: 'A bag has 3 red and 5 blue balls. Two are drawn WITHOUT replacement. Probability both are red?', back: '(3/8) × (2/7) = 6/56 = 3/28.' },
        ],
        questions: [
          {
            id: 'q_m4_1', topicId: 'math_4_1', unitId: 'math_u6', difficulty: 'Extended',
            question: 'A box contains 4 green and 6 yellow pens. Two are picked without replacement. Find the probability both are green.',
            options: ['16/100', '12/90', '2/15', '1/5'], correctIndex: 2,
            explanation: '(4/10) × (3/9) = 12/90 = 2/15.', marks: 2,
          },
        ],
      },
      {
        id: 'math_6_2',
        unitId: 'math_u6',
        code: 'M6.2',
        title: 'Averages, Spread & Cumulative Frequency',
        subtitle: 'Estimated mean from grouped tables, median, quartiles & IQR (CAIE 0580 2025–2027)',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate estimated mean from grouped frequency tables using class midpoints.',
          'Plot cumulative frequency curves at upper class boundaries and read median and IQR.',
          'Compare two distributions using both a measure of average and a measure of spread.',
        ],
        keyTerms: [
          { term: 'Interquartile Range (IQR)', definition: 'Upper quartile (Q3 at 75%) minus lower quartile (Q1 at 25%), measuring middle-50% spread.' },
        ],
        notes: [
          {
            heading: 'Cumulative Frequency & Comparison Rule',
            summary: 'Plot cumulative frequency against the UPPER boundary of each class interval, never the midpoint.',
            points: [
              'Estimated mean from grouped table: use class MIDPOINT × frequency, sum all, then divide by total frequency.',
              'When comparing two cumulative frequency distributions, ALWAYS mention BOTH: (1) median (average, in context) AND (2) IQR (consistency/spread, in context). (Box plots are Edexcel 4MA1 only — removed from CAIE 0580.)',
            ],
            diagram: {
              src: '/assets/diagrams/math_cumulative_frequency.svg',
              alt: 'Diagram of a cumulative frequency S-curve showing Q1, median, and Q3 with IQR calculation.',
              caption: 'Reading Q₁, Median, Q₃, and IQR from a cumulative frequency curve (box-plot panel applies to Edexcel 4MA1 only).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m6_2', topicId: 'math_6_2', category: 'Application', front: 'When comparing two distributions using cumulative frequency, what two comments must you make?', back: '1) Compare the medians (average) in context, 2) Compare the IQRs or ranges (consistency/spread) in context.' },
        ],
        questions: [
          {
            id: 'q_m6_2', topicId: 'math_6_2', unitId: 'math_u6', difficulty: 'Core',
            question: 'Q1 = 24, Median = 35, Q3 = 51. What is the interquartile range?',
            options: ['11', '16', '27', '35'], correctIndex: 2,
            explanation: 'IQR = Q3 - Q1 = 51 - 24 = 27.', marks: 1,
          },
        ],
      },
      {
        id: 'math_6_3',
        unitId: 'math_u6',
        code: 'M6.3',
        title: 'Histograms & Scatter Graphs',
        subtitle: 'Frequency density for unequal class widths, bar areas & lines of best fit',
        estimatedMinutes: 14,
        learningObjectives: [
          'Calculate Frequency Density = Frequency ÷ Class Width to plot unequal-width histograms.',
          'Recover frequencies from histogram bar areas (Frequency = Frequency Density × Class Width).',
          'Interpret positive, negative, and zero correlation and warn against extrapolation.',
        ],
        keyTerms: [
          { term: 'Frequency Density', definition: 'Vertical axis of a histogram with unequal class widths: Frequency ÷ Class Width.' },
        ],
        notes: [
          {
            heading: 'Histogram Area Principle',
            summary: 'In a histogram, bar AREA (not height) is proportional to frequency.',
            formula: {
              label: 'Frequency Density',
              expression: 'Frequency Density = Frequency ÷ Class Width',
              example: 'A bar from 10 to 25 (width 15) with frequency 30 has frequency density 30 ÷ 15 = 2.0.',
            },
            diagram: {
              src: '/assets/diagrams/math_histograms_scatter.svg',
              alt: 'Diagram showing an unequal-width histogram using frequency density plus positive, negative, and no correlation scatter plots.',
              caption: 'Histograms (Area = Frequency, height = Freq ÷ Width) and scatter graph correlation types.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_m6_3', topicId: 'math_6_3', category: 'Formula', front: 'How do you find frequency from a histogram bar?', back: 'Frequency = Frequency Density × Class Width (area of the bar).' },
        ],
        questions: [
          {
            id: 'q_m6_3', topicId: 'math_6_3', unitId: 'math_u6', difficulty: 'Extended',
            question: 'A histogram bar covers 20 ≤ t < 35 with frequency density 2.4. How many data items are in this class?',
            options: ['24', '36', '15', '3.6'], correctIndex: 1,
            explanation: 'Class width = 35 - 20 = 15. Frequency = 2.4 × 15 = 36.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const ADD_MATHS_UNITS: SyllabusUnit[] = [
  {
    id: 'am_u1',
    number: 1,
    title: 'Functions, Quadratics & Polynomials',
    description: 'Domain/range, modulus graphs, discriminant, quadratic inequalities & factor/remainder theorems.',
    topics: [
      {
        id: 'am_1_1',
        unitId: 'am_u1',
        code: 'AM1.1',
        title: 'Functions, Inverses & Modulus',
        subtitle: 'One-to-one mapping, composite functions, domain/range & |ax + b| equations',
        estimatedMinutes: 16,
        learningObjectives: [
          'Determine why a function must be one-to-one to have an inverse and restrict domains accordingly.',
          'Sketch y = |f(x)| by reflecting negative y-parts in the x-axis.',
          'Solve modulus equations |ax + b| = c and |ax + b| = |cx + d|.',
        ],
        keyTerms: [
          { term: 'One-to-One Function', definition: 'Each output y comes from a unique input x, guaranteeing f⁻¹ exists.' },
          { term: 'Range of f⁻¹', definition: 'Always equals the domain of f; domain of f⁻¹ equals the range of f.' },
        ],
        notes: [
          {
            heading: 'Modulus Equations & Inverse Conditions',
            summary: 'Check both ± cases or square both sides for |A| = |B|, and always verify solutions against domain restrictions.',
            examinerTip: 'When sketching y = |2x - 4|, label the sharp vertex on the x-axis (2, 0) and the y-intercept (0, 4).',
          },
        ],
        flashcards: [
          { id: 'fc_am1_1', topicId: 'am_1_1', category: 'Definition', front: 'What geometric line is y = f⁻¹(x) a reflection of?', back: 'The line y = x.' },
          { id: 'fc_am1_2', topicId: 'am_1_1', category: 'Application', front: 'Why does f(x) = x² not have an inverse unless x ≥ 0?', back: 'Because it is many-to-one (e.g. f(2) = f(-2) = 4); restricting x ≥ 0 makes it one-to-one.' },
        ],
        questions: [
          {
            id: 'q_am1_1', topicId: 'am_1_1', unitId: 'am_u1', difficulty: 'Extended',
            question: 'What condition must f(x) satisfy for its inverse f⁻¹(x) to exist?',
            options: ['It must be linear', 'It must be one-to-one on its domain', 'Its y-intercept must be 0', 'It must have real roots'], correctIndex: 1,
            explanation: 'Only one-to-one functions map each output to a single input.', marks: 1,
          },
          {
            id: 'q_am1_1b', topicId: 'am_1_1', unitId: 'am_u1', difficulty: 'Extended',
            question: 'Solve |2x - 3| = 5.',
            options: ['x = 4 only', 'x = 4 or x = -1', 'x = -4 or x = 1', 'x = 1 or x = 4'], correctIndex: 1,
            explanation: '2x - 3 = 5 → x = 4; 2x - 3 = -5 → x = -1.', marks: 2,
          },
        ],
      },
      {
        id: 'am_1_2',
        unitId: 'am_u1',
        code: 'AM1.2',
        title: 'Discriminant & Quadratic Inequalities',
        subtitle: 'Nature of roots (b² - 4ac), tangent lines & solving ax² + bx + c > 0',
        estimatedMinutes: 15,
        learningObjectives: [
          'Use b² - 4ac to find parameters for two distinct, repeated, or no real roots.',
          'Solve quadratic inequalities using critical values and a sketch.',
        ],
        keyTerms: [
          { term: 'Discriminant (Δ)', definition: 'b² - 4ac: > 0 means two roots, = 0 means tangent/equal roots, < 0 means no real intersections.' },
        ],
        notes: [
          {
            heading: 'Quadratic Inequalities',
            summary: 'Never divide or solve an inequality without sketching the parabola first.',
            formula: {
              label: 'Discriminant Test',
              expression: 'Δ = b² - 4ac',
              example: 'Line y = mx + c is tangent to y = x² when x² - mx - c = 0 has Δ = 0.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am1_2_disc', topicId: 'am_1_2', category: 'Formula', front: 'If kx² + 4x + k = 0 has no real roots, what inequality holds?', back: '4² - 4(k)(k) < 0 → 16 - 4k² < 0 → k < -2 or k > 2.' },
        ],
        questions: [
          {
            id: 'q_am1_2', topicId: 'am_1_2', unitId: 'am_u1', difficulty: 'Extended',
            question: 'Solve x² - 5x + 6 < 0.',
            options: ['x < 2 or x > 3', '2 < x < 3', '-3 < x < -2', 'x < 3'], correctIndex: 1,
            explanation: '(x-2)(x-3) < 0 holds between the roots: 2 < x < 3.', marks: 2,
          },
        ],
      },
      {
        id: 'am_1_3',
        unitId: 'am_u1',
        code: 'AM1.3',
        title: 'Factors of Polynomials',
        subtitle: 'Remainder Theorem, Factor Theorem & factorising cubics',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply the Remainder Theorem: dividing P(x) by (ax - b) leaves remainder P(b/a).',
          'Factorise cubic expressions completely and solve P(x) = 0.',
        ],
        keyTerms: [
          { term: 'Factor Theorem', definition: '(ax - b) is a factor of polynomial P(x) if and only if P(b/a) = 0.' },
        ],
        notes: [
          {
            heading: 'Solving Cubics Step-by-Step',
            summary: 'Test integer factors of the constant term until P(r) = 0, divide out (x - r), then factorise the quadratic quotient.',
            points: [
              'Remainder Theorem: dividing P(x) by (ax - b) leaves remainder P(b/a).',
              'Factor Theorem: (ax - b) is an exact factor iff P(b/a) = 0.',
              'Always show synthetic or polynomial long division cleanly—or compare coefficients of x², x, and constant.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_am1_3', topicId: 'am_1_3', category: 'Formula', front: 'What is the remainder when P(x) is divided by (2x - 1)?', back: 'P(1/2).' },
        ],
        questions: [
          {
            id: 'q_am1_3', topicId: 'am_1_3', unitId: 'am_u1', difficulty: 'Extended',
            question: 'When P(x) = x³ + kx² - 4x + 5 is divided by (x - 2), the remainder is 13. Find k.',
            options: ['1', '2', '3', '-2'], correctIndex: 1,
            explanation: 'P(2) = 8 + 4k - 8 + 5 = 13 → 4k = 8 → k = 2.', marks: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u2',
    number: 2,
    title: 'Logarithms, Linear Laws & Circular Measure',
    description: 'Log laws, exponential equations, straight-line reduction & radians.',
    topics: [
      {
        id: 'am_2_1',
        unitId: 'am_u2',
        code: 'AM2.1',
        title: 'Logarithms & Exponential Equations',
        subtitle: 'Product/quotient/power log laws, change of base & ln(x)',
        estimatedMinutes: 16,
        learningObjectives: [
          'Convert between exponential form a^x = b and log_a(b) = x.',
          'Solve log equations and exponential equations like 3^(2x) - 5(3^x) + 6 = 0.',
        ],
        keyTerms: [
          { term: 'Change of Base Rule', definition: 'log_a(b) = log_c(b) / log_c(a).' },
        ],
        notes: [
          {
            heading: 'Core Logarithm Laws',
            summary: 'Check every solution to a log equation to ensure arguments inside log(...) remain strictly positive.',
            formula: {
              label: 'Logarithm Identities',
              expression: 'log(AB) = log A + log B  |  log(A/B) = log A - log B  |  log(Aⁿ) = n log A',
              example: 'log₂(x) + log₂(x - 2) = 3 → x(x - 2) = 2³ = 8 → x = 4 (reject x = -2).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am2_1', topicId: 'am_2_1', category: 'Formula', front: 'State the value of log_a(1) and log_a(a).', back: 'log_a(1) = 0; log_a(a) = 1.' },
        ],
        questions: [
          {
            id: 'q_am2_1', topicId: 'am_2_1', unitId: 'am_u2', difficulty: 'Extended',
            question: 'Solve log₃(x + 1) = 2.',
            options: ['x = 5', 'x = 8', 'x = 7', 'x = 9'], correctIndex: 1,
            explanation: 'x + 1 = 3² = 9, so x = 8.', marks: 2,
          },
        ],
      },
      {
        id: 'am_2_2',
        unitId: 'am_u2',
        code: 'AM2.2',
        title: 'Straight-Line Graphs & Non-Linear Laws',
        subtitle: 'Transforming y = axⁿ and y = Ab^x into Y = mX + c',
        estimatedMinutes: 15,
        learningObjectives: [
          'Reduce curves y = axⁿ and y = Ab^x to straight-line form using logarithms.',
          'Extract constants from gradient and vertical intercept of plotted straight lines.',
        ],
        keyTerms: [
          { term: 'Linearising y = Ab^x', definition: 'Take lg: lg y = (lg b)x + lg A, so plotting lg y vs x has gradient lg b and intercept lg A.' },
        ],
        notes: [
          {
            heading: 'Linear Reduction Blueprint',
            summary: 'Write the target form Y = mX + c clearly above your derived equation to avoid swapping axes.',
            comparison: {
              headers: ['Curve Law', 'Plot Axes (Y vs X)', 'Gradient m / Intercept c'],
              rows: [
                ['y = axⁿ', 'lg y  vs  lg x', 'm = n  |  c = lg a (a = 10ᶜ)'],
                ['y = Abˣ', 'lg y  vs  x', 'm = lg b  |  c = lg A (A = 10ᶜ)'],
                ['y = ae^(bx)', 'ln y  vs  x', 'm = b  |  c = ln a (a = eᶜ)'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_am2_2', topicId: 'am_2_2', category: 'Application', front: 'If ln y is plotted against ln x giving gradient 3 and intercept 2 for y = axⁿ, find a and n.', back: 'n = 3 and ln a = 2 → a = e².' },
        ],
        questions: [
          {
            id: 'q_am2_2', topicId: 'am_2_2', unitId: 'am_u2', difficulty: 'Extended',
            question: 'A graph of lg y against x has gradient 0.301 and y-intercept 2. For y = Ab^x, find A.',
            options: ['2', '10', '100', '0.301'], correctIndex: 2,
            explanation: 'lg A = 2 → A = 10² = 100.', marks: 2,
          },
        ],
      },
      {
        id: 'am_2_3',
        unitId: 'am_u2',
        code: 'AM2.3',
        title: 'Circular Measure (Radians)',
        subtitle: 'Radian conversion, arc length rθ, sector area ½r²θ & segment areas',
        estimatedMinutes: 14,
        learningObjectives: [
          'Convert between degrees and radians (π rad = 180°).',
          'Calculate arc length, sector area, chord length, and segment area ½r²(θ - sin θ).',
        ],
        keyTerms: [
          { term: 'Radian Formulas', definition: 'Arc length s = rθ; Sector area A = ½r²θ (with θ strictly in radians).' },
        ],
        notes: [
          {
            heading: 'Segment Area Formula',
            summary: 'Segment area = Sector area - Triangle area = ½r²θ - ½r² sin θ.',
            formula: {
              label: 'Arc, Sector & Segment (Radians!)',
              expression: 's = rθ   |   A_sector = ½r²θ   |   A_segment = ½r²(θ - sin θ)',
              example: 'r = 6 cm, θ = 1.5 rad → s = 9 cm, A_sector = 27 cm² (calculator in RAD mode!).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am2_3', topicId: 'am_2_3', category: 'Formula', front: 'Area of a sector of radius r and angle θ radians?', back: '½ r² θ.' },
        ],
        questions: [
          {
            id: 'q_am2_3', topicId: 'am_2_3', unitId: 'am_u2', difficulty: 'Extended',
            question: 'A sector has radius 6 cm and angle 1.5 radians. Find its area.',
            options: ['9 cm²', '18 cm²', '27 cm²', '54 cm²'], correctIndex: 2,
            explanation: 'Area = ½ × 6² × 1.5 = 18 × 1.5 = 27 cm².', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u3',
    number: 3,
    title: 'Trigonometry, Series & Combinatorics',
    description: 'Sec/cosec/cot identities, trigonometric equations, nPr/nCr, binomial expansion & AP/GP.',
    topics: [
      {
        id: 'am_3_1_trig',
        unitId: 'am_u3',
        code: 'AM3.1',
        title: 'Trigonometric Identities & Equations',
        subtitle: 'Pythagorean identities (sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ) & radian equations',
        estimatedMinutes: 16,
        learningObjectives: [
          'Work with sec x, cosec x, and cot x and prove trig identities.',
          'Solve trigonometric equations such as 2cos²x + sin x = 1 over [0, 2π].',
        ],
        keyTerms: [
          { term: 'Reciprocal Ratios', definition: 'sec θ = 1/cos θ, cosec θ = 1/sin θ, cot θ = 1/tan θ.' },
        ],
        notes: [
          {
            heading: 'Identity Proof Habits',
            summary: 'Start from the more complex side, rewrite sec/cosec/cot/tan in terms of sin and cos, and keep LHS and RHS separated.',
            points: [
              'Pythagorean triad: sin²θ + cos²θ ≡ 1  |  1 + tan²θ ≡ sec²θ  |  1 + cot²θ ≡ cosec²θ.',
              'Never move terms across the "≡" sign during a "prove that" question—transform LHS step by step until it matches RHS.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_am3_1t', topicId: 'am_3_1_trig', category: 'Formula', front: 'State the identity linking tan²θ and sec²θ.', back: '1 + tan²θ ≡ sec²θ.' },
        ],
        questions: [
          {
            id: 'q_am3_1t', topicId: 'am_3_1_trig', unitId: 'am_u3', difficulty: 'Extended',
            question: 'Simplify (1 - cos²θ) / sin θ.',
            options: ['cos θ', 'sin θ', 'tan θ', 'sec θ'], correctIndex: 1,
            explanation: '1 - cos²θ = sin²θ; dividing by sin θ leaves sin θ.', marks: 2,
          },
        ],
      },
      {
        id: 'am_3_2',
        unitId: 'am_u3',
        code: 'AM3.2',
        title: 'Permutations, Combinations & Binomial Theorem',
        subtitle: 'Arrangements with restrictions, selections (nCr) & (a + b)ⁿ expansions',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish permutations (order matters: ⁿPᵣ) from combinations (order ignores: ⁿCᵣ).',
          'Find specific terms or coefficients in (a + bx)ⁿ expansions.',
        ],
        keyTerms: [
          { term: 'ⁿPᵣ vs ⁿCᵣ', definition: 'Permutations count ordered arrangements; Combinations count unordered groups.' },
        ],
        notes: [
          {
            heading: 'Grouping & Exclusion Tricks',
            summary: 'Tie items that "must sit together" into one block; for "separated", place other items first and insert into gaps.',
            formula: {
              label: 'Binomial General Term',
              expression: 'Tᵣ₊₁ = ⁿCᵣ × aⁿ⁻ʳ × (bx)ʳ',
              example: 'x² term in (2 + 3x)⁴: ⁴C₂ × 2² × (3x)² = 6 × 4 × 9x² = 216x².',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am3_2', topicId: 'am_3_2', category: 'Application', front: 'How many 4-person committees can be chosen from 6 boys and 5 girls with at least 3 boys?', back: '(⁶C₃ × ⁵C₁) + (⁶C₄ × ⁵C₀) = 20 × 5 + 15 × 1 = 115.' },
        ],
        questions: [
          {
            id: 'q_am3_2', topicId: 'am_3_2', unitId: 'am_u3', difficulty: 'Extended',
            question: 'Find the coefficient of x² in the expansion of (2 + 3x)⁴.',
            options: ['54', '108', '216', '36'], correctIndex: 2,
            explanation: '⁴C₂ × 2² × (3x)² = 6 × 4 × 9x² = 216x².', marks: 3,
          },
        ],
      },
      {
        id: 'am_3_3',
        unitId: 'am_u3',
        code: 'AM3.3',
        title: 'Arithmetic & Geometric Progressions',
        subtitle: 'nth term, sum Sₙ, sum to infinity S∞ = a/(1 - r) & convergence condition',
        estimatedMinutes: 15,
        learningObjectives: [
          'Use uₙ and Sₙ formulas for Arithmetic (AP) and Geometric (GP) series.',
          'Apply S∞ = a / (1 - r) when |r| < 1.',
        ],
        keyTerms: [
          { term: 'Sum to Infinity', definition: 'Converges to a / (1 - r) only when -1 < r < 1.' },
        ],
        notes: [
          {
            heading: 'AP & GP Summary',
            summary: 'AP has constant difference d; GP has constant ratio r.',
            formula: {
              label: 'Series Sums',
              expression: 'AP: Sₙ = (n/2)[2a + (n-1)d]  |  GP: Sₙ = a(1-rⁿ)/(1-r)',
              example: 'For GP 12, 6, 3...: a = 12, r = 0.5 → S∞ = 12 / (1 - 0.5) = 24.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am3_3', topicId: 'am_3_3', category: 'Formula', front: 'When does a geometric progression have a finite sum to infinity?', back: 'When |r| < 1 (i.e. -1 < r < 1).' },
        ],
        questions: [
          {
            id: 'q_am3_3', topicId: 'am_3_3', unitId: 'am_u3', difficulty: 'Extended',
            question: 'A geometric progression has first term 18 and common ratio 1/3. Find its sum to infinity.',
            options: ['24', '27', '54', '12'], correctIndex: 1,
            explanation: 'S∞ = 18 / (1 - 1/3) = 18 / (2/3) = 27.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u4',
    number: 4,
    title: 'Vectors in Two Dimensions',
    description: 'i/j unit vectors, position vectors, vector intersections & relative velocity.',
    topics: [
      {
        id: 'am_4_1',
        unitId: 'am_u4',
        code: 'AM4.1',
        title: 'Unit Vectors & Vector Geometry',
        subtitle: 'Finding unit vectors v/|v|, ratio division & equating i and j components',
        estimatedMinutes: 15,
        learningObjectives: [
          'Find unit vectors parallel to a given vector ai + bj.',
          'Equate coefficients of i and j to solve intersection ratio problems.',
        ],
        keyTerms: [
          { term: 'Unit Vector', definition: 'Vector of magnitude 1 in the same direction: v / |v|.' },
        ],
        notes: [
          {
            heading: 'Equating Non-Parallel Vectors',
            summary: 'If λa + μb = pa + qb for non-parallel vectors a and b, then λ = p and μ = q.',
            formula: {
              label: 'Unit Vector & Scaling',
              expression: 'û = v ÷ |v|   |   Scaled vector = desired magnitude × û',
              example: 'Magnitude 15 along 3i + 4j (|v| = 5): 15/5 × (3i + 4j) = 9i + 12j.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am4_1', topicId: 'am_4_1', category: 'Formula', front: 'Find the unit vector parallel to 3i - 4j.', back: '(1/5)(3i - 4j) = 0.6i - 0.8j.' },
        ],
        questions: [
          {
            id: 'q_am4_1', topicId: 'am_4_1', unitId: 'am_u4', difficulty: 'Extended',
            question: 'Find a vector of magnitude 15 in the direction of 3i + 4j.',
            options: ['9i + 12j', '6i + 8j', '45i + 60j', '12i + 9j'], correctIndex: 0,
            explanation: 'Magnitude of 3i + 4j is 5; scaling by 15/5 = 3 gives 9i + 12j.', marks: 2,
          },
        ],
      },
      {
        id: 'am_4_2',
        unitId: 'am_u4',
        code: 'AM4.2',
        title: 'Constant Velocity & Relative Position',
        subtitle: 'r = r₀ + vt position equations, collisions & closest approach',
        estimatedMinutes: 15,
        learningObjectives: [
          'Write position vectors as r = r₀ + vt and derive velocity from speed and direction vector.',
          'Determine whether two particles collide by equating i and j coordinates at the same time t.',
        ],
        keyTerms: [
          { term: 'Velocity from Speed', definition: 'v = speed × (direction unit vector).' },
        ],
        notes: [
          {
            heading: 'Collision Condition',
            summary: 'Two particles collide only if the time t obtained from equating their i-components also satisfies their j-components.',
            points: [
              'Position equation: r(t) = r₀ + vt. Relative position vector of B from A: r_B - r_A.',
              'If t from i-components ≠ t from j-components, the paths cross at different times (NO collision!).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_am4_2', topicId: 'am_4_2', category: 'Application', front: 'A particle at (2i + j) moves with velocity (3i - 2j). Where is it at t = 4?', back: '(2 + 12)i + (1 - 8)j = 14i - 7j.' },
        ],
        questions: [
          {
            id: 'q_am4_2', topicId: 'am_4_2', unitId: 'am_u4', difficulty: 'Extended',
            question: 'A ship moves with velocity (6i + 8j) km/h. What is its speed?',
            options: ['14 km/h', '10 km/h', '48 km/h', '2 km/h'], correctIndex: 1,
            explanation: 'Speed = |v| = √(6² + 8²) = 10 km/h.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u5',
    number: 5,
    title: 'Calculus & Kinematics',
    description: 'Product/quotient/chain rules, trig/exp/log derivatives, integration, areas & kinematics.',
    topics: [
      {
        id: 'am_5_1',
        unitId: 'am_u5',
        code: 'AM5.1',
        title: 'Differentiation Rules & Applications',
        subtitle: 'Chain, product & quotient rules, e^(ax), ln(x), sin/cos/tan & connected rates',
        estimatedMinutes: 17,
        learningObjectives: [
          'Differentiate composite, product, and quotient expressions.',
          'Differentiate e^(ax), ln(ax + b), sin(ax), cos(ax), and tan(ax).',
          'Solve connected rates of change using dy/dt = (dy/dx)(dx/dt) and small increments δy ≈ (dy/dx)δx.',
        ],
        keyTerms: [
          { term: 'Product Rule', definition: 'd/dx(uv) = u(dv/dx) + v(du/dx).' },
          { term: 'Quotient Rule', definition: 'd/dx(u/v) = [v(du/dx) - u(dv/dx)] / v².' },
        ],
        notes: [
          {
            heading: 'Standard Derivatives & Core Calculus Rules (Radians!)',
            summary: 'Calculus with trigonometric functions is ALWAYS done in radians—if your calculator is in degrees, trig differentiation and integration formulas fail.',
            points: [
              'Chain rule: d/dx[f(g(x))] = f′(g(x)) × g′(x) — differentiate the outer function, then multiply by the derivative of the inside.',
              'Product rule: d/dx(uv) = u(dv/dx) + v(du/dx) — use whenever two x-terms are multiplied together.',
              'Quotient rule: d/dx(u/v) = [v(du/dx) - u(dv/dx)] / v² — order matters because of the minus sign!',
              'd/dx[sin(ax)] = a cos(ax);  d/dx[cos(ax)] = -a sin(ax);  d/dx[tan(ax)] = a sec²(ax).',
              'd/dx[e^(ax)] = a e^(ax);  d/dx[ln(ax + b)] = a / (ax + b).',
              'Stationary points occur when dy/dx = 0; check d²y/dx² (< 0 maximum, > 0 minimum) or sign change of dy/dx.',
            ],
            diagram: {
              src: '/assets/diagrams/am_calculus_graph.svg',
              alt: 'Illustrated curve showing tangent gradient dy/dx, turning point dy/dx=0, and shaded area integral',
              caption: 'Visual summary: differentiation gives slope (tangent); integration gives area under the curve.',
            },
            formula: {
              label: 'Worked Example (Product Rule + Turning Point)',
              expression: 'y = x × e^(2x)  ⇒  dy/dx = e^(2x) + 2x e^(2x) = e^(2x)(1 + 2x)',
              example: 'Set dy/dx = 0. Since e^(2x) > 0 always, 1 + 2x = 0 ⇒ x = -0.5, y = -0.5e⁻¹.',
            },
            examinerTip:
              'When integrating indefinite integrals, NEVER forget "+ c"! For areas below the x-axis, take the absolute value of the negative integral before adding regions together.',
          },
        ],
        flashcards: [
          { id: 'fc_am5_1', topicId: 'am_5_1', category: 'Formula', front: 'Differentiate y = ln(3x + 2).', back: '3 / (3x + 2).' },
          { id: 'fc_am5_1b', topicId: 'am_5_1', category: 'Formula', front: 'Differentiate y = cos(4x).', back: '-4 sin(4x).' },
        ],
        questions: [
          {
            id: 'q_am5_1', topicId: 'am_5_1', unitId: 'am_u5', difficulty: 'Extended',
            question: 'Differentiate y = x × e^(2x).',
            options: ['2e^(2x)', 'e^(2x)(1 + 2x)', '2x e^(2x)', 'e^(2x)(1 + x)'], correctIndex: 1,
            explanation: 'Product rule: (1)e^(2x) + x(2e^(2x)) = e^(2x)(1 + 2x).', marks: 3,
          },
        ],
      },
      {
        id: 'am_3_1',
        unitId: 'am_u5',
        code: 'AM5.2',
        title: 'Integration & Area Under Curves',
        subtitle: 'Indefinite integrals (+ c), definite integrals, reverse chain rule & areas between curves',
        estimatedMinutes: 16,
        learningObjectives: [
          'Integrate (ax + b)ⁿ, e^(ax), 1/(ax + b), sin(ax), cos(ax), and sec²(ax).',
          'Calculate definite areas under or between two curves (handling regions below the x-axis).',
        ],
        keyTerms: [
          { term: 'Area Below x-axis', definition: 'Definite integral evaluates negative; take its absolute value when computing total geometric area.' },
        ],
        notes: [
          {
            heading: 'Reverse Chain Rule Integration',
            summary: 'When integrating f(ax + b), integrate the outer function and divide by a (the coefficient of x).',
            formula: {
              label: 'Key Integrals',
              expression: '∫ e^(ax) dx = (1/a) e^(ax) + c   |   ∫ 1/(ax + b) dx = (1/a) ln|ax + b| + c',
              example: '∫(2x + 1)³ dx = (2x + 1)⁴ / (4 × 2) + c = (2x + 1)⁴ / 8 + c.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am3_1', topicId: 'am_3_1', category: 'Formula', front: 'Integrate ∫ 4/(2x - 1) dx.', back: '2 ln|2x - 1| + c.' },
        ],
        questions: [
          {
            id: 'q_am3_1', topicId: 'am_3_1', unitId: 'am_u5', difficulty: 'Extended',
            question: 'Evaluate ∫₀¹ 6e^(2x) dx.',
            options: ['3e² - 3', '6e² - 6', '3e²', '12e² - 12'], correctIndex: 0,
            explanation: 'Antiderivative is 3e^(2x). At 1 → 3e²; at 0 → 3(1) = 3. Result = 3e² - 3.', marks: 3,
          },
        ],
      },
      {
        id: 'am_5_3',
        unitId: 'am_u5',
        code: 'AM5.3',
        title: 'Kinematics with Calculus',
        subtitle: 'Displacement s, velocity v = ds/dt, acceleration a = dv/dt & total distance travelled',
        estimatedMinutes: 15,
        learningObjectives: [
          'Differentiate s → v → a and integrate a → v → s using initial conditions to find + c.',
          'Distinguish displacement from total distance by checking where v = 0 (turning points).',
        ],
        keyTerms: [
          { term: 'Instantaneous Rest', definition: 'Occurs whenever velocity v = 0; check if the particle reverses direction.' },
        ],
        notes: [
          {
            heading: 'Distance vs Displacement',
            summary: 'If v changes sign inside [t₁, t₂], split the integral at the root t* where v = 0 and sum |Δs| for each segment.',
            formula: {
              label: 'Kinematics Differentiation / Integration Chain',
              expression: 's —(d/dt)→ v —(d/dt)→ a   |   a —(∫dt)→ v —(∫dt)→ s  (+ c!)',
              example: 's = t³ - 6t² + 9t ⇒ v = 3t² - 12t + 9 = 3(t - 1)(t - 3) = 0 at t = 1 s, 3 s.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_am5_3', topicId: 'am_5_3', category: 'Application', front: 'Given a = 6t - 4 and v = 5 when t = 0, find v(t).', back: 'v = 3t² - 4t + 5.' },
        ],
        questions: [
          {
            id: 'q_am5_3', topicId: 'am_5_3', unitId: 'am_u5', difficulty: 'Extended',
            question: 'A particle moves with s = t³ - 6t² + 9t. At what times is it instantaneously at rest?',
            options: ['t = 0 and t = 3', 't = 1 and t = 3', 't = 2 only', 't = 1 and t = 4'], correctIndex: 1,
            explanation: 'v = ds/dt = 3t² - 12t + 9 = 3(t-1)(t-3) = 0 → t = 1 or t = 3.', marks: 3,
          },
        ],
      },
    ],
  },
];
