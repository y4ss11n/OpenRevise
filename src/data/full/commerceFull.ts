import type { SyllabusUnit } from '../../types/study';

export const ECONOMICS_UNITS: SyllabusUnit[] = [
  {
    id: 'econ_u1',
    number: 1,
    title: 'The Basic Economic Problem',
    description: 'Scarcity, factors of production, opportunity cost & Production Possibility Curves.',
    topics: [
      {
        id: 'econ_1_1',
        unitId: 'econ_u1',
        code: 'EC1.1',
        title: 'Scarcity, Choice & Factors of Production',
        subtitle: 'Economic problem, free vs economic goods & land/labour/capital/enterprise rewards',
        estimatedMinutes: 14,
        learningObjectives: [
          'Explain why scarcity forces choices and creates opportunity cost.',
          'Match the four factors of production to their rewards (rent, wages, interest, profit).',
        ],
        keyTerms: [
          { term: 'Opportunity Cost', definition: 'The next best alternative foregone when an economic decision is made.' },
          { term: 'Enterprise', definition: 'Risk-bearing and decision-making ability combining land, labour, and capital for profit.' },
        ],
        notes: [
          {
            heading: 'Economic Goods vs Free Goods',
            summary: 'Economic goods use scarce resources and carry an opportunity cost; free goods (e.g. sunlight, air) are abundant with zero opportunity cost.',
            comparison: {
              headers: ['Factor of Production', 'Meaning / Example', 'Factor Income Reward'],
              rows: [
                ['Land', 'All natural resources (minerals, rivers, farmland)', 'Rent'],
                ['Labour', 'Human mental & physical effort in production', 'Wages / Salaries'],
                ['Capital', 'Man-made aids to production (machines, factories)', 'Interest'],
                ['Enterprise', 'Risk-taking & organising the other three factors', 'Profit'],
              ],
            },
            examinerTip: 'In Economics, "capital" means physical machinery/equipment—NOT money in a bank account!',
          },
        ],
        flashcards: [
          { id: 'fc_ec1_1', topicId: 'econ_1_1', category: 'Definition', front: 'State the four factors of production and their factor incomes.', back: 'Land (rent), Labour (wages), Capital (interest), Enterprise (profit).' },
        ],
        questions: [
          {
            id: 'q_ec1_1', topicId: 'econ_1_1', unitId: 'econ_u1', difficulty: 'Core',
            question: 'What is the factor reward for capital?',
            options: ['Rent', 'Wages', 'Interest', 'Tax'], correctIndex: 2,
            explanation: 'Capital earns interest; land earns rent; labour earns wages; enterprise earns profit.', marks: 1,
          },
        ],
      },
      {
        id: 'econ_1_2',
        unitId: 'econ_u1',
        code: 'EC1.2',
        title: 'Production Possibility Curves (PPC)',
        subtitle: 'Efficient vs inefficient points, opportunity cost movements & outward/inward shifts',
        estimatedMinutes: 14,
        learningObjectives: [
          'Interpret points inside (unemployed resources), on (productive efficiency), and outside (unattainable) a PPC.',
          'Explain causes of outward shifts (better education, technology, capital investment, discovery of resources).',
        ],
        keyTerms: [
          { term: 'Productive Efficiency', definition: 'Operating ON the PPC boundary where producing more of one good requires giving up another.' },
        ],
        notes: [
          {
            heading: 'Movement vs Shift on a PPC',
            summary: 'Reallocating existing resources moves ALONG the curve; changing total quantity or quality of resources SHIFTS the whole PPC.',
            points: [
              'Point ON the curve = productively efficient (all resources fully used; increasing one good incurs opportunity cost).',
              'Point INSIDE the curve = unemployed / inefficiently used resources (e.g. recession).',
              'Point OUTSIDE the curve = currently unattainable given existing resources & technology.',
              'Outward shift drivers: education/training, new technology, investment in capital goods, immigration of skilled labour, discovering natural resources.',
            ],
            diagram: {
              src: '/assets/diagrams/econ_ppc_curve.svg',
              alt: 'Cartoon Production Possibility Curve showing efficient point A, inefficient point B, unattainable point C, and outward growth shift',
              caption: 'Points on the curve show full efficiency and opportunity cost; only an outward shift means true economic growth.',
            },
            examinerTip: 'A bowed-out (concave) PPC shows INCREASING opportunity cost because resources are not equally adaptable between both goods.',
          },
        ],
        flashcards: [
          { id: 'fc_ec1_2', topicId: 'econ_1_2', category: 'Application', front: 'What does a point strictly INSIDE a PPC indicate?', back: 'Unemployed or inefficiently used resources.' },
        ],
        questions: [
          {
            id: 'q_ec1_2', topicId: 'econ_1_2', unitId: 'econ_u1', difficulty: 'Extended',
            question: 'What shifts an economy’s PPC outward?',
            options: ['Falling consumer spending', 'Training workers and introducing new automation technology', 'Raising indirect taxes', 'Moving workers from cars to food'], correctIndex: 1,
            explanation: 'Higher productivity expands maximum potential output.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u2',
    number: 2,
    title: 'Allocation of Resources & Market Failure',
    description: 'Demand, supply, price mechanism, PED, PES, market economic systems & externalities.',
    topics: [
      {
        id: 'econ_2_1',
        unitId: 'econ_u2',
        code: 'EC2.1',
        title: 'Demand, Supply & Market Equilibrium',
        subtitle: 'Non-price determinants, excess demand/supply & equilibrium price shifts',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish movements along curves (caused by price) from shifts (income, tastes, costs, subsidies).',
          'Analyse how market forces clear excess demand (shortage) and excess supply (surplus).',
        ],
        keyTerms: [
          { term: 'Market Equilibrium', definition: 'Price where quantity demanded equals quantity supplied with no tendency to change.' },
        ],
        notes: [
          {
            heading: 'Demand, Supply, Equilibrium & Shifts',
            summary: 'Price determines QUANTITY demanded/supplied (a movement along the curve). Non-price factors shift the ENTIRE curve left or right, creating a new equilibrium price and quantity.',
            comparison: {
              headers: ['Situation', 'What Happens', 'How Market Clears'],
              rows: [
                ['Price above Pₑ', 'Excess Supply (Surplus): QS > QD', 'Firms cut prices → QD rises, QS falls to E'],
                ['Price below Pₑ', 'Excess Demand (Shortage): QD > QS', 'Buyers bid prices up → QD falls, QS rises to E'],
                ['Demand shifts RIGHT', 'Income/tastes/substitute price rises', 'New equilibrium at higher Pₑ and higher Qₑ'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/econ_supply_demand.svg',
              alt: 'Illustrated supply and demand graph showing equilibrium E, surplus, shortage, and rightward demand shift',
              caption: 'Supply & Demand: equilibrium E, surplus/shortage zones, and rightward demand shift D₁→D₂.',
            },
            examinerTip:
              'NEVER confuse a "change in demand" (curve shift caused by income, trends, ads) with a "change in quantity demanded" (movement along the curve caused ONLY by the good’s own price!).',
          },
        ],
        flashcards: [
          { id: 'fc_ec2_1', topicId: 'econ_2_1', category: 'Application', front: 'How does an increase in production wages shift the supply curve?', back: 'Shifts supply LEFT (inward) → higher equilibrium price and lower quantity.' },
        ],
        questions: [
          {
            id: 'q_ec2_1', topicId: 'econ_2_1', unitId: 'econ_u2', difficulty: 'Extended',
            question: 'If coffee and tea are substitutes and the price of coffee rises sharply, what happens to tea?',
            options: [
              'Demand for tea shifts left, lowering equilibrium price and quantity',
              'Demand for tea shifts right, raising equilibrium price and quantity',
              'Supply of tea shifts right, lowering price and raising quantity',
              'There is a movement down along the existing demand curve for tea',
            ], correctIndex: 1,
            explanation: 'Consumers switch from expensive coffee to tea, shifting tea demand right.', marks: 2,
          },
        ],
      },
      {
        id: 'econ_2_2',
        unitId: 'econ_u2',
        code: 'EC2.2',
        title: 'Elasticity (PED & PES) & Market Failure',
        subtitle: 'PED/PES calculations, revenue rule, external costs, merit/public goods & indirect taxes',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate PED and PES and predict total revenue changes when price rises or falls.',
          'Explain market failure from external costs (pollution), demerit goods, and missing public goods.',
        ],
        keyTerms: [
          { term: 'Price Inelastic Demand', definition: '|PED| < 1: percentage change in QD is smaller than % change in price, so raising price increases total revenue.' },
          { term: 'Public Good', definition: 'Non-excludable and non-rivalrous good (e.g. street lighting) under-provided by free markets due to free-riders.' },
        ],
        notes: [
          {
            heading: 'PED & Total Revenue Rule',
            summary: 'Inelastic (|PED| < 1) → raise price to boost revenue; Elastic (|PED| > 1) → cut price to boost revenue.',
            comparison: {
              headers: ['Elasticity Value', 'Meaning', 'Price Change to Raise Revenue'],
              rows: [
                ['|PED| < 1 (Inelastic)', '%ΔQD smaller than %ΔP (necessities, addicted)', 'RAISE price (tiny drop in QD)'],
                ['|PED| > 1 (Elastic)', '%ΔQD larger than %ΔP (luxuries, close substitutes)', 'CUT price (big surge in QD)'],
                ['|PED| = 1 (Unitary)', '%ΔQD equals %ΔP', 'Revenue stays unchanged'],
              ],
            },
            formula: {
              label: 'PED Formula',
              expression: 'PED = %ΔQuantity Demanded ÷ %ΔPrice',
              example: 'If price rises 10% and QD drops 4%, PED = −0.4 (inelastic).',
            },
            examinerTip: 'PED is almost always NEGATIVE because of the law of demand—state whether it is elastic/inelastic by comparing the size (ignoring the minus sign).',
          },
        ],
        flashcards: [
          { id: 'fc_ec2_2', topicId: 'econ_2_2', category: 'Formula', front: 'If PED = −2.0 and price drops by 10%, what happens to total revenue?', back: 'Quantity rises 20%, so total revenue INCREASES.' },
        ],
        questions: [
          {
            id: 'q_ec2_2', topicId: 'econ_2_2', unitId: 'econ_u2', difficulty: 'Extended',
            question: 'Why are street lights classified as a public good causing market failure?',
            options: [
              'Their high fixed costs create a natural monopoly with rising average costs',
              'They are non-excludable (free-rider problem) and non-rival in consumption',
              'They produce negative externalities that are underpriced by private firms',
              'Consumers lack perfect information about the long-term benefits of safety',
            ], correctIndex: 1,
            explanation: 'Non-excludability creates free-riders so private firms cannot profit.', marks: 2,
          },
        ],
      },
      {
        id: 'econ_2_3',
        unitId: 'econ_u2',
        code: 'EC2.3',
        title: 'Mixed Economy & Government Intervention',
        subtitle: 'Maximum/minimum prices, subsidies, regulation, privatisation & nationalisation',
        estimatedMinutes: 14,
        learningObjectives: [
          'Evaluate price ceilings (shortages) vs minimum price floors (surpluses).',
          'Assess privatisation vs state ownership on efficiency, quality, and affordability.',
        ],
        keyTerms: [
          { term: 'Maximum Price (Ceiling)', definition: 'Legal cap set BELOW equilibrium to keep essentials affordable, often causing shortages.' },
        ],
        notes: [
          {
            heading: 'Intervention Consequences',
            summary: 'Taxes internalise negative externalities; subsidies encourage merit goods (education/healthcare) and positive externalities.',
            comparison: {
              headers: ['Government Tool', 'Market Effect', 'Unintended Risk'],
              rows: [
                ['Maximum Price (Ceiling)', 'Set BELOW equilibrium to keep essentials affordable', 'Shortages (excess demand), queues & black markets'],
                ['Minimum Price (Floor)', 'Set ABOVE equilibrium (e.g. min wage, farm prices)', 'Surpluses (excess supply) or unemployment'],
                ['Indirect Tax / Subsidy', 'Tax shifts Supply LEFT; Subsidy shifts Supply RIGHT', 'Tax hits poor disproportionately (regressive); subsidy costs budget'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_ec2_3', topicId: 'econ_2_3', category: 'Application', front: 'What disequilibrium occurs if government sets a minimum price ABOVE market equilibrium?', back: 'Excess supply (surplus).' },
        ],
        questions: [
          {
            id: 'q_ec2_3', topicId: 'econ_2_3', unitId: 'econ_u2', difficulty: 'Extended',
            question: 'What is the intended economic effect of an indirect tax on cigarettes?',
            options: [
              'Shift supply right to lower retail prices and expand cigarette output',
              'Raise prices to internalise external costs and reduce consumption',
              'Eliminate the free-rider problem by making cigarettes non-excludable',
              'Encourage firms to increase advertising and maintain market demand',
            ], correctIndex: 1,
            explanation: 'Indirect taxes shift supply left, raising price to discourage demerit goods.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u3',
    number: 3,
    title: 'Microeconomic Decision Makers',
    description: 'Money & banking, household spending/saving, workers, trade unions, firms & market structures.',
    topics: [
      {
        id: 'econ_3_1',
        unitId: 'econ_u3',
        code: 'EC3.1',
        title: 'Money, Banking, Households & Workers',
        subtitle: 'Functions of money, central vs commercial banks, wage differentials & trade unions',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain functions of money, commercial banks, and central bank (lender of last resort, monetary policy).',
          'Analyse wage vs non-wage factors, division of labour, and trade union collective bargaining.',
        ],
        keyTerms: [
          { term: 'Central Bank', definition: 'Issues currency, manages government debt, sets base interest rates, and acts as lender of last resort.' },
        ],
        notes: [
          {
            heading: 'Income & Spending Patterns',
            summary: 'Lower-income households spend a higher proportion (APC) on necessities; higher-income households save a higher proportion.',
            points: [
              'Four functions of money: medium of exchange, unit of account (measure of value), store of value, standard of deferred payment.',
              'Central bank vs Commercial banks: Central bank sets interest rates, issues currency & regulates; commercial banks take deposits & lend to public/firms.',
              'Trade union wage claims succeed best when labour demand is inelastic, firm profits are high, and union density is strong.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ec3_1', topicId: 'econ_3_1', category: 'Definition', front: 'List the four functions of money.', back: 'Medium of exchange, store of value, unit of account (measure of value), standard of deferred payment.' },
        ],
        questions: [
          {
            id: 'q_ec3_1', topicId: 'econ_3_1', unitId: 'econ_u3', difficulty: 'Core',
            question: 'Which institution acts as banker to the government and lender of last resort?',
            options: ['Retail commercial bank', 'Central bank', 'Stock exchange', 'Trade union'], correctIndex: 1,
            explanation: 'Central banks manage national currency, interest rates, and banking stability.', marks: 1,
          },
        ],
      },
      {
        id: 'econ_3_2',
        unitId: 'econ_u3',
        code: 'EC3.2',
        title: 'Firms, Costs, Economies of Scale & Market Structure',
        subtitle: 'Fixed/variable costs, horizontal/vertical mergers, economies of scale & monopoly vs competition',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate TC, AC, TR, AR, and profit; distinguish internal vs external economies of scale.',
          'Evaluate competitive markets vs monopoly pricing, innovation, and consumer choice.',
        ],
        keyTerms: [
          { term: 'Economies of Scale', definition: 'Reduction in long-run average cost per unit as a firm expands its output scale.' },
          { term: 'Vertical Integration', definition: 'Merger between firms at different production stages in the same industry (backward or forward).' },
        ],
        notes: [
          {
            heading: 'Internal Economies vs Diseconomies of Scale',
            summary: 'Purchasing, technical, financial, managerial, and marketing economies lower AC; poor communication and coordination cause diseconomies above optimal size.',
            comparison: {
              headers: ['Cost / Structure', 'Key Definition', 'Example / Effect'],
              rows: [
                ['Fixed vs Variable Cost', 'FC stays flat with output; VC rises with output', 'Rent (FC) vs raw materials & piece-rate wages (VC)'],
                ['Internal Economies', 'Bulk-buying, specialist machines, cheap loans', 'Average cost per unit falls as firm grows'],
                ['Monopoly vs Competition', '1 dominant seller vs many competing sellers', 'Monopoly: higher prices, less choice, possible R&D'],
              ],
            },
            formula: {
              label: 'Average Cost & Profit',
              expression: 'AC = Total Cost ÷ Output    ·    Profit = Total Revenue − Total Cost',
              example: 'If FC = $1000, VC = $4/unit, Output = 500 → TC = $3000, AC = $6.00/unit.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_ec3_2', topicId: 'econ_3_2', category: 'Application', front: 'Give two disadvantages of a pure monopoly for consumers.', back: 'Higher prices/restricted output due to lack of competition, and weaker incentive for customer service or cost efficiency.' },
        ],
        questions: [
          {
            id: 'q_ec3_2', topicId: 'econ_3_2', unitId: 'econ_u3', difficulty: 'Extended',
            question: 'A car manufacturer acquires a tyre supplier. What type of merger is this?',
            options: ['Horizontal merger', 'Backward vertical integration', 'Forward vertical integration', 'Conglomerate merger'], correctIndex: 1,
            explanation: 'Acquiring an earlier upstream supplier is backward vertical integration.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u4',
    number: 4,
    title: 'Government & The Macroeconomy',
    description: 'Macroeconomic aims, fiscal policy, monetary policy, supply-side policies, inflation & unemployment.',
    topics: [
      {
        id: 'econ_4_1',
        unitId: 'econ_u4',
        code: 'EC4.1',
        title: 'Macroeconomic Aims & Policies',
        subtitle: 'Five macro aims, fiscal budgets, interest rates, supply-side reforms & policy conflicts',
        estimatedMinutes: 16,
        learningObjectives: [
          'Recall the 5 macroeconomic aims: growth, low unemployment, low stable inflation, BOP stability, redistribution.',
          'Compare fiscal, monetary, and supply-side policies and explain policy trade-offs (growth vs inflation).',
        ],
        keyTerms: [
          { term: 'Monetary Policy', definition: 'Adjusting base interest rates and money supply to influence borrowing, spending, and inflation.' },
          { term: 'Supply-Side Policy', definition: 'Long-run measures (education, training, deregulation, R&D) boosting productive capacity (LRAS/PPC).' },
        ],
        notes: [
          {
            heading: 'Expansionary vs Contractionary Demand Policy',
            summary: 'Cutting taxes or interest rates raises AD (reduces unemployment, risks demand-pull inflation); raising rates cools inflation.',
            comparison: {
              headers: ['Policy Type', 'Main Tools', 'Primary Strength & Lag'],
              rows: [
                ['Fiscal Policy', 'Government spending (G) & taxation (T)', 'Direct impact on AD & inequality; risks budget deficit'],
                ['Monetary Policy', 'Central bank interest rates & money supply', 'Fast to change; hurts borrowers/investment if rates spike'],
                ['Supply-Side Policy', 'Education, R&D, deregulation, privatisation', 'Boosts long-run growth without inflation; slow to take effect'],
              ],
            },
            examinerTip: 'In 8-mark evaluation questions, ALWAYS identify a policy conflict (e.g. stimulating growth reduces unemployment but risks demand-pull inflation).',
          },
        ],
        flashcards: [
          { id: 'fc_ec4_1', topicId: 'econ_4_1', category: 'Evaluation', front: 'How can supply-side policy solve growth vs inflation conflicts?', back: 'Expanding productive capacity shifts LRAS/PPC outward, allowing higher GDP without overheating prices.' },
        ],
        questions: [
          {
            id: 'q_ec4_1', topicId: 'econ_4_1', unitId: 'econ_u4', difficulty: 'Extended',
            question: 'How does raising central bank interest rates help curb demand-pull inflation?',
            options: ['Encourages higher borrowing', 'Increases mortgage/loan costs and rewards saving, reducing C and I', 'Boosts government deficit', 'Lowers the exchange rate'], correctIndex: 1,
            explanation: 'Higher rates deter borrowing and encourage saving, cooling aggregate demand.', marks: 2,
          },
        ],
      },
      {
        id: 'econ_4_2',
        unitId: 'econ_u4',
        code: 'EC4.2',
        title: 'Economic Growth, Inflation & Unemployment',
        subtitle: 'Real GDP, demand-pull vs cost-push CPI inflation & cyclical vs structural unemployment',
        estimatedMinutes: 16,
        learningObjectives: [
          'Distinguish real vs nominal GDP and calculate CPI inflation.',
          'Compare frictional, structural, seasonal, and cyclical (demand-deficient) unemployment.',
        ],
        keyTerms: [
          { term: 'Cost-Push Inflation', definition: 'Rising general price level driven by higher input/wage costs shifting AS left.' },
          { term: 'Structural Unemployment', definition: 'Long-term joblessness from industry decline or skills mismatch in a changing economy.' },
        ],
        notes: [
          {
            heading: 'Macro Indicators Summary',
            summary: 'Cyclical unemployment rises during recessions (low AD); structural unemployment persists even in booms until workers retrain.',
            comparison: {
              headers: ['Unemployment Type', 'Cause', 'Best Policy Fix'],
              rows: [
                ['Frictional', 'Time lag moving between jobs', 'Better job centres & online portals'],
                ['Structural', 'Skills mismatch / declining industry / AI', 'Retraining subsidies & education'],
                ['Cyclical (Demand-Deficient)', 'Recession / falling Aggregate Demand', 'Expansionary fiscal or monetary policy'],
              ],
            },
            points: [
              'Demand-pull inflation: AD grows faster than AS ("too much money chasing too few goods").',
              'Cost-push inflation: higher wages, oil, or raw material prices force firms to raise prices.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ec4_2', topicId: 'econ_4_2', category: 'Definition', front: 'Distinguish demand-pull from cost-push inflation.', back: 'Demand-pull: excessive AD ("too much money chasing too few goods"). Cost-push: rising wages/raw material costs.' },
        ],
        questions: [
          {
            id: 'q_ec4_2', topicId: 'econ_4_2', unitId: 'econ_u4', difficulty: 'Extended',
            question: 'Factory workers lose jobs because automation replaced their assembly tasks. Which type of unemployment is this?',
            options: ['Frictional', 'Seasonal', 'Structural', 'Cyclical'], correctIndex: 2,
            explanation: 'Technological change creating a skills mismatch causes structural unemployment.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u5',
    number: 5,
    title: 'Economic Development & Living Standards',
    description: 'GDP per head, HDI, absolute vs relative poverty, population pyramids & developing economies.',
    topics: [
      {
        id: 'econ_5_1',
        unitId: 'econ_u5',
        code: 'EC5.1',
        title: 'Living Standards, HDI & Poverty',
        subtitle: 'GDP per capita limitations, Human Development Index & policies reducing poverty',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare real GDP per head with HDI (GNI per head, life expectancy, mean/expected years of schooling).',
          'Distinguish absolute vs relative poverty and evaluate education, healthcare, and progressive taxation.',
        ],
        keyTerms: [
          { term: 'HDI (Human Development Index)', definition: 'Composite welfare measure combining income (GNI/head), health (life expectancy), and education.' },
        ],
        notes: [
          {
            heading: 'Why Real GDP per Head Has Limitations',
            summary: 'Ignores income inequality, unpaid/informal output, working hours, environmental pollution, and public healthcare quality.',
            points: [
              'HDI integrates 3 dimensions: GNI per head (PPP), Life Expectancy at birth, and Mean/Expected Years of Schooling.',
              'Absolute poverty = income below threshold needed for basic food, water & shelter; Relative poverty = living below average national standard.',
              'Poverty reduction policies: free education & healthcare, progressive income tax, minimum wage laws, and attracting inward FDI.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ec5_1', topicId: 'econ_5_1', category: 'Definition', front: 'State the three dimensions of the Human Development Index (HDI).', back: 'Standard of living (GNI per head PPP), Health (life expectancy at birth), Education (mean & expected years of schooling).' },
        ],
        questions: [
          {
            id: 'q_ec5_1', topicId: 'econ_5_1', unitId: 'econ_u5', difficulty: 'Core',
            question: 'Which indicator is included in HDI but NOT in GDP per capita?',
            options: ['Total exports', 'Life expectancy at birth', 'Exchange rate', 'National debt'], correctIndex: 1,
            explanation: 'HDI integrates health (life expectancy) and education alongside income.', marks: 1,
          },
        ],
      },
      {
        id: 'econ_5_2',
        unitId: 'econ_u5',
        code: 'EC5.2',
        title: 'Population Growth & Development',
        subtitle: 'Birth/death rates, migration, dependency ratios & ageing vs youthful populations',
        estimatedMinutes: 13,
        learningObjectives: [
          'Analyse demographic transition drivers and ageing vs youthful dependency ratios.',
        ],
        keyTerms: [
          { term: 'Dependency Ratio', definition: 'Proportion of non-working dependents (young + elderly) supported by the working-age population.' },
        ],
        notes: [
          {
            heading: 'Ageing Population Impacts',
            summary: 'Raises pension and healthcare spending while shrinking the tax-paying labour force unless retirement ages rise.',
            points: [
              'Youthful population (wide pyramid base) strains schools & childcare now, but provides a large future workforce.',
              'Ageing population (narrow base, wide top) raises old-age dependency ratio, healthcare & pension bills.',
              'Responses: raising retirement age, encouraging skilled immigration, boosting productivity via automation.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ec5_2', topicId: 'econ_5_2', category: 'Application', front: 'Give one fiscal pressure caused by an ageing population.', back: 'Higher government spending on state pensions and elderly healthcare from a smaller working tax base.' },
        ],
        questions: [
          {
            id: 'q_ec5_2', topicId: 'econ_5_2', unitId: 'econ_u5', difficulty: 'Core',
            question: 'As a country develops economically, what typically happens to birth rates?',
            options: [
              'They rise steadily as higher household incomes lower the cost of childcare',
              'They fall with wider female education, careers, and lower infant mortality',
              'They remain unchanged because cultural birth norms never respond to income',
              'They drop below zero as death rates overtake births in early development',
            ], correctIndex: 1,
            explanation: 'Higher living standards and education typically lower birth rates.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u6',
    number: 6,
    title: 'International Trade & Globalisation',
    description: 'Specialisation, MNCs, tariffs/quotas, floating exchange rates & Balance of Payments.',
    topics: [
      {
        id: 'econ_6_1',
        unitId: 'econ_u6',
        code: 'EC6.1',
        title: 'Globalisation, Free Trade & Protectionism',
        subtitle: 'Comparative advantage, MNCs, tariffs/quotas/embargoes & infant industry arguments',
        estimatedMinutes: 15,
        learningObjectives: [
          'Evaluate benefits and costs of multinational corporations (MNCs) and free trade.',
          'Analyse tariffs, quotas, subsidies, and embargoes—including retaliation risks.',
        ],
        keyTerms: [
          { term: 'Tariff', definition: 'Tax placed on imported goods to raise their domestic price and protect local producers.' },
        ],
        notes: [
          {
            heading: 'Arguments For & Against Protectionism',
            summary: 'Protects infant industries and domestic jobs short-term, but raises consumer prices, lowers choice, and risks retaliatory tariffs.',
            comparison: {
              headers: ['Trade Barrier', 'How It Works', 'Key Side Effect'],
              rows: [
                ['Tariff', 'Import tax per unit / % of value', 'Raises revenue, but raises consumer prices'],
                ['Quota', 'Physical limit on import quantity', 'No tax revenue for govt; pushes prices up'],
                ['Subsidy / Embargo', 'Export grant / total import ban', 'Subsidies burden taxpayers; embargoes cut choice'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_ec6_1', topicId: 'econ_6_1', category: 'Evaluation', front: 'What is a key risk of imposing tariffs on imported steel?', back: 'Retaliatory tariffs hurt domestic exporters and higher steel input costs harm local car/construction firms.' },
        ],
        questions: [
          {
            id: 'q_ec6_1', topicId: 'econ_6_1', unitId: 'econ_u6', difficulty: 'Core',
            question: 'Which trade barrier sets a physical numerical limit on the volume of imports allowed?',
            options: ['Tariff', 'Quota', 'Export subsidy', 'Devaluation'], correctIndex: 1,
            explanation: 'A quota caps the physical quantity of imports.', marks: 1,
          },
        ],
      },
      {
        id: 'econ_6_2',
        unitId: 'econ_u6',
        code: 'EC6.2',
        title: 'Exchange Rates & Balance of Payments',
        subtitle: 'Appreciation vs depreciation, SPICED export/import effects & Current Account components',
        estimatedMinutes: 16,
        learningObjectives: [
          'Explain causes and effects of currency appreciation/depreciation on exports, imports, and inflation.',
          'List the 4 components of the Current Account (Goods, Services, Primary Income, Secondary Income).',
        ],
        keyTerms: [
          { term: 'Depreciation', definition: 'Fall in a floating currency’s value: exports become cheaper abroad and imports become dearer at home.' },
        ],
        notes: [
          {
            heading: 'SPICED Mnemonic',
            summary: 'Strong Pound = Imports Cheaper, Exports Dearer (worsens trade deficit if demand is price elastic).',
            points: [
              'Appreciation lowers cost-push inflation (cheaper imported raw materials) but hurts domestic exporters & tourism.',
              'Depreciation boosts export competitiveness and jobs, but risks imported inflation.',
              'Current Account = Trade in Goods + Trade in Services + Primary Income (wages/profits/interest) + Secondary Income (remittances/foreign aid).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ec6_2', topicId: 'econ_6_2', category: 'Application', front: 'How does currency depreciation affect a current account deficit (assuming elastic demand)?', back: 'Cheaper exports boost export revenue while costlier imports cut import spending, improving the current account.' },
        ],
        questions: [
          {
            id: 'q_ec6_2', topicId: 'econ_6_2', unitId: 'econ_u6', difficulty: 'Extended',
            question: 'Which item belongs in the Secondary Income section of the Current Account?',
            options: [
              'Foreign tourists spending money at domestic coastal hotels',
              'Multinational firms building a new manufacturing factory abroad',
              'Workers’ remittances and international government aid transfers',
              'Interest and dividends paid on overseas share investments',
            ], correctIndex: 2,
            explanation: 'Unilateral transfers such as remittances and foreign aid are Secondary Income.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const ACCOUNTING_UNITS: SyllabusUnit[] = [
  {
    id: 'acc_u1',
    number: 1,
    title: 'Double-Entry Bookkeeping & Books of Prime Entry',
    description: 'Accounting equation, DEAD CLIC rules, books of prime entry, 3-column cash books & discounts.',
    topics: [
      {
        id: 'acc_1_1',
        unitId: 'acc_u1',
        code: 'AC1.1',
        title: 'The Accounting Equation & Double Entry',
        subtitle: 'Assets = Capital + Liabilities, DEAD CLIC debit/credit rules & ledger balancing',
        estimatedMinutes: 14,
        learningObjectives: [
          'Apply Assets = Capital + Liabilities and DEAD CLIC to record transactions.',
          'Balance T-accounts cleanly with balance c/d and balance b/d.',
        ],
        keyTerms: [
          { term: 'DEAD CLIC', definition: 'Debit increases Expenses, Assets, Drawings; Credit increases Liabilities, Income, Capital.' },
        ],
        notes: [
          {
            heading: 'The Accounting Equation, DEAD CLIC & Discounts',
            summary: 'Every single transaction affects TWO accounts equally so the accounting equation Assets = Capital + Liabilities ALWAYS stays balanced.',
            points: [
              'DEAD (Debit increases): Drawings, Expenses, Assets. (Decrease = Credit!)',
              'CLIC (Credit increases): Capital, Liabilities, Income/Sales. (Decrease = Debit!)',
              'Trade discount: deducted on the invoice BEFORE recording—NEVER entered in the ledger books.',
              'Cash discount (allowed / received): rewards prompt payment and IS recorded in the 3-column cash book.',
            ],
            diagram: {
              src: '/assets/diagrams/acc_double_entry_scales.svg',
              alt: 'Illustrated balanced scale showing Assets equals Capital plus Liabilities alongside DEAD CLIC debit/credit rules',
              caption: 'Balance scale equation + DEAD CLIC cheat card for every double-entry transaction.',
            },
            formula: {
              label: 'Worked Double-Entry Example',
              expression: 'Buy goods $900 on credit from K. Patel → Dr Purchases $900 | Cr K. Patel $900',
              example: 'Purchases is an Expense (increases → Debit). K. Patel is a Liability / Trade Payable (increases → Credit).',
            },
            examinerTip:
              'When balancing a T-account at month-end, write "balance c/d" on the shorter side and bring it down as "balance b/d" on the OPPOSITE side for the start of next month.',
          },
        ],
        flashcards: [
          { id: 'fc_ac1_1', topicId: 'acc_1_1', category: 'Formula', front: 'State DEAD CLIC for debit and credit increases.', back: 'Debits increase Expenses, Assets, Drawings; Credits increase Liabilities, Income, Capital.' },
        ],
        questions: [
          {
            id: 'q_ac1_1', topicId: 'acc_1_1', unitId: 'acc_u1', difficulty: 'Core',
            question: 'A business buys inventory for $900 on credit from K. Patel. Which double entry is correct?',
            options: ['Dr Purchases $900, Cr Bank $900', 'Dr Purchases $900, Cr K. Patel $900', 'Dr K. Patel $900, Cr Purchases $900', 'Dr Inventory $900, Cr Cash $900'], correctIndex: 1,
            explanation: 'Purchases (Expense) is debited; trade payable K. Patel (Liability) is credited.', marks: 1,
          },
        ],
      },
      {
        id: 'acc_1_2',
        unitId: 'acc_u1',
        code: 'AC1.2',
        title: 'Books of Prime Entry & Petty Cash',
        subtitle: 'Sales/Purchases journals, return journals, 3-column cash book & imprest petty cash system',
        estimatedMinutes: 15,
        learningObjectives: [
          'Match business documents (invoice, credit note, debit note, statement) to books of prime entry.',
          'Operate the imprest petty cash system and reconcile discount columns.',
        ],
        keyTerms: [
          { term: 'Credit Note', definition: 'Issued by a supplier to a customer for returned goods or overcharges; recorded in Returns journals.' },
          { term: 'Imprest System', definition: 'Petty cash is topped up at period-end by exact amount spent so it starts each period at a fixed float.' },
        ],
        notes: [
          {
            heading: 'Source Document Matching',
            summary: 'Credit Purchases → Purchases Journal (Invoice); Sales Returns → Sales Returns Journal (Credit Note issued).',
            comparison: {
              headers: ['Source Document', 'Book of Prime Entry', 'Transaction Type'],
              rows: [
                ['Sales Invoice (issued)', 'Sales Journal', 'Goods sold on credit'],
                ['Purchase Invoice (received)', 'Purchases Journal', 'Goods bought on credit'],
                ['Credit Note (issued / received)', 'Sales / Purchases Returns Journal', 'Goods returned by/to credit party'],
              ],
            },
            points: [
              'Petty Cash Imprest System: restore the cash float by reimbursing the exact amount spent on vouchers during the period.',
              'Three-column Cash Book tracks Cash, Bank, and memo Discount Allowed (Dr) / Discount Received (Cr) columns.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac1_2', topicId: 'acc_1_2', category: 'Definition', front: 'Which document triggers an entry in the Sales Returns Journal?', back: 'A credit note issued to the credit customer.' },
        ],
        questions: [
          {
            id: 'q_ac1_2', topicId: 'acc_1_2', unitId: 'acc_u1', difficulty: 'Core',
            question: 'Petty cash imprest float is $150. During May $118 was spent on vouchers. How much cash restores the imprest?',
            options: ['$32', '$118', '$150', '$268'], correctIndex: 1,
            explanation: 'Restoring the float back to $150 requires reimbursing the exact $118 spent.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u2',
    number: 2,
    title: 'Verification, Errors & Control Accounts',
    description: 'Trial balance, 6 errors not revealed, suspense accounts, bank reconciliation & control accounts.',
    topics: [
      {
        id: 'acc_2_1',
        unitId: 'acc_u2',
        code: 'AC2.1',
        title: 'Trial Balance, Errors & Suspense Accounts',
        subtitle: 'Errors NOT shown by trial balance (Omission, Commission, Principle, Original Entry, Reversal, Compensating) & journal corrections',
        estimatedMinutes: 16,
        learningObjectives: [
          'Classify the 6 errors that do NOT stop a trial balance agreeing.',
          'Pass journal entries via a Suspense Account to clear one-sided casting or posting errors.',
        ],
        keyTerms: [
          { term: 'Error of Principle', definition: 'Posting to the wrong CLASS of account (e.g. debiting Motor Expenses instead of Motor Vehicles).' },
        ],
        notes: [
          {
            heading: 'Correcting Errors Step-by-Step',
            summary: 'Ask: 1) What WAS entered? 2) What SHOULD have been entered? 3) What journal bridges from (1) to (2)?',
            points: [
              '6 errors NOT affecting the trial balance (O-P-C-O-R-C): Omission, Principle (wrong class), Commission (wrong person, same class), Original Entry (wrong amount both sides), Reversal, Compensating.',
              'Only one-sided errors (casting error, single posting, wrong side twice) create a Suspense Account difference.',
              'Always write a clear narrative line underneath every General Journal entry for full presentation marks.',
            ],
            examinerTip: 'After correcting profit, remember: omitting an expense OVERSTATES profit, while omitting income UNDERSTATES profit.',
          },
        ],
        flashcards: [
          { id: 'fc_ac2_1', topicId: 'acc_2_1', category: 'Definition', front: 'Buying a delivery van debited to Motor Expenses instead of Motor Vehicles is which error?', back: 'Error of Principle (capital expenditure treated as revenue expenditure).' },
        ],
        questions: [
          {
            id: 'q_ac2_1', topicId: 'acc_2_1', unitId: 'acc_u2', difficulty: 'Extended',
            question: 'Credit sales of $400 to Ali were debited to Aliyah’s account instead. Which error is this?',
            options: ['Error of principle', 'Error of commission', 'Error of omission', 'Complete reversal'], correctIndex: 1,
            explanation: 'Wrong person’s account in the same class (Receivables) is an error of commission.', marks: 1,
          },
        ],
      },
      {
        id: 'acc_2_2',
        unitId: 'acc_u2',
        code: 'AC2.2',
        title: 'Bank Reconciliation & Control Accounts',
        subtitle: 'Updated Cash Book vs Bank Reconciliation Statement, unpresented cheques & SLCA/PLCA',
        estimatedMinutes: 15,
        learningObjectives: [
          'Update Cash Book for standing orders, direct debits, bank charges, and dishonoured cheques BEFORE preparing the Bank Reconciliation Statement.',
          'Prepare Sales Ledger and Purchases Ledger Control Accounts (contra entries, dishonoured cheques, interest charged).',
        ],
        keyTerms: [
          { term: 'Unpresented Cheque', definition: 'Cheque paid out and credited in our Cash Book that has not yet cleared the bank statement.' },
        ],
        notes: [
          {
            heading: 'Two-Step Bank Reconciliation',
            summary: 'Step 1: Put bank-only items (charges, standing orders, credit transfers) into the Updated Cash Book. Step 2: Reconcile timing differences (unpresented cheques, uncredited lodgements).',
            points: [
              'If starting from Balance per Updated Cash Book: ADD unpresented cheques, LESS uncredited deposits/lodgements = Bank Statement balance.',
              'SLCA (Sales Ledger Control Account) tracks total Trade Receivables (Dr: credit sales, dishonoured cheques, interest charged; Cr: receipts, sales returns, discounts allowed, bad debts, contra).',
              'PLCA (Purchases Ledger Control Account) mirrors Trade Payables (Cr: credit purchases; Dr: payments, returns, discounts received, contra).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac2_2', topicId: 'acc_2_2', category: 'Application', front: 'Where is a bank overdraft interest charge recorded: Updated Cash Book or Bank Reconciliation Statement?', back: 'Updated Cash Book (credit side)—it is already on the bank statement.' },
        ],
        questions: [
          {
            id: 'q_ac2_2', topicId: 'acc_2_2', unitId: 'acc_u2', difficulty: 'Extended',
            question: 'In a Sales Ledger Control Account, which side records a customer’s dishonoured cheque?',
            options: [
              'Credit side (reduces the customer’s outstanding balance)',
              'Debit side (restores the customer’s outstanding balance)',
              'Omitted from the control account until payment is received',
              'Entered only inside the Purchases Ledger Control Account',
            ], correctIndex: 1,
            explanation: 'A bounced cheque cancels the earlier credit payment, restoring the receivable balance on the debit side.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u3',
    number: 3,
    title: 'Accounting Adjustments & Valuation',
    description: 'Accruals & prepayments, irrecoverable debts, provision for doubtful debts, depreciation & inventory.',
    topics: [
      {
        id: 'acc_3_1_adj',
        unitId: 'acc_u3',
        code: 'AC3.1',
        title: 'Accruals, Prepayments & Bad Debts',
        subtitle: 'Matching concept adjustments, irrecoverable debts & provision for doubtful debts',
        estimatedMinutes: 15,
        learningObjectives: [
          'Adjust expense/income ledger accounts for accrued and prepaid balances c/d.',
          'Calculate increase or decrease in Provision for Doubtful Debts on the Income Statement.',
        ],
        keyTerms: [
          { term: 'Prudence & Accruals', definition: 'Match expenses/income to the accounting period incurred; provide for doubtful debts so receivables are not overstated.' },
        ],
        notes: [
          {
            heading: 'Provision Movement Rule',
            summary: 'Only the CHANGE (increase = expense, decrease = other income) enters the Income Statement; the full closing provision is deducted from Trade Receivables in the SOFP.',
            comparison: {
              headers: ['Year-End Item', 'Income Statement Adjustment', 'SOFP Classification'],
              rows: [
                ['Expense Accrued (owing)', 'ADD to expense paid', 'Current Liability'],
                ['Expense Prepaid (in advance)', 'SUBTRACT from expense paid', 'Current Asset'],
                ['Income Accrued / Prepaid', 'ADD accrued · SUBTRACT prepaid', 'Current Asset / Current Liability'],
              ],
            },
            points: [
              'Bad (irrecoverable) debt written off: Dr Irrecoverable Debts, Cr Customer account (reduces Trade Receivables BEFORE calculating % provision!).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac3_1a', topicId: 'acc_3_1_adj', category: 'Application', front: 'Rent accrued (owing) at year-end is shown as what on the SOFP?', back: 'Current Liability.' },
        ],
        questions: [
          {
            id: 'q_ac3_1a', topicId: 'acc_3_1_adj', unitId: 'acc_u3', difficulty: 'Extended',
            question: 'Provision for doubtful debts was $800 last year and should be $650 this year. Income Statement effect?',
            options: [
              '$650 recorded as an administrative expense in the Income Statement',
              '$150 recorded as an expense reducing profit for the year',
              '$150 recorded as other income added to gross profit',
              '$800 recorded as other income added to gross profit',
            ], correctIndex: 2,
            explanation: 'A $150 decrease in provision reduces expected losses and is credited as other income.', marks: 2,
          },
        ],
      },
      {
        id: 'acc_3_2_dep',
        unitId: 'acc_u3',
        code: 'AC3.2',
        title: 'Depreciation, Disposal & Inventory Valuation',
        subtitle: 'Straight-line vs reducing balance vs revaluation, asset disposal & lower of cost and NRV',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate straight-line, reducing-balance, and revaluation depreciation and complete Disposal T-accounts.',
          'Value closing inventory at the lower of Cost and Net Realisable Value (NRV).',
        ],
        keyTerms: [
          { term: 'Net Realisable Value (NRV)', definition: 'Estimated selling price minus any repair or selling costs needed to complete the sale.' },
        ],
        notes: [
          {
            heading: 'Disposal Account Check',
            summary: 'Transfer original Cost to Dr Disposal, Provision for Depreciation to Cr Disposal, Sale Proceeds to Cr Disposal; balance gives Profit or Loss on Disposal.',
            formula: {
              label: 'Straight-Line vs Reducing Balance',
              expression: 'Straight-Line = (Cost − Residual) ÷ Useful Life    ·    Reducing Balance = % × Net Book Value',
              example: 'Cost $10,000, 20% reducing balance: Yr 1 = $2,000 (NBV $8,000); Yr 2 = 20% × $8,000 = $1,600.',
            },
            points: [
              'Inventory rule (IAS 2 / Prudence): ALWAYS value closing inventory at the LOWER of Cost and Net Realisable Value (Selling Price − Repair/Selling Costs).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac3_2d', topicId: 'acc_3_2_dep', category: 'Formula', front: 'Inventory costs $4,200; selling price $4,500 after $500 repairs. Balance sheet value?', back: 'NRV = $4,500 − $500 = $4,000 (< $4,200 cost), so value at $4,000.' },
        ],
        questions: [
          {
            id: 'q_ac3_2d', topicId: 'acc_3_2_dep', unitId: 'acc_u3', difficulty: 'Extended',
            question: 'Equipment costs $20,000 and depreciates at 20% p.a. using the reducing-balance method. Year 2 depreciation charge?',
            options: ['$4,000', '$3,200', '$2,560', '$12,800'], correctIndex: 1,
            explanation: 'Year 1 dep = $4,000 → NBV = $16,000. Year 2 dep = 20% × $16,000 = $3,200.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u4',
    number: 4,
    title: 'Financial Statements of Organisations',
    description: 'Sole traders, partnerships, limited companies, clubs & societies, incomplete records & manufacturing.',
    topics: [
      {
        id: 'acc_4_1_st',
        unitId: 'acc_u4',
        code: 'AC4.1',
        title: 'Sole Traders & Partnerships',
        subtitle: 'Income Statement, SOFP, Appropriation Account, interest on drawings/capital & current accounts',
        estimatedMinutes: 16,
        learningObjectives: [
          'Prepare sole trader Income Statements (Cost of Sales, Gross Profit, Profit for the Year) and SOFPs.',
          'Prepare Partnership Appropriation Accounts and Partners’ Current Accounts.',
        ],
        keyTerms: [
          { term: 'Partner’s Current Account', definition: 'Tracks accumulated shares of profit, salaries, interest on capital minus drawings and interest on drawings.' },
        ],
        notes: [
          {
            heading: 'Appropriation Sign Rule',
            summary: 'Add Interest on Drawings to Profit for the Year before deducting Partner Salaries and Interest on Capital to find Residual Profit.',
            points: [
              'Sole Trader Income Statement: Revenue − Sales Returns − Cost of Sales (Opening Inv + Purchases + Carriage In − Returns Out − Closing Inv) = Gross Profit.',
              'Partnership Current Account: Cr side = salary, interest on capital, profit share; Dr side = drawings, interest on drawings, loss share.',
              'Fixed Capital Accounts keep partner investment untouched; Current Accounts show annual fluctuating drawings & profits.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac4_1st', topicId: 'acc_4_1_st', category: 'Application', front: 'In Partnership Appropriation, is interest on drawings ADDED to or SUBTRACTED from profit?', back: 'Added to Profit for the Year before splitting residual profit, then debited to the partner’s Current Account.' },
        ],
        questions: [
          {
            id: 'q_ac4_1st', topicId: 'acc_4_1_st', unitId: 'acc_u4', difficulty: 'Extended',
            question: 'Opening inventory $5,000, Purchases $32,000, Carriage inwards $1,200, Closing inventory $6,200. Cost of sales?',
            options: ['$30,800', '$32,000', '$33,200', '$38,200'], correctIndex: 1,
            explanation: '5,000 + 32,000 + 1,200 − 6,200 = $32,000.', marks: 2,
          },
        ],
      },
      {
        id: 'acc_4_2_co',
        unitId: 'acc_u4',
        code: 'AC4.2',
        title: 'Limited Companies, Clubs & Manufacturing',
        subtitle: 'Ordinary shares, retained earnings, debentures, receipts & payments, prime cost & factory overhead',
        estimatedMinutes: 16,
        learningObjectives: [
          'Prepare Statement of Changes in Equity for limited companies (ordinary shares, general reserve, retained earnings).',
          'Calculate Prime Cost and Factory Cost of Production in Manufacturing Accounts and Accumulated Fund for clubs.',
        ],
        keyTerms: [
          { term: 'Prime Cost', definition: 'Direct Materials + Direct Labour + Direct Expenses (royalties) in a Manufacturing Account.' },
          { term: 'Accumulated Fund', definition: 'A non-profit club’s equivalent of capital: Total Assets − Total Liabilities.' },
        ],
        notes: [
          {
            heading: 'Dividends & Debentures',
            summary: 'Debenture interest is an expense in the Income Statement; Ordinary Dividends paid are shown in the Statement of Changes in Equity (proposed dividends go in notes only).',
            points: [
              'Manufacturing Account: Direct Materials Consumed + Direct Labour + Direct Expenses = PRIME COST. Add Factory Overheads + Opening WIP − Closing WIP = Cost of Production.',
              'Clubs & Societies: Subscriptions go to Income & Expenditure Account (accruals basis); Receipts & Payments Account is just a cash book summary.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_ac4_2co', topicId: 'acc_4_2_co', category: 'Definition', front: 'Distinguish Prime Cost from Factory Overheads.', back: 'Prime Cost covers direct materials, direct labour, and direct expenses; indirect factory costs (supervisors, factory rent, machinery dep.) are Factory Overheads.' },
        ],
        questions: [
          {
            id: 'q_ac4_2co', topicId: 'acc_4_2_co', unitId: 'acc_u4', difficulty: 'Extended',
            question: 'Which item appears as a Finance Cost in a limited company’s Income Statement?',
            options: ['Interim ordinary dividend paid', 'Debenture interest', 'Transfer to general reserve', 'Share issue proceeds'], correctIndex: 1,
            explanation: 'Debentures are loans so their interest is a finance expense.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u5',
    number: 5,
    title: 'Analysis, Ratios & Accounting Principles',
    description: 'Profitability, liquidity & efficiency ratios, mark-up vs margin & accounting concepts.',
    topics: [
      {
        id: 'acc_3_1',
        unitId: 'acc_u5',
        code: 'AC5.1',
        title: 'Ratio Analysis & Interpretation',
        subtitle: 'Gross/Net profit margin, ROCE, Current & Acid Test ratios, Inventory/Receivables/Payables turnover',
        estimatedMinutes: 16,
        learningObjectives: [
          'Compute Gross Margin, Profit Margin, ROCE, Current Ratio, Liquid (Acid Test) Ratio, and Working Capital Cycle.',
          'Compare ratios across years or competitors and recommend improvements.',
        ],
        keyTerms: [
          { term: 'Liquid (Acid Test) Ratio', definition: '(Current Assets − Inventory) ÷ Current Liabilities; ideal benchmark ~1:1.' },
          { term: 'Mark-Up vs Margin', definition: 'Mark-up = Gross Profit ÷ Cost of Sales; Margin = Gross Profit ÷ Revenue.' },
        ],
        notes: [
          {
            heading: 'Key Ratio Formulas',
            summary: 'Always state ratios to 2 decimal places with proper units (%, :1, days, or times).',
            comparison: {
              headers: ['Ratio Category', 'Formula', 'Target / Meaning'],
              rows: [
                ['Gross / Profit Margin', 'GP ÷ Rev × 100  ·  PFY ÷ Rev × 100', 'Higher = better pricing / cost control'],
                ['Current / Acid Test', 'CA ÷ CL  ·  (CA − Inv) ÷ CL', 'Ideal: 1.5–2:1 Current · ~1:1 Liquid'],
                ['Trade Rec / Pay Days', 'TR ÷ Credit Sales × 365', 'Collect TR fast; pay TP without losing discounts'],
              ],
            },
            formula: {
              label: 'Turnover & ROCE',
              expression: 'ROCE = Profit before interest ÷ Capital Employed × 100  |  Rate of Inventory Turnover = Cost of Sales ÷ Avg Inventory',
              example: '25% mark-up equals 20% gross margin (1/4 on cost = 1/5 on selling price).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_ac3_1', topicId: 'acc_3_1', category: 'Formula', front: 'Why does the Liquid (Acid Test) Ratio exclude closing inventory?', back: 'Inventory takes time to sell and may become obsolete, so it is the least liquid current asset.' },
        ],
        questions: [
          {
            id: 'q_ac3_1', topicId: 'acc_3_1', unitId: 'acc_u5', difficulty: 'Extended',
            question: 'Current Assets = $45,000 (including $15,000 inventory) and Current Liabilities = $20,000. Acid Test Ratio?',
            options: ['2.25 : 1', '1.50 : 1', '0.75 : 1', '1.25 : 1'], correctIndex: 1,
            explanation: '(45,000 − 15,000) / 20,000 = 30,000 / 20,000 = 1.50 : 1.', marks: 2,
          },
        ],
      },
      {
        id: 'acc_5_2',
        unitId: 'acc_u5',
        code: 'AC5.2',
        title: 'Accounting Principles & Limitations',
        subtitle: 'Business entity, consistency, prudence, going concern, historic cost & materiality',
        estimatedMinutes: 13,
        learningObjectives: [
          'Apply accounting concepts to practical scenarios (e.g. valuing low-cost stapler under Materiality).',
          'Explain non-financial limitations of accounting statements (staff morale, inflation, brand reputation).',
        ],
        keyTerms: [
          { term: 'Business Entity', definition: 'Owner’s personal transactions must be kept strictly separate from the business’s accounts (drawings).' },
          { term: 'Consistency', definition: 'Apply the same accounting method (e.g. depreciation policy) year after year so comparisons remain valid.' },
        ],
        notes: [
          {
            heading: 'Matching Principles in Exams',
            summary: 'Small stationery written off as an immediate expense rather than depreciated over 5 years illustrates Materiality.',
            comparison: {
              headers: ['Principle', 'Core Rule', 'Classic Exam Example'],
              rows: [
                ['Business Entity', 'Separate owner from business', 'Owner takes stock = Drawings'],
                ['Prudence / Accruals', 'Never overstate profit; match period', 'Doubtful debt provision / prepaid rent'],
                ['Historic Cost / Going Concern', 'Record at original cost; assume trading continues', 'Inflation ignored; NCAs depreciated'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_ac5_2', topicId: 'acc_5_2', category: 'Definition', front: 'Which principle explains why an owner taking goods for personal use is recorded as Drawings?', back: 'Business Entity principle.' },
        ],
        questions: [
          {
            id: 'q_ac5_2', topicId: 'acc_5_2', unitId: 'acc_u5', difficulty: 'Core',
            question: 'Ignoring minor office staplers as non-current assets and expensing them immediately applies which concept?',
            options: ['Duality', 'Materiality', 'Money measurement', 'Realisation'], correctIndex: 1,
            explanation: 'Trivial amounts that do not affect user decisions are expensed under Materiality.', marks: 1,
          },
        ],
      },
    ],
  },
];
