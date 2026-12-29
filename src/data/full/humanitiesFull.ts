import type { SyllabusUnit } from '../../types/study';

export const GEOGRAPHY_UNITS: SyllabusUnit[] = [
  {
    id: 'geo_u1',
    number: 1,
    title: 'Population Dynamics & Migration',
    description: 'Demographic Transition Model, population pyramids, over/underpopulation, migration & policies.',
    topics: [
      {
        id: 'geo_1_1',
        unitId: 'geo_u1',
        code: 'GE1.1',
        title: 'Population Growth, DTM & Population Pyramids',
        subtitle: 'Natural increase, DTM stages 1–5, dependency ratios & ageing vs youthful pyramids',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate natural increase (birth rate − death rate) and interpret Demographic Transition Model (DTM) stages.',
          'Analyse wide-base vs beehive/narrow-base population pyramids for LEDCs and MEDCs.',
          'Evaluate pro-natalist and anti-natalist population policies (e.g. Singapore, China).',
        ],
        keyTerms: [
          { term: 'Dependency Ratio', definition: '(Pop. 0–14 + Pop. 65+) ÷ Pop. 15–64 × 100 — measures dependents supported per 100 workers.' },
          { term: 'Demographic Transition Model', definition: 'Five-stage model showing how birth and death rates shift as a country industrialises.' },
        ],
        notes: [
          {
            heading: 'Reading Population Pyramids Accurately',
            summary: 'Check the base width (birth rate), slope gradient (mortality/life expectancy), and top height (aged dependents).',
            diagram: {
              src: '/assets/diagrams/geo_population_pyramids.svg',
              alt: 'Cartoon comparison of expanding LEDC, stationary stable, and contracting MEDC population pyramids',
              caption: 'Read every population pyramid from bottom to top: base (birth rate), slope (death rate), and apex (life expectancy).',
            },
            examinerTip: 'For 7-mark Geography case studies, always name a real place/country and include specific statistics or named government policies.',
          },
        ],
        flashcards: [
          { id: 'fc_geo1_1', topicId: 'geo_1_1', category: 'Definition', front: 'Why does rapid population growth happen in DTM Stage 2?', back: 'Death rate falls rapidly due to clean water and healthcare while birth rate remains traditionally high.' },
          { id: 'fc_geo1_2', topicId: 'geo_1_1', category: 'Application', front: 'Give two economic challenges of an ageing population (Stage 5).', back: 'Rising pension/healthcare spending alongside a shrinking tax-paying labour force.' },
        ],
        questions: [
          {
            id: 'q_geo1_1', topicId: 'geo_1_1', unitId: 'geo_u1', difficulty: 'Core',
            question: 'Which change marks the transition from Stage 1 to Stage 2 of the Demographic Transition Model?',
            options: [
              'Birth rate collapses abruptly while death rate remains unchanged',
              'Death rate falls rapidly with sanitation while birth rate stays high',
              'Both birth rate and death rate rise sharply due to urbanisation',
              'Birth rate falls below death rate causing steep natural decrease',
            ],
            correctIndex: 1,
            explanation: 'Stage 2 features plummeting mortality and high birth rates, creating steep natural increase.', marks: 2,
          },
          {
            id: 'q_geo1_1b', topicId: 'geo_1_1', unitId: 'geo_u1', difficulty: 'Extended',
            question: 'What does a bulge in the 20–34 male age bracket of a city’s population pyramid usually indicate?',
            options: [
              'High infant mortality rates and rapid rural out-migration of young adults',
              'Selective in-migration of working-age males for construction or industry',
              'An ageing population caused by falling birth rates and longer life expectancy',
              'A temporary post-war baby boom sharply widening the youngest age cohorts',
            ],
            correctIndex: 1,
            explanation: 'Economic migration disproportionately attracts young working-age adults.', marks: 2,
          },
        ],
      },
      {
        id: 'geo_1_2',
        unitId: 'geo_u1',
        code: 'GE1.2',
        title: 'Migration & Population Distribution',
        subtitle: 'Push/pull factors, voluntary vs forced migration, remittances, brain drain & density factors',
        estimatedMinutes: 14,
        learningObjectives: [
          'Contrast push factors (drought, conflict, unemployment) with pull factors (jobs, healthcare, safety).',
          'Evaluate positive and negative impacts of migration on origin and destination countries.',
        ],
        keyTerms: [
          { term: 'Brain Drain', definition: 'Emigration of highly educated doctors, engineers, and professionals from developing regions.' },
          { term: 'Remittances', definition: 'Money sent back home by international migrants supporting origin-country families and GDP.' },
        ],
        notes: [
          {
            heading: 'Origin vs Destination Trade-offs',
            summary: 'Migrants fill labour shortages and widen tax bases in host nations, while origin nations gain remittances but risk losing skilled youth.',
            comparison: {
              headers: ['Impact Type', 'Origin Country', 'Host / Destination'],
              rows: [
                ['Economic (+)', 'Remittances boost local GDP', 'Fills labour shortages & widens tax base'],
                ['Social / Labour (−)', 'Brain drain of doctors & engineers', 'Pressure on housing, schools & healthcare'],
                ['Demographic', 'Fewer young dependents left behind', 'Slower ageing; cultural diversity grows'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_geo1_2b', topicId: 'geo_1_2', category: 'Definition', front: 'Distinguish a refugee from an economic migrant.', back: 'Refugees flee persecution or war involuntarily; economic migrants move voluntarily for wages and living standards.' },
        ],
        questions: [
          {
            id: 'q_geo1_2', topicId: 'geo_1_2', unitId: 'geo_u1', difficulty: 'Core',
            question: 'Which is a PULL factor encouraging rural-urban migration?',
            options: [
              'Repeated crop failure caused by prolonged regional drought',
              'Better-paid service jobs and wider access to city schools',
              'Declining farm yields caused by severe topsoil erosion',
              'Limited village access to piped clean drinking water',
            ],
            correctIndex: 1,
            explanation: 'Pull factors attract migrants to destination opportunities.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u2',
    number: 2,
    title: 'Settlements & Urbanisation',
    description: 'Settlement hierarchy, urban land-use models, CBD/urban sprawl & squatter settlement upgrading.',
    topics: [
      {
        id: 'geo_2_1_set',
        unitId: 'geo_u2',
        code: 'GE2.1',
        title: 'Settlement Hierarchy, Site/Situation & Urban Zones',
        subtitle: 'Sphere of influence, threshold population, Burgess vs Hoyt models & CBD decline/revival',
        estimatedMinutes: 14,
        learningObjectives: [
          'Relate settlement size to threshold population, range of a good, and sphere of influence.',
          'Identify CBD, inner city, residential suburbs, and rural-urban fringe land uses.',
        ],
        keyTerms: [
          { term: 'Threshold Population', definition: 'Minimum number of customers required for a shop or service to remain profitable.' },
          { term: 'Sphere of Influence', definition: 'Surrounding geographic area served by a settlement or shopping centre.' },
        ],
        notes: [
          {
            heading: 'High-Order vs Low-Order Services & Urban Zones',
            summary: 'Corner bakeries have a small threshold and short range (visited daily); specialised hospitals or airports have huge thresholds and wide spheres of influence.',
            comparison: {
              headers: ['Service Level', 'Examples', 'Threshold & Range'],
              rows: [
                ['Low-Order (convenience)', 'Bakery, primary school, corner shop', 'Small threshold · short range · daily visits'],
                ['Middle-Order', 'Supermarket, bank, secondary school', 'Medium threshold · weekly/monthly visits'],
                ['High-Order (comparison)', 'Airport, university, luxury mall', 'Huge threshold · wide sphere of influence'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_geo2_1s', topicId: 'geo_2_1_set', category: 'Definition', front: 'Why are skyscrapers clustered in the CBD?', back: 'Accessible transport hubs drive intense competition and sky-high land values, forcing vertical building.' },
        ],
        questions: [
          {
            id: 'q_geo2_1s', topicId: 'geo_2_1_set', unitId: 'geo_u2', difficulty: 'Core',
            question: 'Why do out-of-town retail parks often locate on the rural-urban fringe?',
            options: [
              'Closer access to historic high-street footfall and rail hubs',
              'Cheaper spacious land for parking and access to ring roads',
              'High-density multi-storey buildings with lower heating costs',
              'Stricter inner-city planning limits that preserve retail parks',
            ],
            correctIndex: 1,
            explanation: 'Large flat land parcels near ring roads attract supermarkets and distribution warehouses.', marks: 1,
          },
        ],
      },
      {
        id: 'geo_2_2',
        unitId: 'geo_u2',
        code: 'GE2.2',
        title: 'Rapid Urbanisation, Congestion & Informal Housing',
        subtitle: 'Rural-urban shift, favelas/squatter settlements, self-help schemes & sustainable transport',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain challenges of rapid urban growth (sanitation, informal settlements, traffic, air pollution).',
          'Evaluate site-and-service / self-help housing upgrading vs slum clearance.',
        ],
        keyTerms: [
          { term: 'Self-Help Housing', definition: 'Municipal provision of bricks, piped water, electricity, and legal deeds so residents safely upgrade informal homes.' },
        ],
        notes: [
          {
            heading: 'Evaluating Urban Solutions & Squatter Upgrading',
            summary: 'Congestion charges, bus rapid transit (BRT), and park-and-ride schemes reduce private car emissions far more equitably than simply widening roads.',
            points: [
              'Rapid urbanisation causes: rural-urban push/pull migration + high natural increase from young adult populations.',
              'Slum clearance vs Self-help upgrading: bulldozing destroys communities and shifts poverty elsewhere; site-and-service schemes supply piped water, bricks, sanitation, and legal land deeds.',
              'Traffic relief: combine dedicated bus lanes, cycleways, congestion pricing, and pedestrianised CBDs to beat induced demand.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_geo2_2s', topicId: 'geo_2_2', category: 'Evaluation', front: 'Why do self-help upgrading schemes succeed better than bulldozing squatter settlements?', back: 'Bulldozing destroys community networks and displaces residents elsewhere; upgrading provides utilities and tenure security.' },
        ],
        questions: [
          {
            id: 'q_geo1_3', topicId: 'geo_2_2', unitId: 'geo_u2', difficulty: 'Extended',
            question: 'What is "self-help housing" improvement in informal settlements?',
            options: [
              'Clearing informal settlements and relocating families to peripheral flats',
              'Providing materials, clean water pipes, and legal land titles to residents',
              'Introducing higher property taxes to encourage private landlord redevelopment',
              'Restricting utility connections until residents fund full paved road access',
            ],
            correctIndex: 1,
            explanation: 'Site-and-service/self-help schemes pair state infrastructure with resident labour.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u3',
    number: 3,
    title: 'Tectonics, Rivers & Coasts',
    description: 'Plate margins, volcanoes/earthquakes, river landforms, flood defence & coastal management.',
    topics: [
      {
        id: 'geo_3_1_tec',
        unitId: 'geo_u3',
        code: 'GE3.1',
        title: 'Plate Tectonics, Earthquakes & Volcanoes',
        subtitle: 'Constructive/destructive/conservative margins, magnitude vs intensity & hazard mitigation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain plate movements via convection currents and ridge push / slab pull.',
          'Contrast composite stratovolcanoes (destructive) with gentle shield volcanoes (constructive/hotspots).',
          'Explain why people live near volcanoes (fertile soil, geothermal power, minerals, tourism).',
        ],
        keyTerms: [
          { term: 'Subduction', definition: 'Denser oceanic plate sinking into the mantle beneath a lighter continental plate at a destructive boundary.' },
        ],
        notes: [
          {
            heading: 'Why Hazard Impacts Vary Between MEDCs and LEDCs',
            summary: 'Strict seismic building codes, base isolation, early warning alerts, and insured emergency services dramatically cut deaths in wealthier regions.',
            comparison: {
              headers: ['Plate Boundary', 'Movement & Features', 'Hazard Type'],
              rows: [
                ['Constructive (Divergent)', 'Plates move apart; shield volcanoes', 'Gentle basalt lava + minor quakes'],
                ['Destructive (Convergent)', 'Oceanic subducts; fold mts & trenches', 'Explosive composite volcanoes + huge quakes'],
                ['Conservative (Transform)', 'Plates slide past; NO magma rises', 'Shallow violent earthquakes (no volcanoes)'],
              ],
            },
            examinerTip: 'When explaining why people live near volcanoes, always pair 2 benefits (fertile mineral soil, geothermal power, tourism jobs) with monitoring/evacuation readiness.',
          },
        ],
        flashcards: [
          { id: 'fc_geo3_1t', topicId: 'geo_3_1_tec', category: 'Definition', front: 'Why are volcanoes rare at conservative (transform) plate margins?', back: 'Plates slide past one another without subduction or mantle magma rising, causing shallow earthquakes instead.' },
        ],
        questions: [
          {
            id: 'q_geo2_3', topicId: 'geo_3_1_tec', unitId: 'geo_u3', difficulty: 'Core',
            question: 'Which plate margin creates fold mountains, ocean trenches, and explosive composite volcanoes?',
            options: ['Constructive', 'Conservative', 'Destructive (convergent)', 'Passive margin'], correctIndex: 2,
            explanation: 'Subduction at destructive boundaries melts oceanic crust and compresses continental sediments.', marks: 2,
          },
        ],
      },
      {
        id: 'geo_2_1',
        unitId: 'geo_u3',
        code: 'GE3.2',
        title: 'River Processes, Landforms & Flood Management',
        subtitle: 'Hydraulic action/abrasion/attrition, meanders, ox-bow lakes, deltas & hard/soft engineering',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish the 4 erosion processes and 4 transportation processes (traction, saltation, suspension, solution).',
          'Explain waterfalls, meanders, ox-bow lakes, levées, and deltas.',
          'Compare hard engineering (dams, embankments) with soft engineering (afforestation, flood plain zoning).',
        ],
        keyTerms: [
          { term: 'Thalweg', definition: 'Line of fastest flowing water winding toward the outside bank of river meanders.' },
        ],
        notes: [
          {
            heading: 'River Long Profile, Erosion, Transport & Flood Management',
            summary: 'As a river travels from source to mouth, discharge, width, depth, and velocity increase while gradient and bedload particle size decrease.',
            comparison: {
              headers: ['Erosion Process', 'How It Works', 'Transport Twin'],
              rows: [
                ['Hydraulic Action', 'Force of water & trapped air cracks river banks', 'Traction: heavy boulders roll along bed'],
                ['Abrasion', 'Stones grind bed & banks like sandpaper', 'Saltation: pebbles bounce/hop downstream'],
                ['Attrition', 'Rocks collide & smash into smoother pebbles', 'Suspension: fine silt floats in water'],
                ['Solution (Corrosion)', 'Weakly acidic water dissolves limestone/chalk', 'Solution: dissolved minerals carried invisibly'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/geo_river_profile.svg',
              alt: 'Illustrated river long profile from waterfall upper course to meanders middle course and floodplain lower course',
              caption: 'River long profile from steep upper course down to flat lower course floodplain and sea mouth.',
            },
            examinerTip:
              'Common Geography trap: Attrition does NOT erode the river bed/banks—it only shrinks and rounds the stones! Always pair hard engineering (dams, levées) with soft engineering (afforestation, zoning) in evaluation essays.',
          },
        ],
        flashcards: [
          { id: 'fc_geo2_2', topicId: 'geo_2_1', category: 'Application', front: 'How does an ox-bow lake form?', back: 'Erosion on outer bends narrows the meander neck; floodwater breaks straight through and deposition seals the cutoff loop.' },
        ],
        questions: [
          {
            id: 'q_geo2_1', topicId: 'geo_2_1', unitId: 'geo_u3', difficulty: 'Core',
            question: 'Which erosion process makes river pebbles smoother and smaller downstream?',
            options: ['Hydraulic action', 'Attrition', 'Traction', 'Saltation'], correctIndex: 1,
            explanation: 'Attrition is rock-on-rock collision knocking off sharp edges.', marks: 1,
          },
          {
            id: 'q_geo2_2', topicId: 'geo_2_1', unitId: 'geo_u3', difficulty: 'Extended',
            question: 'On a river meander, where do maximum velocity and erosion occur?',
            options: ['Inside bend (slip-off slope)', 'Outside bend (river cliff)', 'Flat flood plain margin', 'Only at the source'], correctIndex: 1,
            explanation: 'The fast thalweg swings onto the outer bank, undercutting a steep river cliff.', marks: 2,
          },
        ],
      },
      {
        id: 'geo_3_3',
        unitId: 'geo_u3',
        code: 'GE3.3',
        title: 'Coastal Landforms & Coastal Protection',
        subtitle: 'Headlands/bays, wave-cut notches, longshore drift, spits & sea walls vs beach nourishment',
        estimatedMinutes: 15,
        learningObjectives: [
          'Trace headland cave → arch → stack → stump collapse and longshore drift spit deposition.',
          'Compare hard coastal engineering (sea walls, groynes, rip-rap) with soft engineering (beach nourishment, managed retreat).',
        ],
        keyTerms: [
          { term: 'Longshore Drift', definition: 'Zig-zag movement of sand along a coast caused by prevailing-wind angled swash and gravity-driven perpendicular backwash.' },
        ],
        notes: [
          {
            heading: 'Groynes & Down-Drift Erosion',
            summary: 'Wooden or rock groynes trap sand locally to build up a tourist beach, but starve beaches further down-drift, worsening cliff erosion there.',
            comparison: {
              headers: ['Strategy', 'Examples', 'Key Pros vs Cons'],
              rows: [
                ['Hard Engineering', 'Sea walls, groynes, rip-rap, gabions', 'Effective short-term; expensive & unsightly'],
                ['Soft Engineering', 'Beach nourishment, dune planting, managed retreat', 'Natural & sustainable; needs regular upkeep'],
                ['Headland Erosion Sequence', 'Crack → Cave → Arch → Stack → Stump', 'Hydraulic action & abrasion widen joints'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/geo_longshore_drift.svg',
              alt: 'Cartoon top-view diagram of coastal longshore drift, angled swash, straight backwash, and sand trapped by a wooden groyne',
              caption: 'Angled swash and straight-down backwash zig-zag sand along the coast; groynes trap sand up-drift but starve beaches down-drift.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_geo3_3c', topicId: 'geo_3_3', category: 'Application', front: 'Compare constructive and destructive coastal waves.', back: 'Constructive waves have low height, low frequency, and strong swash (build beaches); destructive waves are steep with strong backwash (erode beaches).' },
        ],
        questions: [
          {
            id: 'q_geo3_3c', topicId: 'geo_3_3', unitId: 'geo_u3', difficulty: 'Extended',
            question: 'What unintended negative effect can building timber groynes along a holiday beach cause?',
            options: [
              'It traps offshore wave energy, increasing deposition on down-drift beaches',
              'It starves down-drift beaches of sediment, accelerating cliff erosion',
              'It reverses longshore drift direction along the entire protected headland',
              'It deepens the offshore seabed, reducing hydraulic action on the cliffs',
            ],
            correctIndex: 1,
            explanation: 'Blocking longshore drift traps sand up-drift at the expense of beaches downstream.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u4',
    number: 4,
    title: 'Weather, Climate & Ecosystems',
    description: 'Stevenson screen instruments, tropical rainforests, hot deserts & climate hazards.',
    topics: [
      {
        id: 'geo_4_1',
        unitId: 'geo_u4',
        code: 'GE4.1',
        title: 'Weather Measurements & Tropical Storms',
        subtitle: 'Stevenson screen, barometer/anemometer/hygrometer, convectional/relief rain & cyclones',
        estimatedMinutes: 14,
        learningObjectives: [
          'Explain sitting/design of Stevenson screens, rain gauges, anemometers, and Six’s thermometers.',
          'Distinguish relief (orographic), convectional, and frontal rainfall mechanisms.',
        ],
        keyTerms: [
          { term: 'Stevenson Screen', definition: 'White louvred wooden box raised 1.2 m above grass to shade thermometers while allowing free airflow.' },
        ],
        notes: [
          {
            heading: 'Cloud Types, Rainfall & Weather Instruments',
            summary: 'Cumulonimbus clouds tower vertically bringing heavy convectional thunderstorms; cirrus are high wispy ice-crystal clouds.',
            comparison: {
              headers: ['Rainfall Type', 'How Air Is Forced Up', 'Typical Location'],
              rows: [
                ['Convectional', 'Strong sun heats ground → warm air rises', 'Equatorial afternoon thunderstorms'],
                ['Relief (Orographic)', 'Moist wind hits mountain → cools & rains', 'Windward mountain slopes (rain shadow behind)'],
                ['Frontal', 'Warm air forced over denser cold air mass', 'Mid-latitude temperate depressions'],
              ],
            },
            examinerTip: 'Match instruments cleanly: Barometer (pressure, mb/hPa), Anemometer (wind speed, km/h), Hygrometer (humidity, %), Rain gauge (mm).',
          },
        ],
        flashcards: [
          { id: 'fc_geo2_1', topicId: 'geo_4_1', category: 'Definition', front: 'Why are Stevenson screens painted white and raised 1.2 m over grass?', back: 'White reflects solar heat; grass avoids concrete/tarmac radiated heat; louvres let air circulate.' },
        ],
        questions: [
          {
            id: 'q_geo4_1', topicId: 'geo_4_1', unitId: 'geo_u4', difficulty: 'Core',
            question: 'Which weather instrument measures atmospheric air pressure in millibars / hectopascals?',
            options: ['Anemometer', 'Barometer', 'Hygrometer', 'Wind vane'], correctIndex: 1,
            explanation: 'Barometers track air pressure changes used to forecast lows (storms) and highs (calm).', marks: 1,
          },
        ],
      },
      {
        id: 'geo_4_2',
        unitId: 'geo_u4',
        code: 'GE4.2',
        title: 'Equatorial Rainforests & Hot Deserts',
        subtitle: 'Plant/animal adaptations, nutrient cycling, deforestation impacts & desertification',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain buttress roots, drip tips, lianas, and emergent layers in equatorial rainforests.',
          'Explain hot desert aridity (subtropical high pressure at 30° N/S, rain shadow) and xerophyte adaptations.',
        ],
        keyTerms: [
          { term: 'Nutrient Cycle (Gersmehl)', definition: 'In rainforests most nutrients are locked in rapid biomass rather than leached red latosol soil.' },
        ],
        notes: [
          {
            heading: 'Rainforest Deforestation Consequence',
            summary: 'Clearing canopy trees breaks the rapid nutrient cycle: heavy equatorial convectional rain rapidly leaches bare soil into infertile crust.',
            points: [
              'Rainforest plant adaptations: buttress roots (anchor tall trunks), drip tips (shed heavy rain quickly), lianas (climb for light), waxy leaves.',
              'Desert adaptations (xerophytes): deep tap roots or shallow wide roots, spines (reduce surface area & deter animals), thick fleshy water-storing stems.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_geo4_2', topicId: 'geo_4_2', category: 'Application', front: 'How do waxy cuticles and spines help desert cacti survive?', back: 'Small spines reduce surface area to cut transpiration water loss and deter thirsty herbivores; waxy skin seals moisture in.' },
        ],
        questions: [
          {
            id: 'q_geo4_2', topicId: 'geo_4_2', unitId: 'geo_u4', difficulty: 'Extended',
            question: 'Why do cleared tropical rainforest soils quickly lose fertility within 2–3 years of farming?',
            options: [
              'Cooler equatorial temperatures slow down chemical weathering of bedrock',
              'Most nutrients are stored in biomass and heavy rain leaches exposed soil',
              'Thick humus layers prevent rainwater from reaching deep mineral horizons',
              'Low annual rainfall limits decomposition rates across the forest floor',
            ],
            correctIndex: 1,
            explanation: 'Nutrient storage sits mainly in living vegetation; exposure accelerates leaching.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u5',
    number: 5,
    title: 'Economic Development, Resources & Map Skills',
    description: 'Development indicators, industry, tourism, food/water/energy security & Paper 2 OS map skills.',
    topics: [
      {
        id: 'geo_3_1',
        unitId: 'geo_u5',
        code: 'GE5.1',
        title: 'Development Indicators, Aid, TNCs & Ecotourism',
        subtitle: 'HDI vs GNI, employment sector shift (Clark-Fisher), transnational corporations & ecotourism',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare GNI per capita with Human Development Index (HDI).',
          'Evaluate pros/cons of Transnational Corporations (TNCs) and sustainable ecotourism.',
        ],
        keyTerms: [
          { term: 'HDI', definition: 'Composite index combining life expectancy, mean/expected schooling years, and GNI per capita (PPP).' },
          { term: 'Ecotourism', definition: 'Low-impact nature travel conserving ecosystems and channelling wages directly to local communities.' },
        ],
        notes: [
          {
            heading: 'Globalisation, TNCs & Employment Structure',
            summary: 'As countries develop, employment shifts from primary agriculture -> secondary manufacturing -> tertiary services & quaternary R&D (Clark-Fisher model).',
            comparison: {
              headers: ['Development Factor', 'Benefit / Strength', 'Limitation / Risk'],
              rows: [
                ['TNC Investment', 'Creates jobs, infrastructure & tax revenue', 'Profits leak abroad; low wages/poor safety'],
                ['HDI vs GDP per capita', 'Includes health, schooling & income', 'Still hides regional & gender inequality'],
                ['Ecotourism', 'Funds conservation & local village wages', 'Small scale; fragile sites limit visitor numbers'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_geo3_2', topicId: 'geo_3_1', category: 'Definition', front: 'What three dimensions make up the Human Development Index (HDI)?', back: 'Health (life expectancy), Education (years of schooling), and Income (GNI per capita PPP).' },
        ],
        questions: [
          {
            id: 'q_geo3_2', topicId: 'geo_3_1', unitId: 'geo_u5', difficulty: 'Core',
            question: 'Why is HDI a fuller measure of human wellbeing than GDP per capita alone?',
            options: [
              'HDI combines life expectancy, schooling, and GNI per capita',
              'GDP per capita measures wealth distribution and literacy rates',
              'HDI excludes income so countries are ranked on welfare alone',
              'GDP per capita tracks informal subsistence trade accurately',
            ], correctIndex: 0,
            explanation: 'Income can concentrate in a small elite; HDI captures literacy and life expectancy.', marks: 2,
          },
        ],
      },
      {
        id: 'geo_5_2',
        unitId: 'geo_u5',
        code: 'GE5.2',
        title: 'Water, Energy & Food Security',
        subtitle: 'Desalination vs dams, fossil vs renewable mix, Green Revolution & sustainable farming',
        estimatedMinutes: 14,
        learningObjectives: [
          'Evaluate water-supply options (reservoirs, boreholes, desalination, conservation).',
          'Compare environmental and reliability trade-offs of coal, nuclear, solar, wind, hydro, and geothermal.',
        ],
        keyTerms: [
          { term: 'Water Stress', definition: 'When annual freshwater supplies drop below 1,700 m³ per person or demand outstrips safe recharge.' },
        ],
        notes: [
          {
            heading: 'Energy, Water & Food Security Balance',
            summary: 'Diversifying a national grid across renewables plus storage lowers imported fuel vulnerability and greenhouse emissions.',
            points: [
              'Water supply options: reservoirs (large storage, flood valleys), boreholes (tap aquifers, risk over-abstraction), desalination (drought-proof, costly & salty brine waste).',
              'Sustainable food production: drip irrigation, drought-resistant seeds, crop rotation, and reducing post-harvest waste.',
              'Remember: "water stress" begins when annual freshwater drops below 1,700 m³ per person.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_geo5_2', topicId: 'geo_5_2', category: 'Evaluation', front: 'Give one advantage and one drawback of Desalination.', back: 'Advantage: reliable coastal drought-proof water; Drawback: very energy-intensive, costly, and leaves salty brine waste.' },
        ],
        questions: [
          {
            id: 'q_geo5_2', topicId: 'geo_5_2', unitId: 'geo_u5', difficulty: 'Extended',
            question: 'What is a major environmental drawback of large hydroelectric dams?',
            options: [
              'Produces continuous sulfur dioxide emissions from turbine combustion',
              'Floods valleys, displaces communities, and traps fertile silt upstream',
              'Requires large underground deposits of imported fuel to keep running',
              'Creates severe thermal pollution when cooling towers discharge steam',
            ], correctIndex: 1,
            explanation: 'Reservoirs flood habitats/farmland and alter downstream sediment flow.', marks: 2,
          },
        ],
      },
      {
        id: 'geo_5_3',
        unitId: 'geo_u5',
        code: 'GE5.3',
        title: 'OS Map Skills, Grid References & Fieldwork',
        subtitle: '4/6-figure grid references, bearings, cross-sections, river velocity & beach profiles (Papers 2 & 4)',
        estimatedMinutes: 15,
        learningObjectives: [
          'Locate features using 4-figure and 6-figure grid references, bearings, and map scale conversions.',
          'Describe fieldwork safety, sampling (random vs systematic), flow-meter river velocity & bipolar surveys.',
        ],
        keyTerms: [
          { term: '6-Figure Grid Reference', definition: '3 digits Easting ("along the corridor") + 3 digits Northing ("up the stairs") subdividing each grid square into tenths.' },
        ],
        notes: [
          {
            heading: 'Paper 2 Scale & Contour Check',
            summary: 'On a 1:50,000 map, 2 cm = 1 km. Closely packed contour lines mean a steep slope; V-shaped contours pointing uphill indicate a valley/river.',
            points: [
              '6-figure grid references: read Easting FIRST ("along the corridor"), then Northing ("up the stairs"), estimating tenths accurately.',
              'Fieldwork sampling: random (eliminates bias), systematic (regular intervals along a transect), stratified (proportional across zones).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_geo3_1', topicId: 'geo_5_3', category: 'Application', front: 'Which way do V-shaped contour lines point when crossing a river valley?', back: 'V-shapes always point UPHILL (toward the river’s source).' },
        ],
        questions: [
          {
            id: 'q_geo3_1', topicId: 'geo_5_3', unitId: 'geo_u5', difficulty: 'Core',
            question: 'In a 6-figure grid reference 458 712, what does "458" represent?',
            options: ['Northing', 'Easting (read first)', 'Spot height in metres', 'Map scale'], correctIndex: 1,
            explanation: 'Eastings always come first ("along the corridor").', marks: 1,
          },
          {
            id: 'q_geo3_3', topicId: 'geo_5_3', unitId: 'geo_u5', difficulty: 'Extended',
            question: 'On a 1:50,000 OS map, a straight road measures 4 cm. What is its real ground distance?',
            options: ['0.5 km', '2.0 km', '4.0 km', '20 km'], correctIndex: 1,
            explanation: '1 cm = 500 m = 0.5 km, so 4 cm = 2.0 km.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const HISTORY_UNITS: SyllabusUnit[] = [
  {
    id: 'his_u1',
    number: 1,
    title: 'Treaty of Versailles & League of Nations (1919–1939)',
    description: 'Paris Peace Conference, Big Three, BRAT terms, 1920s recovery & Manchuria/Abyssinia failures.',
    topics: [
      {
        id: 'his_1_1',
        unitId: 'his_u1',
        code: 'HI1.1',
        title: 'Paris Peace Conference & Treaty of Versailles',
        subtitle: 'Clemenceau vs Wilson vs Lloyd George, BRAT clauses & German reactions',
        estimatedMinutes: 16,
        learningObjectives: [
          'Compare aims of Clemenceau (security/revenge), Wilson (14 Points/League), and Lloyd George (compromise/trade).',
          'Recall Blame (Art. 231), Reparations (£6.6B), Armed Forces, and Territorial clauses (BRAT).',
          'Assess whether Versailles was fair or flawed at the time.',
        ],
        keyTerms: [
          { term: 'Article 231 (War Guilt)', definition: 'Clause forcing Germany to accept sole legal blame for WWI, justifying massive reparations.' },
          { term: 'Diktat', definition: 'German term ("dictated peace") expressing outrage that Germany was barred from negotiating Versailles.' },
        ],
        notes: [
          {
            heading: 'BRAT Summary & Other 1919–20 Treaties',
            summary: 'Remember Trianon (Hungary), St Germain (Austria), Neuilly (Bulgaria), and Sèvres/Lausanne (Turkey) reshaped Central/Eastern Europe too.',
            examinerTip: 'On 10-mark "How far do you agree?" essays, examine BOTH supporting and opposing arguments before writing a clear reasoned conclusion.',
          },
        ],
        flashcards: [
          { id: 'fc_his1_1', topicId: 'his_1_1', category: 'Definition', front: 'Why did Clemenceau push for harsher terms than President Wilson?', back: 'France suffered catastrophic trench destruction and invasion twice in 50 years, whereas the US mainland was untouched.' },
        ],
        questions: [
          {
            id: 'q_his1_1', topicId: 'his_1_1', unitId: 'his_u1', difficulty: 'Core',
            question: 'Which military limit did the Treaty of Versailles impose on Germany?',
            options: [
              '100,000 troops, no conscription, no air force or submarines',
              '250,000 troops, limited conscription, and six dreadnoughts',
              '300,000 troops, coastal submarines, and a defensive air corps',
              '150,000 troops, no navy, and tanks permitted in the Rhineland',
            ], correctIndex: 0,
            explanation: 'Versailles capped the Reichswehr at 100,000 volunteers and demilitarised the Rhineland.', marks: 2,
          },
        ],
      },
      {
        id: 'his_1_2',
        unitId: 'his_u1',
        code: 'HI1.2',
        title: 'The League of Nations in the 1920s & 1930s',
        subtitle: 'Structure, collective security, Aaland Islands/Corfu, Wall Street Crash, Manchuria & Abyssinia',
        estimatedMinutes: 16,
        learningObjectives: [
          'Contrast minor 1920s disputes (Upper Silesia, Aaland Islands, Bulgaria-Greece) with 1930s great-power crises.',
          'Explain how the 1929 Great Depression fuelled militarism and weakened League sanctions.',
          'Trace Manchuria (1931–33) and Abyssinia (1935–36) failures including the Hoare-Laval Pact.',
        ],
        keyTerms: [
          { term: 'Collective Security', definition: 'League members acting together diplomatically, economically, or militarily against aggression.' },
        ],
        notes: [
          {
            heading: 'Why Sanctions Collapsed Over Abyssinia',
            summary: 'Britain and France delayed closing the Suez Canal and left oil/coal off the sanction list—then secretly drafted the Hoare-Laval Pact giving Italy two-thirds of Abyssinia.',
            points: [
              'Structural weaknesses of the League: no USA (weak sanctions), no standing army, unanimous voting slowed crisis action.',
              'Manchuria (1931–33): slow Lytton Commission took a year; Japan simply ignored the verdict and walked out of the League.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his1_2', topicId: 'his_1_2', category: 'Evaluation', front: 'Why was the absence of the USA fatal to the League of Nations?', back: 'Without the world’s largest economy and military, trade sanctions lacked teeth because countries could still trade with the US.' },
        ],
        questions: [
          {
            id: 'q_his1_2', topicId: 'his_1_2', unitId: 'his_u1', difficulty: 'Extended',
            question: 'Why did US Senate rejection of the League fatally weaken trade sanctions?',
            options: [
              'Without the US economy, aggressors kept trading freely outside the League',
              'Britain and France lost their permanent seats on the League Council',
              'The League’s Permanent Court of Justice could no longer issue rulings',
              'Smaller nations were barred from voting inside the League Assembly',
            ], correctIndex: 0,
            explanation: 'Universal economic pressure failed when non-member great powers kept supplying aggressors.', marks: 2,
          },
          {
            id: 'q_his1_3', topicId: 'his_1_2', unitId: 'his_u1', difficulty: 'Core',
            question: 'Which League inquiry investigated Japan’s 1931 invasion of Manchuria?',
            options: ['Dawes Plan', 'Lytton Commission', 'Hoare-Laval Pact', 'Locarno Pact'], correctIndex: 1,
            explanation: 'The slow Lytton Report condemned Japan, prompting Japan simply to walk out of the League.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u2',
    number: 2,
    title: 'Road to World War II & Appeasement (1933–1939)',
    description: 'Hitler’s foreign policy, Rearmament, Rhineland, Anschluss, Munich 1938 & Nazi-Soviet Pact.',
    topics: [
      {
        id: 'his_2_1_ww2',
        unitId: 'his_u2',
        code: 'HI2.1',
        title: 'Hitler’s Expansion & Appeasement (1933–1939)',
        subtitle: 'Saar/Rhineland, Spanish Civil War, Anschluss, Sudetenland, Munich Agreement & Poland',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace Hitler’s foreign aims: abolish Versailles, reunite Volksdeutsche, gain Lebensraum, crush communism.',
          'Evaluate Chamberlain’s Appeasement policy (Munich 1938) — justified buying time or fatal weakness?',
          'Explain why Stalin signed the August 1939 Nazi-Soviet Non-Aggression Pact.',
        ],
        keyTerms: [
          { term: 'Appeasement', definition: 'British/French policy of granting concessions to Hitler in the late 1930s to avoid another catastrophic European war.' },
          { term: 'Nazi-Soviet Pact (1939)', definition: 'Shock non-aggression treaty between Hitler and Stalin containing secret clauses to partition Poland.' },
        ],
        notes: [
          {
            heading: 'Did Appeasement Make War Inevitable?',
            summary: 'Arguments FOR Chamberlain: Britain needed time to rearm the RAF and radar; Versailles seemed harsh. Arguments AGAINST: betrayed Czechoslovakia, convinced Hitler Britain wouldn’t fight, and drove Stalin into Hitler’s arms.',
            points: [
              'Key escalation steps: 1935 Saar & Rearmament → 1936 Rhineland → March 1938 Anschluss → Sept 1938 Munich/Sudetenland → March 1939 Prague → Aug 1939 Nazi-Soviet Pact.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his2_1w', topicId: 'his_2_1_ww2', category: 'Evaluation', front: 'Why did Stalin sign the Nazi-Soviet Pact in August 1939?', back: 'Distrusted Britain/France after being excluded from Munich; needed time to build up the Red Army and wanted a buffer in Eastern Poland.' },
        ],
        questions: [
          {
            id: 'q_his2_1w', topicId: 'his_2_1_ww2', unitId: 'his_u2', difficulty: 'Extended',
            question: 'Which event in March 1939 proved Hitler’s aims went beyond uniting German speakers, ending British Appeasement?',
            options: [
              'The 1935 Saar plebiscite vote to rejoin Germany',
              'The 1939 occupation of non-German Czechoslovakia',
              'The 1936 remilitarisation of the Rhineland',
              'The 1938 Anschluss union with Austria',
            ], correctIndex: 1,
            explanation: 'Occupying Prague/Bohemia-Moravia broke the Munich pledge and pushed Britain to guarantee Poland.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u3',
    number: 3,
    title: 'Origins & Global Crises of the Cold War',
    description: 'Yalta/Potsdam, Containment, Berlin Blockade/Wall, Korea, Cuba & Vietnam War.',
    topics: [
      {
        id: 'his_2_1',
        unitId: 'his_u3',
        code: 'HI3.1',
        title: 'Yalta, Potsdam, Containment & Berlin Blockade',
        subtitle: 'Truman Doctrine, Marshall Plan, Cominform/Comecon & 1948–49 Airlift',
        estimatedMinutes: 16,
        learningObjectives: [
          'Explain why wartime unity at Yalta frayed by Potsdam (Truman, atomic bomb, Polish borders).',
          'Link the Truman Doctrine ($400m aid) and Marshall Plan ($13B reconstruction) to US containment.',
          'Trace Stalin’s 1948 Berlin Blockade and the Western Berlin Airlift.',
        ],
        keyTerms: [
          { term: 'Truman Doctrine (1947)', definition: 'US policy pledging economic and military support to countries threatened by communist takeover (Containment).' },
        ],
        notes: [
          {
            heading: 'Why West Berlin Was a Cold War Flashpoint',
            summary: 'Stalin cut rail, canal, and road links in June 1948 to starve the Western sectors into surrender—Allied planes flew 277,000 sorties to defeat the blockade peacefully.',
            points: [
              'Yalta (Feb 1945) vs Potsdam (July 1945): Roosevelt replaced by hardline Truman; US tested atomic bomb; USSR refused free elections in Eastern Europe.',
              'Containment pair: Truman Doctrine ($400m aid to resist communism in Greece/Turkey) + Marshall Plan ($13B reconstruction loans to stop poverty fuelling communism).',
              'Consequences of 1948–49 Airlift: Germany formally split (West FDR vs East GDR), NATO formed (1949), Warsaw Pact followed (1955).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his2_1', topicId: 'his_2_1', category: 'Application', front: 'How did the Western Allies defeat the 1948 Berlin Blockade without war?', back: 'The 11-month Berlin Airlift supplied 2.3 million citizens with food and coal by air.' },
        ],
        questions: [
          {
            id: 'q_his2_1', topicId: 'his_2_1', unitId: 'his_u3', difficulty: 'Core',
            question: 'What was Stalin’s 1947 political body uniting European communist parties against the Marshall Plan?',
            options: ['NATO', 'Cominform', 'SEATO', 'Locarno'], correctIndex: 1,
            explanation: 'Cominform coordinated propaganda and control across Eastern Europe’s satellite states.', marks: 2,
          },
          {
            id: 'q_his2_3', topicId: 'his_2_1', unitId: 'his_u3', difficulty: 'Core',
            question: 'Why was West Berlin geographically vulnerable during the Cold War?',
            options: [
              'It lay 160 km inside the Soviet occupation zone of Germany',
              'It lacked the airfield runways required for heavy transport',
              'It sat directly across the French and British border zones',
              'It served as West Germany’s sole deep-water Baltic port',
            ], correctIndex: 0,
            explanation: 'West Berlin was a capitalist enclave surrounded by Soviet-held East Germany.', marks: 1,
          },
        ],
      },
      {
        id: 'his_3_2_cuba',
        unitId: 'his_u3',
        code: 'HI3.2',
        title: 'Korean War, Cuban Missile Crisis & Vietnam',
        subtitle: 'UN intervention in Korea, 1962 Missile Crisis thirteen days, Tet Offensive & Vietnamisation',
        estimatedMinutes: 17,
        learningObjectives: [
          'Explain why US forces got UN backing in Korea (1950) — USSR was boycotting the Security Council.',
          'Trace Castro’s revolution, Bay of Pigs, the October 1962 blockade, and secret Turkey missile deal.',
          'Evaluate why the USA failed to win the Vietnam War (guerrilla Vietcong, Ho Chi Minh Trail, Tet, media/anti-war protests).',
        ],
        keyTerms: [
          { term: 'Tet Offensive (1968)', definition: 'Surprise Vietcong/NVA assault during Vietnamese New Year—military defeat for Vietcong but devastating psychological blow to US public support.' },
        ],
        notes: [
          {
            heading: 'Cuban Missile Crisis Outcomes',
            summary: 'Installed the Washington–Moscow Hotline, signed the 1963 Limited Test Ban Treaty, and shifted superpowers toward Détente.',
            points: [
              'Why the USA struggled in Vietnam: guerrilla Vietcong tunnels & Ho Chi Minh Trail, local hostility to Search-and-Destroy/Agent Orange, 1968 Tet Offensive media shock & anti-war protests.',
              'Korea (1950): USSR was boycotting the UN Security Council over China’s seat, allowing the USA to pass a UN intervention resolution.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his2_2', topicId: 'his_3_2_cuba', category: 'Evaluation', front: 'What secret concession helped end the 1962 Cuban Missile Crisis?', back: 'US secretly agreed to remove obsolete Jupiter nuclear missiles from Turkey alongside a public pledge not to invade Cuba.' },
        ],
        questions: [
          {
            id: 'q_his2_2', topicId: 'his_3_2_cuba', unitId: 'his_u3', difficulty: 'Extended',
            question: 'Which direct communication safeguard was installed after the 1962 Cuban Missile Crisis?',
            options: ['Washington–Moscow Hotline', 'Berlin Wall checkpoint', 'SALT II radar treaty', 'Marshall Plan'], correctIndex: 0,
            explanation: 'A direct teletype hotline prevented dangerous communication delays in future crises.', marks: 2,
          },
        ],
      },
      {
        id: 'his_3_3_ussr',
        unitId: 'his_u3',
        code: 'HI3.3',
        title: 'USSR Control in Eastern Europe & End of the Cold War',
        subtitle: 'Hungary 1956, Prague Spring 1968, Berlin Wall 1961, Solidarity & Gorbachev (Glasnost/Perestroika)',
        estimatedMinutes: 16,
        learningObjectives: [
          'Compare Soviet responses to Hungary (1956), Prague Spring (1968 / Brezhnev Doctrine), and Poland’s Solidarity.',
          'Explain how Gorbachev’s Glasnost, Perestroika, and abandoning the Brezhnev Doctrine led to 1989.',
        ],
        keyTerms: [
          { term: 'Perestroika & Glasnost', definition: 'Gorbachev’s economic restructuring (Perestroika) and political openness/free speech (Glasnost).' },
        ],
        notes: [
          {
            heading: '1989 Revolutions & 1991 Collapse of the USSR',
            summary: 'When Gorbachev told Eastern European leaders Soviet tanks would no longer prop them up, the Berlin Wall fell in November 1989.',
            comparison: {
              headers: ['Crisis / Reform', 'Year & Event', 'Why It Mattered'],
              rows: [
                ['Hungary & Prague', '1956 & 1968 uprisings crushed', 'Brezhnev Doctrine banned leaving Warsaw Pact'],
                ['Solidarity (Poland)', '1980–81 independent union (9M+)', 'Workers challenged communist rule from within'],
                ['Glasnost & Perestroika', '1985–91 Gorbachev reforms', 'Openness & economic strain triggered 1989 collapse'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_his3_3u', topicId: 'his_3_3_ussr', category: 'Definition', front: 'What was the Brezhnev Doctrine (1968)?', back: 'Soviet declaration after crushing the Prague Spring that no Warsaw Pact nation could abandon one-party communist rule.' },
        ],
        questions: [
          {
            id: 'q_his3_3u', topicId: 'his_3_3_ussr', unitId: 'his_u3', difficulty: 'Extended',
            question: 'Why did Poland’s Solidarity trade union under Lech Wałęsa rattle Soviet control in 1980–81?',
            options: [
              'It relied on direct military intervention from NATO forces in West Berlin',
              'An independent union of 9+ million challenged a workers’ state from within',
              'It secured immediate full membership for Poland inside the European Community',
              'It gained backing from Soviet army commanders opposing Polish martial law',
            ], correctIndex: 1,
            explanation: 'Mass industrial strikes led by ordinary workers shattered communist claims to represent the proletariat.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u4',
    number: 4,
    title: 'Depth Study: Weimar & Nazi Germany (1918–1945)',
    description: 'Weimar crisis & Stresemann recovery, rise of Hitler, Gleichschaltung, youth/women & Holocaust.',
    topics: [
      {
        id: 'his_4_1_weimar',
        unitId: 'his_u4',
        code: 'HI4.1',
        title: 'Weimar Republic: Crisis, Recovery & Great Depression',
        subtitle: '1923 Ruhr/hyperinflation, Munich Putsch, Dawes Plan Golden Years & 1929 slump',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain Weimar’s 1923 crises (Spartacists, Kapp, Ruhr invasion, hyperinflation) and Stresemann’s Rentenmark/Dawes recovery.',
          'Show how the 1929 US recall of Dawes loans pushed German unemployment to 6 million and Nazi votes from 12 to 230 seats.',
        ],
        keyTerms: [
          { term: 'Proportional Representation', definition: 'Weimar voting system producing fragile multi-party coalitions unable to pass decisive laws in crises.' },
        ],
        notes: [
          {
            heading: 'How Hitler Became Chancellor in Jan 1933',
            summary: 'Depression + SA street violence + conservative miscalculation (Papen/Hindenburg thought they could control Hitler) combined with Goebbels’ targeted propaganda.',
            points: [
              '1923 Crises: French Ruhr invasion → hyperinflation wiped savings → Munich Putsch failed, shifting Hitler to legal electoral tactics.',
              '1924–29 Golden Years (Stresemann): Rentenmark, Dawes Plan US loans, Locarno & League entry—but dangerously dependent on Wall Street.',
              '1929–33 Collapse: US recalled loans → 6M unemployed → proportional representation paralysed coalitions → Nazis surged from 12 seats (1928) to 230 (July 1932).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his4_1w', topicId: 'his_4_1_weimar', category: 'Application', front: 'How did the 1929 Wall Street Crash transform Nazi electoral fortunes?', back: 'Unemployment hit 6M, middle-class voters panicked about communism, and Nazi Reichstag seats surged from 12 (1928) to 230 (July 1932).' },
        ],
        questions: [
          {
            id: 'q_his4_1w', topicId: 'his_4_1_weimar', unitId: 'his_u4', difficulty: 'Extended',
            question: 'Why did Weimar’s reliance on US Dawes Plan loans prove catastrophic in 1929?',
            options: [
              'US banks recalled short-term loans, collapsing German credit and industry',
              'France cancelled the Dawes Plan and demanded instant repayment in gold',
              'Germany abruptly withdrew from international exports and imposed embargoes',
              'Stresemann abolished the Rentenmark to return Germany to hyperinflation',
            ], correctIndex: 0,
            explanation: 'Foreign-loan dependency tied Weimar prosperity directly to Wall Street.', marks: 2,
          },
        ],
      },
      {
        id: 'his_4_2_nazi',
        unitId: 'his_u4',
        code: 'HI4.2',
        title: 'Nazi Dictatorship, Terror, Propaganda & Society',
        subtitle: 'Reichstag Fire, Enabling Act, Night of the Long Knives, SS/Gestapo, Hitler Youth & Persecution',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace consolidation from Chancellor (Jan 1933) to Führer (Aug 1934): Reichstag Fire, Enabling Act, Night of the Long Knives.',
          'Evaluate the roles of terror (SS, Gestapo, camps) alongside propaganda (rallies, radio) and youth/education.',
        ],
        keyTerms: [
          { term: 'Enabling Act (March 1933)', definition: 'Law passed under SA intimidation granting Hitler’s cabinet power to pass decrees without Reichstag approval.' },
        ],
        notes: [
          {
            heading: 'Night of the Long Knives (June 1934)',
            summary: 'Purging Ernst Röhm and the SA leadership won the loyalty of the German Army (Reichswehr), clearing Hitler’s path to become Führer when Hindenburg died.',
            points: [
              'Consolidation ladder (1933–34): Jan 1933 Chancellor → Feb 1933 Reichstag Fire Decree → Mar 1933 Enabling Act → May 1933 Trade Unions & parties banned → Jun 1934 Night of the Long Knives → Aug 1934 Führer.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_his4_2n', topicId: 'his_4_2_nazi', category: 'Definition', front: 'Why did Hitler purge Ernst Röhm in the Night of the Long Knives?', back: 'To eliminate SA socialist demands and reassure regular Army generals whose backing Hitler needed.' },
        ],
        questions: [
          {
            id: 'q_his4_2n', topicId: 'his_4_2_nazi', unitId: 'his_u4', difficulty: 'Core',
            question: 'Which 1933 decree suspended civil liberties and allowed arrest of communists just days before the March election?',
            options: ['Nuremberg Laws', 'Reichstag Fire Decree', 'Dawes Plan', 'Locarno Treaty'], correctIndex: 1,
            explanation: 'Hitler used the Reichstag arson to persuade Hindenburg to suspend free speech and arrest KPD opponents.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u5',
    number: 5,
    title: 'Source Analysis & Paper 2 Exam Technique',
    description: 'Origin, purpose, utility, cross-referencing & cartoon analysis for Document Papers.',
    topics: [
      {
        id: 'his_3_1',
        unitId: 'his_u5',
        code: 'HI5.1',
        title: 'Evaluating Provenance, Utility & Cartoons',
        subtitle: 'Weighing source limitations/strengths, cross-referencing & decoding cartoon symbolism',
        estimatedMinutes: 14,
        learningObjectives: [
          'Move past "Source A is biased so it is useless" to balanced utility arguments.',
          'Cross-reference claims across sources against your contextual knowledge.',
          'Decode political cartoons via captions, exaggerations, labels, and date.',
        ],
        keyTerms: [
          { term: 'Provenance', definition: 'Author, date, country, medium, and intended audience/purpose of a historical source.' },
          { term: 'Utility', definition: 'What a source genuinely reveals to a historian—even propaganda reveals official anxieties and messaging.' },
        ],
        notes: [
          {
            heading: 'Paper 2 Source Detective: OPVL + NOP & Comparison Formula',
            summary: 'Top-band answers NEVER stop at "Source A is biased so it is useless." Analyse Origin, Nature, Purpose, Values, and Limitations—backed by short paired quotes and your own contextual knowledge.',
            points: [
              'Agreements & Disagreements: Always identify BOTH where sources agree AND where they conflict, quoting directly from each.',
              'Origin & Purpose: Ask WHO made it, WHEN (exact crisis!), FOR WHOM, and WHY (persuade, reassure, attack, report?).',
              'Value of Bias: Even Nazi or Soviet propaganda is HIGHLY useful for proving official fears, goals, and messages aimed at the public.',
              'Cross-referencing: Test whether the claim matches another source OR known historical facts.',
            ],
            diagram: {
              src: '/assets/diagrams/his_source_nop_lens.svg',
              alt: 'Illustrated Paper 2 source analysis framework showing Origin, Purpose, Values, and Limitations around a source document',
              caption: 'Paper 2 source detective checklist: Origin, Purpose, Values, and Limitations.',
            },
            examinerTip:
              'Never summarise Source A then Source B in two separate blocks! Compare them directly point-by-point inside every paragraph to unlock the highest mark band.',
          },
        ],
        flashcards: [
          { id: 'fc_his3_1', topicId: 'his_3_1', category: 'Evaluation', front: 'Why can a biased 1938 propaganda poster still be highly useful to a historian?', back: 'It proves what fears, values, and messages a regime promoted to persuade citizens at that exact moment.' },
          { id: 'fc_his3_2', topicId: 'his_3_1', category: 'Application', front: 'What three tests evaluate reliability?', back: 'Content plausibility, Cross-referencing with other sources, and Provenance (motive/audience).' },
        ],
        questions: [
          {
            id: 'q_his3_1', topicId: 'his_3_1', unitId: 'his_u5', difficulty: 'Extended',
            question: 'What earns top marks when asked "How far do Sources A and B agree?"',
            options: [
              'Summarising Source A completely before describing Source B separately',
              'Comparing both agreements and disagreements directly with quoted support',
              'Choosing the more reliable source and ignoring the weaker extract',
              'Paraphrasing each source’s main claim without linking to provenance',
            ], correctIndex: 1,
            explanation: 'Integrated evaluation of both convergence and divergence reaches the top band.', marks: 2,
          },
          {
            id: 'q_his3_2', topicId: 'his_3_1', unitId: 'his_u5', difficulty: 'Core',
            question: 'When analysing a 1938 newspaper cartoon, why inspect the publication country and exact month?',
            options: [
              'It reveals the likely angle, audience, and specific crisis being targeted',
              'It removes the need to quote visual or textual details from the source',
              'It proves the author was completely neutral and free from political bias',
              'It lets you skip explaining the wider historical context of the period',
            ], correctIndex: 0,
            explanation: 'Date and national origin anchor the cartoonist’s viewpoint in the exact historical crisis.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const GLOBAL_PERSPECTIVES_UNITS: SyllabusUnit[] = [
  {
    id: 'gp_u1',
    number: 1,
    title: 'Evaluating Evidence, Bias & Reasoning',
    description: 'Fact vs opinion/value judgement, RAVEN credibility testing & statistical pitfalls.',
    topics: [
      {
        id: 'gp_1_1',
        unitId: 'gp_u1',
        code: 'GP1.1',
        title: 'Bias, Vested Interest & Strength of Evidence',
        subtitle: 'Testing author expertise, sample size, currency, tone & statistical flaws',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish empirical facts, predictions, opinions, and normative value judgements.',
          'Evaluate sources for expertise, vested interest, corroboration, and emotive tone (RAVEN).',
          'Spot sample bias and correlation-vs-causation leaps.',
        ],
        keyTerms: [
          { term: 'Vested Interest', definition: 'Personal, financial, or political gain an author gets if readers believe their argument.' },
          { term: 'Value Judgement', definition: 'Claim about what is fair, right, or desirable rather than an empirical measurement.' },
        ],
        notes: [
          {
            heading: 'RAVEN Source Credibility Test',
            summary: 'Check Reputation, Ability to know, Vested interest, Evidence cited, and Neutrality of language.',
            points: [
              'Fact = objectively verifiable measurement; Opinion = personal belief; Value judgement = claim about what is moral, fair, or desirable.',
              'Always distinguish correlation (moving together) from causation (one directly triggers the other).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_gp1_1', topicId: 'gp_1_1', category: 'Definition', front: 'Give an example of vested interest.', back: 'A fossil-fuel company funding a report dismissing electric bus subsidies.' },
          { id: 'fc_gp1_2', topicId: 'gp_1_1', category: 'Definition', front: 'Why does correlation not prove causation?', back: 'Two trends can move together coincidentally or via a third confounding factor.' },
        ],
        questions: [
          {
            id: 'q_gp1_1', topicId: 'gp_1_1', unitId: 'gp_u1', difficulty: 'Core',
            question: 'Which statement is a value judgement rather than a verifiable fact?',
            options: ['Solar capacity grew in 2024', 'Governments have a moral duty to fund free healthcare', 'The poll interviewed 1,200 adults', 'Ice melts at 0 °C'], correctIndex: 1,
            explanation: '"Moral duty" expresses a normative ethical judgement.', marks: 2,
          },
          {
            id: 'q_gp1_2', topicId: 'gp_1_1', unitId: 'gp_u1', difficulty: 'Extended',
            question: 'A soft-drink firm surveys 25 of its own staff and claims "96% national approval". Main methodological flaw?',
            options: [
              'Small, unrepresentative sample with clear vested interest',
              'Using a structured survey rather than open interviews',
              'Reporting the findings as percentages instead of totals',
              'Collecting primary data directly from adult respondents',
            ], correctIndex: 0,
            explanation: '25 company staff cannot represent a national population and lack independence.', marks: 2,
          },
        ],
      },
      {
        id: 'gp_1_2',
        unitId: 'gp_u1',
        code: 'GP1.2',
        title: 'Evaluating Arguments & Logical Fallacies',
        subtitle: 'Counter-arguments, sweeping generalisations, straw-man arguments & missing evidence',
        estimatedMinutes: 13,
        learningObjectives: [
          'Weigh which of two competing source arguments is stronger based on evidence quality and balance.',
        ],
        keyTerms: [
          { term: 'Straw-Man Fallacy', definition: 'Misrepresenting an opponent’s argument into an extreme version so it is easy to knock down.' },
        ],
        notes: [
          {
            heading: 'Comparing Two Arguments Fairly',
            summary: 'Compare structure (balanced vs one-sided), evidence (independent data vs anecdote), and tone (measured vs sensational).',
            comparison: {
              headers: ['Argument Feature', 'Stronger Source', 'Weaker Source'],
              rows: [
                ['Evidence Base', 'Named peer-reviewed or UN datasets', 'Personal anecdote or unverified claim'],
                ['Balance', 'Acknowledges counter-arguments', 'One-sided cherry-picking / straw-man'],
                ['Tone & Bias', 'Measured, neutral, transparent funding', 'Emotive language & hidden vested interest'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_gp1_2b', topicId: 'gp_1_2', category: 'Evaluation', front: 'Why is an argument citing UN/peer-reviewed longitudinal data stronger than one using a personal anecdote?', back: 'Large, transparent datasets reduce selection bias and isolate wider global trends.' },
        ],
        questions: [
          {
            id: 'q_gp1_3', topicId: 'gp_1_2', unitId: 'gp_u1', difficulty: 'Core',
            question: 'What strengthens the credibility of an article on coastal plastic pollution?',
            options: [
              'Citing independent peer-reviewed marine survey data',
              'Using emotive adjectives to highlight urgent plastic waste',
              'Quoting an anonymous industry spokesperson without dates',
              'Relying on a single local resident’s personal opinion',
            ], correctIndex: 0,
            explanation: 'Named, peer-reviewed empirical evidence enables verification.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'gp_u2',
    number: 2,
    title: 'Research Design & Testing Claims',
    description: 'Primary vs secondary research, sampling, surveys, interviews & causes/consequences.',
    topics: [
      {
        id: 'gp_2_1',
        unitId: 'gp_u2',
        code: 'GP2.1',
        title: 'Testing Claims & Research Methodology',
        subtitle: 'Choosing methods, random/stratified sampling, avoiding leading questions & controls',
        estimatedMinutes: 14,
        learningObjectives: [
          'Design specific primary/secondary research steps to verify a claim in Paper 1.',
          'Spot leading questions and unrepresentative samples in surveys.',
        ],
        keyTerms: [
          { term: 'Leading Question', definition: 'Survey item phrased to steer respondents toward one preferred answer.' },
          { term: 'Triangulation', definition: 'Cross-checking findings using multiple independent methods or sources.' },
        ],
        notes: [
          {
            heading: 'Full-Mark "How to Test This Claim" Blueprint',
            summary: 'State Method (e.g. questionnaire + before/after data) + Sample (size, diversity, random selection) + Specific questions/metrics + Why it confirms or refutes the claim.',
            points: [
              'Mention Triangulation (comparing primary surveys with secondary official data) and avoid leading/loaded survey questions for full marks.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_gp2_1', topicId: 'gp_2_1', category: 'Application', front: 'Why is "Don’t you agree homework is harmful?" flawed?', back: 'It is a leading question whose loaded wording biases answers.' },
        ],
        questions: [
          {
            id: 'q_gp2_1', topicId: 'gp_2_1', unitId: 'gp_u2', difficulty: 'Core',
            question: 'Which design best tests whether free public buses cut city traffic?',
            options: [
              'Interviewing one senior transport official about expected ticket demand',
              'Comparing traffic counts and commuter surveys before and 6 months after launch',
              'Analysing bus timetable changes published in a single city leaflet',
              'Running a focus group with five high-school students who do not drive',
            ], correctIndex: 1,
            explanation: 'Before/after traffic data paired with commuter surveys tracks real behaviour change.', marks: 2,
          },
          {
            id: 'q_gp2_2', topicId: 'gp_2_1', unitId: 'gp_u2', difficulty: 'Core',
            question: 'Key strength of closed multiple-choice questionnaire questions?',
            options: [
              'They produce standardised quantitative data easy to compare across large samples',
              'They capture deep, unexpected personal motivations in the respondent’s own words',
              'They completely remove the risk of sampling bias in small volunteer groups',
              'They guarantee respondents answer sensitive ethical questions truthfully',
            ], correctIndex: 0,
            explanation: 'Closed questions generate standard statistical comparisons.', marks: 1,
          },
        ],
      },
      {
        id: 'gp_2_2',
        unitId: 'gp_u2',
        code: 'GP2.2',
        title: 'Local, National & Global Causes and Consequences',
        subtitle: 'Systemic root causes vs symptoms, ripple effects across trade, migration & environment',
        estimatedMinutes: 13,
        learningObjectives: [
          'Distinguish personal/local causes from national policy and global structural drivers.',
        ],
        keyTerms: [
          { term: 'Consequence Chain', definition: 'Tracing direct primary impacts through secondary economic, social, and environmental ripple effects.' },
        ],
        notes: [
          {
            heading: 'Thinking Across Three Scales (Cause → Consequence Chains)',
            summary: 'Always check whether a driver acts at Local (village/city), National (laws/budgets), or Global (climate/supply chains/treaties) level.',
            points: [
              'Local / Personal scale: household budgets, school policy, neighbourhood transport or air quality.',
              'National scale: tax policy, healthcare funding, education curriculum, infrastructure investment.',
              'Global scale: multinational supply chains, climate systems, international trade, UN treaties & migration waves.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_gp2_2b', topicId: 'gp_2_2', category: 'Application', front: 'Give one global cause of food price inflation.', back: 'Cross-border shipping disruptions, global fertiliser spikes, or El Niño harvest shocks.' },
        ],
        questions: [
          {
            id: 'q_gp2_3', topicId: 'gp_2_2', unitId: 'gp_u2', difficulty: 'Extended',
            question: 'Which is a GLOBAL cause of food price inflation?',
            options: [
              'A local supermarket raising its weekend delivery fee',
              'International shipping disruptions and global fertiliser shortages',
              'A temporary road closure delaying one regional grain lorry',
              'A municipal council introducing a new district market licence',
            ], correctIndex: 1,
            explanation: 'Global causes operate across borders through international supply chains.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'gp_u3',
    number: 3,
    title: 'Stakeholder Perspectives & Reasoned Courses of Action',
    description: 'Comparing local/global viewpoints, ethical lenses, feasibility trade-offs & Paper 1 final judgement.',
    topics: [
      {
        id: 'gp_3_1',
        unitId: 'gp_u3',
        code: 'GP3.1',
        title: 'Stakeholder Perspectives & Evaluating Actions',
        subtitle: 'Weighing cost, equity, feasibility, timeframe & justifying one top recommendation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain why governments, rural farmers, youth, NGOs, and corporations view policies differently.',
          'Rank proposed courses of action using explicit criteria (cost, feasibility, scale of impact, side effects).',
        ],
        keyTerms: [
          { term: 'Feasibility', definition: 'How realistic, affordable, and enforceable a proposed solution is in practice.' },
        ],
        notes: [
          {
            heading: 'Scales, Stakeholders & Paper 1 Final 24-Mark Strategy',
            summary: 'Every global issue looks completely different depending on whether you view it as a local citizen, national government, business, or NGO. Never sit on the fence—weigh options then justify ONE clear choice.',
            points: [
              'Local / Personal vs National vs Global: Link causes and consequences across at least two scales to show deep understanding.',
              'Evaluation Criteria: Judge every proposed action on Cost/Funding, Feasibility/Enforcement, Equity (who wins/loses), and Long-term Sustainability.',
              'Evidence Strength (RAVEC): Check Reliability, Authority, Vested Interest, Evidence quality, and Consistency before trusting a claim.',
            ],
            diagram: {
              src: '/assets/diagrams/gp_perspective_map.svg',
              alt: 'Illustrated concentric rings showing Local, National, and Global perspectives alongside 4 stakeholder groups',
              caption: 'Map every issue across Local/National/Global scales and compare stakeholder priorities.',
            },
            examinerTip:
              'In the final evaluation essay, explicitly argue why your chosen action is BETTER than the runner-up option (referencing evidence and side effects) rather than simply praising it.',
          },
        ],
        flashcards: [
          { id: 'fc_gp3_1', topicId: 'gp_3_1', category: 'Evaluation', front: 'What four lenses help evaluate a proposed solution?', back: 'Cost/Funding, Feasibility/Enforcement, Equity (who gains/loses), and Long-term Sustainability.' },
        ],
        questions: [
          {
            id: 'q_gp3_1', topicId: 'gp_3_1', unitId: 'gp_u3', difficulty: 'Extended',
            question: 'In a Paper 1 evaluation comparing three actions, what reaches the top mark band?',
            options: [
              'Summarising each source in order without making direct comparisons',
              'Weighing evidence, trade-offs, and feasibility before justifying one choice',
              'Listing separate bulleted strengths and weaknesses for every proposal',
              'Concluding that all three options are equally strong without deciding',
            ], correctIndex: 1,
            explanation: 'Balanced evaluation culminating in a decisive, evidence-based judgement earns top bands.', marks: 2,
          },
          {
            id: 'q_gp3_2', topicId: 'gp_3_1', unitId: 'gp_u3', difficulty: 'Core',
            question: 'Why might rural hauliers oppose a fuel tax that urban commuters support?',
            options: [
              'Rural hauliers rely heavily on diesel with fewer public transit alternatives',
              'Fuel taxes are legally paid only by businesses located inside rural areas',
              'Urban commuters receive full exemptions from vehicle taxes on weekdays',
              'Rural delivery firms already operate entirely on electric freight trains',
            ], correctIndex: 0,
            explanation: 'Economic reliance and lack of substitute transport shape stakeholder views.', marks: 2,
          },
        ],
      },
      {
        id: 'gp_3_2',
        unitId: 'gp_u3',
        code: 'GP3.2',
        title: 'Global Cooperation, Treaties & Enforcement',
        subtitle: 'Paris/UN agreements, sovereign compliance challenges, NGOs vs state budgets',
        estimatedMinutes: 13,
        learningObjectives: [
          'Explain why international agreements often need funding transfers and independent monitoring.',
        ],
        keyTerms: [
          { term: 'Compliance Gap', definition: 'Mismatch between ambitious treaty pledges and enforceable domestic laws/funding.' },
        ],
        notes: [
          {
            heading: 'Global vs National Governance & Treaties',
            summary: 'Without independent verification and financial support for lower-income nations, voluntary treaties struggle to shift behaviour.',
            points: [
              'Sovereignty tension: national governments hesitate to sign binding penalties that hurt short-term jobs or industry.',
              'Compliance tools: measurable targets, independent audits, technology sharing, and green-transition finance help close the compliance gap.',
              'NGOs vs States: NGOs raise awareness and deliver grassroots aid fast, while states hold legal power and tax budgets to scale change.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_gp3_2', topicId: 'gp_3_2', category: 'Application', front: 'Why do rich countries often fund climate adaptation in low-income nations within treaties?', back: 'To address fairness (historical emissions) and make clean technology transition financially achievable.' },
        ],
        questions: [
          {
            id: 'q_gp3_3', topicId: 'gp_3_2', unitId: 'gp_u3', difficulty: 'Core',
            question: 'Which factor weakens a proposed global environmental treaty most?',
            options: ['Lack of independent enforcement mechanisms or transition funding', 'Clear measurable targets', 'Scientific monitoring', 'Public consultation'], correctIndex: 0,
            explanation: 'Weak enforcement and lack of funding undermine follow-through.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'gp_u4',
    number: 4,
    title: 'Individual Report & Team Project Skills',
    description: 'Formulating focused research questions, referencing, reflection & collaboration.',
    topics: [
      {
        id: 'gp_4_1',
        unitId: 'gp_u4',
        code: 'GP4.1',
        title: 'Research Questions, Reflection & Team Action',
        subtitle: 'Debatable "To what extent..." prompts, balanced citation & genuine reflective evaluation',
        estimatedMinutes: 13,
        learningObjectives: [
          'Frame sharp, debatable Individual Report questions rather than broad descriptive titles.',
          'Write honest team reflections evaluating personal strengths, setbacks, and impact evidence.',
        ],
        keyTerms: [
          { term: 'Debatable Question', definition: 'Research question inviting contested perspectives and judgement (e.g. "Should...", "To what extent...") rather than mere description.' },
        ],
        notes: [
          {
            heading: 'What Examiners Look For in Reflections & Reports',
            summary: 'Describe SPECIFIC feedback or data showing your team action’s outcome and realistically evaluate what you would change next time.',
            points: [
              'Strong Individual Report titles are debatable ("To what extent...", "Should..."), focused in scope, and answerable with diverse global/national perspectives.',
              'Team reflection checklist: evaluate personal contribution, teamwork strengths/clashes, actual measurable impact, and one realistic improvement.',
            ],
            examinerTip: 'Never write generic praise like "we worked well as a team"—cite a concrete example (e.g. a deadline missed and how you redistributed tasks).',
          },
        ],
        flashcards: [
          { id: 'fc_gp4_1', topicId: 'gp_4_1', category: 'Application', front: 'Improve this weak report title: "Plastic Pollution in Oceans".', back: '"To what extent should single-use plastic packaging be banned globally by 2030?"' },
        ],
        questions: [
          {
            id: 'q_gp4_1', topicId: 'gp_4_1', unitId: 'gp_u4', difficulty: 'Core',
            question: 'Which is the strongest Individual Report research question?',
            options: ['All about deforestation', 'To what extent can eco-certification schemes halt tropical deforestation?', 'Trees in Brazil', 'How many trees exist?'], correctIndex: 1,
            explanation: '"To what extent..." invites balanced evidence across economic and ecological perspectives.', marks: 1,
          },
        ],
      },
      {
        id: 'gp_4_2',
        unitId: 'gp_u4',
        code: 'GP4.2',
        title: 'Referencing, Plagiarism & Academic Integrity',
        subtitle: 'In-text citations, bibliographies & cross-cultural ethical perspectives',
        estimatedMinutes: 12,
        learningObjectives: [
          'Cite sources consistently with author, year, title, URL, and access date.',
        ],
        keyTerms: [
          { term: 'Corroboration', definition: 'Confirming a disputed statistic or claim across two or more independent reputable sources.' },
        ],
        notes: [
          {
            heading: 'Check Currency, Authority & Citations',
            summary: 'Always verify publication year—using 2005 smartphone statistics to debate 2025 youth habits ruins an argument.',
            points: [
              'Complete citation elements: Author/Organisation, Year, Article/Report Title, Full URL, and Date Accessed.',
              'Corroborate key stats across 2+ independent sources and check for cultural/ethical sensitivity across different regions.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_gp4_2', topicId: 'gp_4_2', category: 'Definition', front: 'What details belong in a complete web citation?', back: 'Author/Organisation, publication year, article title, full URL, and date accessed.' },
        ],
        questions: [
          {
            id: 'q_gp4_2', topicId: 'gp_4_2', unitId: 'gp_u4', difficulty: 'Core',
            question: 'Why must outdated sources be handled carefully in Global Perspectives reports?',
            options: ['Technology, populations, and policies change rapidly, making old stats unrepresentative today', 'Older sources are illegal', 'Dates do not affect reliability', 'Only print books count'], correctIndex: 0,
            explanation: 'Currency is essential for contemporary global issues unless analysing historical trends.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const ENVIRONMENTAL_MGMT_UNITS: SyllabusUnit[] = [
  {
    id: 'em_u1',
    number: 1,
    title: 'Rocks, Minerals & Energy Resources',
    description: 'Igneous/sedimentary/metamorphic rocks, mining impacts/restoration & fossil vs renewables.',
    topics: [
      {
        id: 'em_1_1',
        unitId: 'em_u1',
        code: 'EM1.1',
        title: 'Rock Cycle, Mining & Land Restoration',
        subtitle: 'Surface/subsurface mining, environmental impacts & bioremediation/restoration',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish igneous, sedimentary, and metamorphic rocks and surface vs shaft mining.',
          'Evaluate mine restoration: topsoil replacement, tree planting, bioremediation, lakes.',
        ],
        keyTerms: [
          { term: 'Bioremediation', definition: 'Using living plants or microbes to absorb or break down toxic heavy metals from mine tailings.' },
        ],
        notes: [
          {
            heading: 'Economic Benefits vs Environmental Costs of Mining',
            summary: 'Creates jobs and export tax revenue, but triggers habitat loss, noise/dust, acid mine drainage, and visual scarring.',
            comparison: {
              headers: ['Mining Aspect', 'Benefits / Methods', 'Impacts / Restoration'],
              rows: [
                ['Surface (open-cast)', 'Cheaper & safer; reaches shallow seams', 'Destroys habitat, dust, visual scarring'],
                ['Subsurface (shaft)', 'Less surface damage; reaches deep seams', 'Collapse/gas risk, higher cost, subsidence'],
                ['Land Restoration', 'Topsoil + native trees + lakes', 'Bioremediation cleans heavy-metal tailings'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_em1_2', topicId: 'em_1_1', category: 'Application', front: 'Give two ways a disused open-cast mine can be sustainably restored.', back: 'Backfill waste rock, cap with topsoil and plant native woodland, or flood to create a wildlife/recreation lake.' },
        ],
        questions: [
          {
            id: 'q_em1_1r', topicId: 'em_1_1', unitId: 'em_u1', difficulty: 'Core',
            question: 'Which rock category is formed by heat and high pressure altering pre-existing rocks without melting?',
            options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Basaltic lava'], correctIndex: 2,
            explanation: 'Metamorphic rocks (e.g. marble, slate) form under heat and pressure.', marks: 1,
          },
        ],
      },
      {
        id: 'em_1_2',
        unitId: 'em_u1',
        code: 'EM1.2',
        title: 'Fossil Fuels, Nuclear & Renewable Energy',
        subtitle: 'Coal/oil/gas formation, nuclear fission, solar/wind/hydro/geothermal/tidal & conservation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare reliability, land use, and emissions across non-renewable and renewable energy sources.',
          'Describe energy conservation (insulation, LEDs, public transport, fracking risks).',
        ],
        keyTerms: [
          { term: 'Baseload Power', definition: 'Continuous 24/7 minimum electrical power supplied reliably (e.g. nuclear or geothermal).' },
        ],
        notes: [
          {
            heading: 'Intermittency vs Location Constraints in Energy',
            summary: 'Solar and wind are zero-carbon in operation but intermittent; geothermal works continuously but only near tectonic hotspots.',
            comparison: {
              headers: ['Energy Source', 'Key Advantage', 'Main Limitation'],
              rows: [
                ['Nuclear Fission', 'Zero CO₂ operation · 24/7 baseload', 'Radioactive waste & decommissioning cost'],
                ['Solar PV & Wind', 'Renewable & falling costs', 'Intermittent; needs storage or backup'],
                ['Geothermal / Hydro', 'Reliable renewable baseload', 'Location-specific; dams flood valleys'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_em1_2e', topicId: 'em_1_2', category: 'Evaluation', front: 'Give one advantage and one environmental risk of hydraulic fracturing (fracking).', back: 'Unlocks domestic shale gas, but risks groundwater contamination, minor earth tremors, and methane leaks.' },
        ],
        questions: [
          {
            id: 'q_em1_3', topicId: 'em_1_2', unitId: 'em_u1', difficulty: 'Core',
            question: 'Which renewable source provides reliable 24/7 baseload electricity in volcanic regions?',
            options: ['Wind power', 'Solar PV', 'Geothermal energy', 'Wave power'], correctIndex: 2,
            explanation: 'Subsurface geothermal heat flows continuously regardless of weather.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u2',
    number: 2,
    title: 'Agriculture, Soil & Eutrophication',
    description: 'Soil composition, intensive vs organic farming, salinisation, soil erosion & terracing.',
    topics: [
      {
        id: 'em_2_1_soil',
        unitId: 'em_u2',
        code: 'EM2.1',
        title: 'Soil Science, Erosion & Salinisation Control',
        subtitle: 'Sand/silt/clay loam, drip irrigation, terracing, contour ploughing, windbreaks & crop rotation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare drainage and nutrient holding across sand, clay, and loam soils.',
          'Explain causes and prevention of soil erosion, waterlogging, salinisation, and eutrophication.',
        ],
        keyTerms: [
          { term: 'Salinisation', definition: 'Toxic salt build-up in topsoil when excess flood irrigation evaporates rapidly.' },
          { term: 'Contour Ploughing', definition: 'Ploughing parallel to slope contours to trap rainwater and prevent gullies.' },
        ],
        notes: [
          {
            heading: 'Eutrophication Exact Exam Sequence',
            summary: 'Excess fertiliser leaches -> algal bloom -> sunlight blocked -> submerged plants die -> aerobic bacteria decompose dead matter using dissolved O₂ -> fish suffocate.',
            points: [
              'Soil erosion prevention: terracing (steep hills), contour ploughing (parallel to slopes), windbreaks/shelterbelts, crop rotation with legumes, drip irrigation (stops salinisation!).',
            ],
            examinerTip: 'Never skip the step "aerobic bacteria decompose dead plants and USE UP dissolved oxygen" — it is essential for full marks on eutrophication.',
          },
        ],
        flashcards: [
          { id: 'fc_em1_1', topicId: 'em_2_1_soil', category: 'Definition', front: 'How does terracing reduce soil erosion on steep hills?', back: 'Flat steps slow surface runoff velocity so rainwater infiltrates instead of washing topsoil away.' },
        ],
        questions: [
          {
            id: 'q_em1_1', topicId: 'em_2_1_soil', unitId: 'em_u2', difficulty: 'Core',
            question: 'Which sequence correctly explains eutrophication?',
            options: [
              'Fertiliser leaching → algal bloom → light blocked → decomposers use O₂ → fish die',
              'Fertiliser leaching → soil acidification → excess silt → water cools → fish die',
              'Algal bloom → oxygen rises steadily → submerged plants multiply → toxins drop',
              'Pesticide runoff → water salinity triples → algae die instantly → oxygen rises',
            ], correctIndex: 0,
            explanation: 'Bacterial decay of dead algae and submerged plants strips dissolved oxygen.', marks: 2,
          },
          {
            id: 'q_em1_2', topicId: 'em_2_1_soil', unitId: 'em_u2', difficulty: 'Extended',
            question: 'Why does drip irrigation reduce soil salinisation compared with flood irrigation?',
            options: [
              'It delivers small water volumes to roots, cutting surface evaporation',
              'It floods the topsoil briefly so salts wash straight into deep aquifers',
              'It increases capillary draw upward to flush minerals onto the surface',
              'It sprays seawater mists that dissolve crusted sodium carbonate layers',
            ], correctIndex: 0,
            explanation: 'Less standing water means less capillary evaporation leaving salts at the surface.', marks: 2,
          },
        ],
      },
      {
        id: 'em_2_2_farm',
        unitId: 'em_u2',
        code: 'EM2.2',
        title: 'Sustainable Agriculture & Pest Control',
        subtitle: 'Biological pest control, genetically modified crops, agroforestry, organic manure & mixed farming',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare chemical pesticides (bioaccumulation, resistance) against biological pest control and Integrated Pest Management.',
        ],
        keyTerms: [
          { term: 'Agroforestry', definition: 'Growing crops alongside nitrogen-fixing or shade trees to boost soil humus, wind shelter, and biodiversity.' },
        ],
        notes: [
          {
            heading: 'Biological Control Caution & Sustainable Farming',
            summary: 'Introducing an alien predator (like cane toads) can backfire if it attacks native species—rigorous ecological testing is vital.',
            points: [
              'Chemical pesticides: fast kill, BUT pests evolve resistance and toxins bioaccumulate/biomagnify up food chains.',
              'Integrated Pest Management (IPM): blends crop rotation, resistant varieties, natural predators, and minimal targeted sprays.',
              'Agroforestry & organic manure add humus, lock in soil moisture, shelter wind, and reduce synthetic fertiliser runoff.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_em2_2f', topicId: 'em_2_2_farm', category: 'Evaluation', front: 'What is crop rotation with legumes (peas/beans)?', back: 'Alternating crop families breaks pest cycles while root-nodule Rhizobium bacteria restore soil nitrates naturally.' },
        ],
        questions: [
          {
            id: 'q_em2_2f', topicId: 'em_2_2_farm', unitId: 'em_u2', difficulty: 'Core',
            question: 'Why do farmers include leguminous crops (clover, beans) in sustainable crop rotation?',
            options: [
              'Their deep taproots lower water tables to prevent surface waterlogging',
              'Nitrogen-fixing bacteria in root nodules replenish soil nitrates naturally',
              'Their dense canopies release natural fungicides that sterilise the soil',
              'They absorb heavy metals and turn clay soils into coarse sandy loam',
            ], correctIndex: 1,
            explanation: 'Legumes host Rhizobium bacteria that convert atmospheric N₂ into usable nitrates.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u3',
    number: 3,
    title: 'Water, Oceans & Fisheries Management',
    description: 'Water supply, waterborne disease (cholera/malaria), marine fisheries, El Niño & oil spills.',
    topics: [
      {
        id: 'em_2_1',
        unitId: 'em_u3',
        code: 'EM3.1',
        title: 'Water Security, Disease & Dam Trade-offs',
        subtitle: 'Aquifers, desalination, dams, sewage treatment, cholera & malaria vector control',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare cholera control (clean piped water, latrines, boiling) with malaria control (mosquito nets, draining stagnant water).',
          'Evaluate multi-purpose dams vs aquifer over-abstraction.',
        ],
        keyTerms: [
          { term: 'Aquifer', definition: 'Permeable underground rock strata holding extractable groundwater recharged by infiltration.' },
        ],
        notes: [
          {
            heading: 'Waterborne vs Vector-Borne Disease Control',
            summary: 'Cholera spreads via faecal-contaminated drinking water; malaria spreads via female Anopheles mosquito bites.',
            comparison: {
              headers: ['Disease', 'Transmission Route', 'Prevention Strategies'],
              rows: [
                ['Cholera (bacterial)', 'Waterborne (sewage → drinking water)', 'Piped clean water, latrines, chlorination, boiling'],
                ['Malaria (protozoan)', 'Vector (female Anopheles mosquito)', 'Insecticide nets, spraying, draining stagnant pools'],
                ['Dam Trade-offs', 'Stores water & generates HEP', 'Traps silt downstream; creates mosquito pools'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_em3_1w', topicId: 'em_2_1', category: 'Definition', front: 'Why are cholera and malaria controlled differently?', back: 'Cholera is waterborne (prevent via clean sanitation & chlorination); malaria is vector-borne (prevent via nets, sprays & draining mosquito breeding pools).' },
        ],
        questions: [
          {
            id: 'q_em3_1w', topicId: 'em_2_1', unitId: 'em_u3', difficulty: 'Core',
            question: 'Which intervention directly breaks the cholera transmission cycle?',
            options: [
              'Distributing insecticide-treated mosquito nets to every household',
              'Separating raw sewage from drinking water and chlorinating supply',
              'Draining shallow roadside puddles where mosquito larvae develop',
              'Increasing contour ploughing across neighbouring hill farmland',
            ], correctIndex: 1,
            explanation: 'Cholera bacteria pass through faecal-oral contaminated water.', marks: 1,
          },
        ],
      },
      {
        id: 'em_3_2_ocean',
        unitId: 'em_u3',
        code: 'EM3.2',
        title: 'Oceans, El Niño, Overfishing & Oil Spills',
        subtitle: 'Ocean currents, Peruvian anchovy collapse, quotas/mesh size, aquaculture & MARPOL tankers',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain El Niño upwelling shutdown off Peru.',
          'Evaluate fishery conservation (quotas, minimum net mesh sizes, closed seasons, marine reserves) & oil spill clean-up (booms, skimmers, bioremediation).',
        ],
        keyTerms: [
          { term: 'El Niño', definition: 'Periodic weakening/reversal of Pacific trade winds capping nutrient-rich upwelling off South America.' },
        ],
        notes: [
          {
            heading: 'Sustainable Fisheries, El Niño & Oil-Spill Clean-Up',
            summary: 'Chemical dispersants break up surface oil slicks into droplets, though toxic to shallow marine invertebrates; floating booms + skimmers physically recover oil.',
            points: [
              'Fishery protection: minimum net mesh size (lets juveniles escape to breed), catch quotas, closed breeding seasons, and Marine Protected Areas.',
              'El Niño off Peru: weakened trade winds warm surface water → stops cold nutrient upwelling → plankton crashes → anchovies and seabirds collapse.',
              'Oil spill prevention: MARPOL double-hulled tankers reduce hull-puncture spills; clean-up pairs floating booms, skimmers, and bioremediation.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_em2_1', topicId: 'em_3_2_ocean', category: 'Definition', front: 'Why do minimum net mesh-size laws protect fish populations?', back: 'Juvenile fish slip through and grow to reproductive maturity before capture.' },
        ],
        questions: [
          {
            id: 'q_em2_2', topicId: 'em_3_2_ocean', unitId: 'em_u3', difficulty: 'Extended',
            question: 'During an El Niño event off Peru, why do anchovy stocks collapse?',
            options: [
              'Warm surface water suppresses cold nutrient upwelling, starving plankton',
              'Stronger cold Humboldt upwelling pushes anchovies down into deep trenches',
              'Lower ocean surface temperatures prevent phytoplankton photosynthesis',
              'Heavy monsoon flooding reduces coastal salinity below lethal levels',
            ], correctIndex: 0,
            explanation: 'Less nitrate/phosphate upwelling reduces phytoplankton and fish biomass.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u4',
    number: 4,
    title: 'Atmosphere, Natural Hazards & Climate',
    description: 'Ozone depletion vs greenhouse effect, acid rain, earthquakes, tropical cyclones & droughts.',
    topics: [
      {
        id: 'em_4_1_atm',
        unitId: 'em_u4',
        code: 'EM4.1',
        title: 'Acid Rain, Ozone Depletion & Climate Change',
        subtitle: 'SO₂/NOₓ scrubbers, CFC Montreal Protocol, CO₂/CH₄ infrared trapping & Kyoto/Paris agreements',
        estimatedMinutes: 15,
        learningObjectives: [
          'Separate CFC stratospheric ozone depletion (UV skin cancer/cataracts) from enhanced greenhouse warming (infrared trapping).',
          'Explain acid rain formation and remedies (flue-gas desulfurisation, catalytic converters, liming lakes).',
        ],
        keyTerms: [
          { term: 'Flue-Gas Desulfurisation', definition: 'Scrubbing power-station exhaust gases with limestone slurry to remove SO₂ before emission.' },
        ],
        notes: [
          {
            heading: 'Critical Distinction in EM Exams',
            summary: 'NEVER blame climate change on the "ozone hole" or CFCs on acid rain—keep the pollutant, atmospheric layer, and impact paired strictly.',
            comparison: {
              headers: ['Atmospheric Issue', 'Main Pollutants', 'Key Solution / Treaty'],
              rows: [
                ['Acid Rain', 'SO₂ & NOₓ (coal/cars)', 'Flue-gas desulfurisation & catalytic converters'],
                ['Ozone Depletion', 'CFCs (aerosols/coolants)', 'Montreal Protocol (1987 phase-out)'],
                ['Enhanced Greenhouse', 'CO₂, CH₄, N₂O', 'Renewables, insulation & Paris Agreement'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_em2_2', topicId: 'em_4_1_atm', category: 'Definition', front: 'Which pollutants cause acid rain vs ozone depletion?', back: 'Acid rain: SO₂ and NOₓ. Stratospheric ozone depletion: CFCs.' },
        ],
        questions: [
          {
            id: 'q_em2_1', topicId: 'em_4_1_atm', unitId: 'em_u4', difficulty: 'Core',
            question: 'Which gases were phased out by the Montreal Protocol to stop stratospheric ozone depletion?',
            options: ['Chlorofluorocarbons (CFCs)', 'Oxygen and argon', 'Water vapour', 'Helium'], correctIndex: 0,
            explanation: 'CFC chlorine radicals catalysed stratospheric O₃ breakdown.', marks: 1,
          },
          {
            id: 'q_em2_3', topicId: 'em_4_1_atm', unitId: 'em_u4', difficulty: 'Core',
            question: 'How does flue-gas desulfurisation reduce acid rain?',
            options: [
              'Reacts exhaust SO₂ with limestone slurry before release from the chimney',
              'Uses catalytic converters to trap carbon dioxide inside the furnace',
              'Injects cold river water to condense sulfur dioxide into nitrogen gas',
              'Raises chimney stacks higher so SO₂ breaks down in the stratosphere',
            ], correctIndex: 0,
            explanation: 'Limestone scrubbers chemically neutralise sulfur dioxide gas.', marks: 2,
          },
        ],
      },
      {
        id: 'em_4_2_haz',
        unitId: 'em_u4',
        code: 'EM4.2',
        title: 'Natural Hazards: Earthquakes, Cyclones & Drought',
        subtitle: 'Tectonic shockwaves, warm ocean storm fuel (>27 °C), floodplains & drought preparedness',
        estimatedMinutes: 14,
        learningObjectives: [
          'Explain formation conditions for tropical cyclones (sea temp >27 °C, Coriolis force, low wind shear).',
          'Evaluate short-term emergency relief vs long-term prediction/building-code strategies.',
        ],
        keyTerms: [
          { term: 'Storm Surge', definition: 'Abnormal dome of seawater pushed ashore by cyclone winds and low central pressure, causing most cyclone fatalities.' },
        ],
        notes: [
          {
            heading: 'Managing Natural Hazards (Cyclones, Quakes & Drought)',
            summary: 'Why do cyclones lose power over land? They are cut off from warm ocean latent heat evaporation and slowed by land friction.',
            points: [
              'Cyclone fuel recipe: sea surface temp >27 °C (to ~50 m depth) + >5° from Equator for Coriolis spin + low wind shear.',
              'Short-term emergency relief (food, tents, clean water, rescue) must pair with long-term resilience (seismic building codes, storm-surge levees, satellite tracking, drought-tolerant crops).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_em4_2h', topicId: 'em_4_2_haz', category: 'Application', front: 'State two essential conditions for tropical cyclone formation.', back: 'Sea surface temperature above 27 °C (50 m deep) and location >5° from the Equator for Coriolis spin.' },
        ],
        questions: [
          {
            id: 'q_em4_2h', topicId: 'em_4_2_haz', unitId: 'em_u4', difficulty: 'Core',
            question: 'Why do tropical cyclones weaken rapidly after making landfall?',
            options: [
              'Cut off from warm ocean moisture/heat energy and slowed by land friction',
              'Lower air pressure over land stops warm air from rising into the eye',
              'Increased Coriolis force over continents tears the eye wall apart',
              'Cooler upper-air winds prevent storm clouds from condensing into rain',
            ], correctIndex: 0,
            explanation: 'Warm tropical ocean evaporation is the engine powering cyclone convection.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u5',
    number: 5,
    title: 'Ecosystems, Sampling & Human Population',
    description: 'Carbon/food webs, fieldwork quadrats/transects, biodiversity conservation & population growth.',
    topics: [
      {
        id: 'em_3_1',
        unitId: 'em_u5',
        code: 'EM5.1',
        title: 'Sampling Methods, Carbon Cycle & Conservation',
        subtitle: 'Quadrats, belt transects, pitfall traps, deforestation, CITES, biosphere reserves & seed banks',
        estimatedMinutes: 15,
        learningObjectives: [
          'Select random quadrats vs systematic transects, pitfall traps, and pooters in fieldwork.',
          'Evaluate biosphere reserves, national parks, wildlife corridors, seed banks, and CITES.',
        ],
        keyTerms: [
          { term: 'Belt Transect', definition: 'Sampling strip laid across a habitat to track species shifts along an environmental gradient (e.g. shade to sun).' },
          { term: 'Biosphere Reserve', definition: 'Protected site with a strict core zone, research buffer, and sustainable local community zone.' },
        ],
        notes: [
          {
            heading: 'Carbon Cycle, Conservation & Unbiased Fieldwork Sampling',
            summary: 'Photosynthesis is the ONLY major biological process removing CO₂ from the atmosphere, while respiration, decomposition, and fossil-fuel combustion all return CO₂ back to the air.',
            points: [
              'Random sampling (quadrats): use random number generators for X/Y coordinates to eliminate human eye bias when measuring abundance.',
              'Systematic sampling (belt transect): sample at fixed intervals along a tape when tracking species change across an environmental gradient.',
              'Conservation tools: biosphere reserves (core + buffer + sustainable zone), wildlife corridors (reconnecting habitats), seed banks, and CITES trade bans.',
            ],
            diagram: {
              src: '/assets/diagrams/em_carbon_cycle.svg',
              alt: 'Illustrated carbon cycle showing sun, plants photosynthesis, animals respiration, factory combustion, and fossil fuels',
              caption: 'Carbon cycle: photosynthesis removes CO₂ while respiration and combustion add it back.',
            },
            examinerTip:
              'Never write "throw a quadrat randomly over your shoulder"—examiners mark that down as biased! Always specify a grid and random number coordinates.',
          },
        ],
        flashcards: [
          { id: 'fc_em3_1', topicId: 'em_3_1', category: 'Application', front: 'When use a systematic transect rather than random quadrats?', back: 'When testing how species distribution varies across an environmental gradient (e.g. rocky shore to sand dunes).' },
          { id: 'fc_em3_2', topicId: 'em_3_1', category: 'Definition', front: 'What is CITES?', back: 'International treaty banning or regulating trade in endangered species and animal parts like ivory.' },
        ],
        questions: [
          {
            id: 'q_em3_1', topicId: 'em_3_1', unitId: 'em_u5', difficulty: 'Core',
            question: 'Which tool samples ground-dwelling crawling insects overnight?',
            options: ['Pitfall trap', 'Anemometer', 'Secchi disc', 'Rain gauge'], correctIndex: 0,
            explanation: 'A flush-sunk pitfall jar safely traps nocturnal crawling invertebrates.', marks: 1,
          },
          {
            id: 'q_em3_2', topicId: 'em_3_1', unitId: 'em_u5', difficulty: 'Extended',
            question: 'Why does large-scale tropical deforestation cut regional rainfall?',
            options: [
              'Fewer trees reduce transpiration, lowering local atmospheric moisture',
              'Bare soil absorbs more incoming heat, raising condensation rates',
              'Loss of forest roots increases underground aquifer recharge and cloud cover',
              'Higher surface wind speed keeps rainfall trapped over coastal oceans',
            ], correctIndex: 0,
            explanation: 'Forest canopies recycle vast moisture back to the air via transpiration.', marks: 2,
          },
          {
            id: 'q_em3_3', topicId: 'em_3_1', unitId: 'em_u5', difficulty: 'Core',
            question: 'How do you remove human bias when placing 10 quadrats in a meadow?',
            options: [
              'Place quadrats near open footpaths for easier species access',
              'Throw each quadrat over your shoulder across the meadow',
              'Use a random number generator to pick grid coordinates',
              'Sample only the patches with the tallest visible vegetation',
            ], correctIndex: 2,
            explanation: 'Random coordinate pairs prevent unconscious placement bias.', marks: 1,
          },
        ],
      },
      {
        id: 'em_5_2_pop',
        unitId: 'em_u5',
        code: 'EM5.2',
        title: 'Human Population Growth & Carrying Capacity',
        subtitle: 'Exponential growth, carrying capacity, urban slums & family planning/education policies',
        estimatedMinutes: 13,
        learningObjectives: [
          'Explain how female education, healthcare, contraception, and pensions slow unsustainable birth rates.',
        ],
        keyTerms: [
          { term: 'Carrying Capacity', definition: 'Maximum population size an environment’s food, water, and waste sinks can sustain indefinitely.' },
        ],
        notes: [
          {
            heading: 'Resource Pressure & Sustainable Population Policy',
            summary: 'Both rapid population growth AND rising per-capita consumption in wealthy nations multiply carbon, water, and habitat footprints.',
            points: [
              'Carrying capacity: maximum population an ecosystem’s food, clean water, energy, and waste sinks can sustain indefinitely.',
              'Non-coercive strategies that lower birth rates reliably: girls’ secondary education, maternal/child healthcare (lower infant mortality), voluntary family planning, and state pensions.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_em5_2p', topicId: 'em_5_2_pop', category: 'Evaluation', front: 'Why does expanding secondary education for girls reliably reduce fertility rates?', back: 'Educated women enter careers, marry later, understand family planning, and have healthier lower-mortality children.' },
        ],
        questions: [
          {
            id: 'q_em5_2p', topicId: 'em_5_2_pop', unitId: 'em_u5', difficulty: 'Core',
            question: 'Which policy reduces birth rates most sustainably without coercion?',
            options: ['Expanding girls’ education, maternal healthcare, and voluntary family planning access', 'Cutting hospitals', 'Closing schools', 'Banning farming'], correctIndex: 0,
            explanation: 'Education, healthcare lowering infant mortality, and voluntary contraception reliably reduce fertility.', marks: 1,
          },
        ],
      },
    ],
  },
];
