import { SyllabusUnit } from '../types/study';

export const UNITS_1_TO_3: SyllabusUnit[] = [
  {
    id: 'unit1',
    number: 1,
    title: 'Understanding Business Activity',
    description:
      'Economic problem, added value, business sectors, enterprise, growth measurement, legal structures, and stakeholder objectives.',
    topics: [
      {
        id: '1_1',
        unitId: 'unit1',
        code: '1.1',
        title: 'Business Activity & Added Value',
        subtitle: 'Scarcity, opportunity cost, specialisation, and creating added value',
        estimatedMinutes: 12,
        learningObjectives: [
          'Explain the nature of the economic problem: unlimited wants versus limited resources (scarcity).',
          'Distinguish between needs and wants, and apply opportunity cost to business decisions.',
          'Explain why specialisation and division of labour increase efficiency.',
          'Calculate and evaluate ways a business can increase added value.',
        ],
        keyTerms: [
          {
            term: 'Scarcity',
            definition: 'The lack of sufficient resources (land, labour, capital, enterprise) to fulfil the unlimited wants of consumers.',
          },
          {
            term: 'Opportunity Cost',
            definition: 'The next best alternative forgone when making a choice between competing uses of limited resources.',
          },
          {
            term: 'Added Value',
            definition: 'The difference between the selling price of a product and the cost of bought-in raw materials and components.',
          },
          {
            term: 'Division of Labour',
            definition: 'Splitting the production process into distinct tasks so each worker specialises in one specific job.',
          },
        ],
        notes: [
          {
            heading: 'The Economic Problem & Factors of Production',
            summary:
              'All businesses operate because human wants are unlimited while the four factors of production are scarce. Choosing one project means sacrificing another.',
            points: [
              'Land: natural resources such as farmland, oil, timber, and water.',
              'Labour: physical and mental human effort used in producing goods and services.',
              'Capital: man-made machinery, tools, factories, and IT equipment.',
              'Enterprise: the risk-taking skill of entrepreneurs who combine land, labour, and capital.',
            ],
            examinerTip:
              'In Paper 1 and Paper 2, never define opportunity cost simply as "the cost of something". Always state it is the NEXT BEST alternative given up, and link it to the specific business scenario (e.g., spending $50,000 on delivery vans instead of factory automation).',
          },
          {
            heading: 'Increasing Added Value',
            summary:
              'Added value is not the same as profit — wages, rent, and utilities still must be paid from added value.',
            points: [
              'Increase selling price without raising material costs (branding, superior design, convenience, or after-sales service).',
              'Reduce cost of bought-in materials without sacrificing perceived quality (bulk purchasing or negotiating supplier discounts).',
            ],
            formula: {
              label: 'Added Value Formula',
              expression: 'Added Value = Selling Price − Cost of Bought-in Materials',
              example: 'A bakery buys flour, butter, and packaging for $1.80 per cake and sells it for $9.50. Added value = $7.70.',
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_1_1_1',
            topicId: '1_1',
            category: 'Definition',
            front: 'What is Opportunity Cost?',
            back: 'The next best alternative given up when choosing one option over another due to scarcity.',
          },
          {
            id: 'fc_1_1_2',
            topicId: '1_1',
            category: 'Formula',
            front: 'How is Added Value calculated, and how does it differ from profit?',
            back: 'Added Value = Selling Price − Cost of Bought-in Materials. Profit further deducts labour, rent, and operating overheads.',
          },
          {
            id: 'fc_1_1_3',
            topicId: '1_1',
            category: 'Application',
            front: 'Give two ways a coffee shop can increase added value.',
            back: '1) Offer premium barista branding and comfortable seating to charge a higher price. 2) Source beans in bulk to cut material costs.',
          },
          {
            id: 'fc_1_1_4',
            topicId: '1_1',
            category: 'Evaluation',
            front: 'What is a key drawback of Division of Labour?',
            back: 'Repetitive tasks can cause worker boredom and lower motivation, leading to higher absenteeism or lower product quality.',
          },
        ],
        questions: [
          {
            id: 'q_1_1_1',
            topicId: '1_1',
            unitId: 'unit1',
            difficulty: 'Core',
            question:
              'A furniture maker spends $120 on timber, varnish, and screws to craft a dining chair that sells for $310. Wages and workshop rent cost $95 per chair. What is the added value per chair?',
            options: ['$95', '$190', '$215', '$310'],
            correctIndex: 1,
            explanation:
              'Added value = Selling price ($310) − Cost of bought-in materials ($120) = $190. Wages and rent are internal operating costs deducted to find profit, not added value.',
            marks: 2,
          },
          {
            id: 'q_1_1_2',
            topicId: '1_1',
            unitId: 'unit1',
            difficulty: 'Case Study',
            caseContext:
              'ZaraTech has $80,000 in retained profit. It can either upgrade its assembly robots or launch an online store, but cannot afford both.',
            question:
              'If ZaraTech chooses to launch the online store, what is the opportunity cost?',
            options: [
              '$80,000 spent on website developers',
              'The upgraded assembly robots that were forgone',
              'Lower future online delivery costs',
              'The retained profit balance of $80,000',
            ],
            correctIndex: 1,
            explanation:
              'Opportunity cost is the next best alternative sacrificed when making a choice—here, the benefit of upgrading the assembly robots.',
            marks: 2,
          },
          {
            id: 'q_1_1_3',
            topicId: '1_1',
            unitId: 'unit1',
            difficulty: 'Extended',
            question:
              'Which action is most likely to reduce worker efficiency in a factory using division of labour?',
            options: [
              'Training workers on a single specialised machine',
              'Workers becoming bored from performing identical repetitive tasks',
              'Lower unit training costs for new recruits',
              'Less time wasted switching between tools',
            ],
            correctIndex: 1,
            explanation:
              'While specialisation speeds up output and cuts training time, extreme repetition causes monotony and demotivation, raising errors and absenteeism.',
            marks: 1,
          },
          {
            id: 'q_1_1_4',
            topicId: '1_1',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which factor of production represents the willingness to take financial risks to combine resources?',
            options: ['Capital', 'Labour', 'Enterprise', 'Land'],
            correctIndex: 2,
            explanation:
              'Enterprise is the skill and risk-taking ability of the entrepreneur who organises land, labour, and capital.',
            marks: 1,
          },
        ],
      },
      {
        id: '1_2',
        unitId: 'unit1',
        code: '1.2',
        title: 'Classification of Businesses',
        subtitle: 'Primary, secondary, tertiary sectors, industrialisation & mixed economies',
        estimatedMinutes: 10,
        learningObjectives: [
          'Classify economic activity into primary, secondary, and tertiary sectors.',
          'Explain why the relative importance of business sectors changes over time (de-industrialisation).',
          'Distinguish between the private sector and public sector in a mixed economy.',
        ],
        keyTerms: [
          {
            term: 'Primary Sector',
            definition: 'Businesses that extract raw materials from the earth, sea, or air (e.g., farming, mining, forestry, fishing).',
          },
          {
            term: 'Secondary Sector',
            definition: 'Businesses that manufacture and process raw materials into finished or semi-finished goods (e.g., car assembly, baking, construction).',
          },
          {
            term: 'Tertiary Sector',
            definition: 'Businesses that provide services to consumers and other businesses (e.g., banking, retail, transport, tourism).',
          },
          {
            term: 'De-industrialisation',
            definition: 'A decline in the importance of the secondary (manufacturing) sector in a country alongside growth in the tertiary sector.',
          },
        ],
        notes: [
          {
            heading: 'Economic Sectors & Structural Change',
            summary:
              'As countries develop, employment and GDP shift from primary extraction toward secondary manufacturing, and eventually toward tertiary services.',
            points: [
              'Developing economies rely heavily on primary agriculture and mining.',
              'Newly industrialised countries expand secondary factories due to lower labour costs and export demand.',
              'Developed economies experience de-industrialisation as rising incomes boost demand for leisure, healthcare, and financial services, while manufacturing shifts to lower-cost countries.',
            ],
            comparison: {
              headers: ['Sector', 'Core Activity', 'Examples'],
              rows: [
                ['Private Sector', 'Owned by private individuals; main aim is usually profit', 'Retail chains, local cafes, tech startups'],
                ['Public Sector', 'Owned and controlled by the state; aims to provide essential services', 'State hospitals, public rail, state schools'],
              ],
            },
          },
          {
            heading: 'Privatisation vs Nationalisation',
            summary:
              'Governments periodically shift industries between public and private ownership depending on fiscal pressures and public service goals.',
            points: [
              'Privatisation (selling state firms to private investors): raises government revenue, encourages competition and cost efficiency, but may raise prices or cut unprofitable rural routes.',
              'Nationalisation (taking private firms into state ownership): protects essential jobs or natural monopolies, though tax-funded subsidies may reduce efficiency incentives.',
            ],
            examinerTip:
              'In exam questions asking why a country’s manufacturing share fell, link BOTH falling domestic factory competitiveness (cheaper overseas production) AND rising consumer spending on tertiary services as incomes grow.',
          },
        ],
        flashcards: [
          {
            id: 'fc_1_2_1',
            topicId: '1_2',
            category: 'Definition',
            front: 'Give two reasons why de-industrialisation occurs in developed economies.',
            back: '1) Rising consumer incomes shift spending toward services (travel, dining, finance). 2) Foreign manufacturers produce goods more cheaply.',
          },
          {
            id: 'fc_1_2_2',
            topicId: '1_2',
            category: 'Application',
            front: 'A timber company cuts down trees, saws them into planks, and delivers them to builders. Which sectors are involved?',
            back: 'Primary (logging), Secondary (sawmill processing), and Tertiary (freight transport service).',
          },
          {
            id: 'fc_1_2_3',
            topicId: '1_2',
            category: 'Definition',
            front: 'What is a mixed economy?',
            back: 'An economy that has both a private sector (privately owned firms) and a public sector (state-owned enterprises and services).',
          },
          {
            id: 'fc_1_2_4',
            topicId: '1_2',
            category: 'Evaluation',
            front: 'Why might a government privatise a state-owned airline?',
            back: 'To raise government revenue from the sale and encourage private competition, efficiency, and lower fares.',
          },
        ],
        questions: [
          {
            id: 'q_1_2_1',
            topicId: '1_2',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which business operates strictly in the secondary sector?',
            options: [
              'An iron ore mining company',
              'A commercial bank offering business loans',
              'A biscuit factory baking packaged snacks',
              'A deep-sea fishing fleet',
            ],
            correctIndex: 2,
            explanation:
              'Manufacturing raw ingredients into packaged biscuits is secondary sector processing. Mining and fishing are primary; banking is tertiary.',
            marks: 1,
          },
          {
            id: 'q_1_2_2',
            topicId: '1_2',
            unitId: 'unit1',
            difficulty: 'Extended',
            question: 'What is a common cause of rapid growth in a country’s tertiary sector?',
            options: [
              'Depletion of all local mineral reserves',
              'Higher household incomes increasing demand for tourism, banking, and education',
              'Government bans on retail stores',
              'Falling literacy rates across the workforce',
            ],
            correctIndex: 1,
            explanation:
              'As real incomes rise, consumers spend a larger proportion of income on services rather than basic primary or manufactured goods.',
            marks: 1,
          },
          {
            id: 'q_1_2_3',
            topicId: '1_2',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'What is the primary objective of most public sector organisations?',
            options: [
              'Maximising dividend payouts to private shareholders',
              'Providing essential public services regardless of profitability',
              'Eliminating all private sector competitors',
              'Expanding aggressively into luxury retail',
            ],
            correctIndex: 1,
            explanation:
              'Public sector organisations are state-funded and focus on accessible essential services such as healthcare, policing, and infrastructure.',
            marks: 1,
          },
          {
            id: 'q_1_2_4',
            topicId: '1_2',
            unitId: 'unit1',
            difficulty: 'Case Study',
            caseContext:
              'Country X used to earn 45% of GDP from steel and textiles. Today, 72% of workers are in IT consulting, logistics, and hospitality.',
            question: 'What economic trend has Country X experienced?',
            options: ['Nationalisation', 'De-industrialisation', 'Backward vertical integration', 'Capital intensive decline'],
            correctIndex: 1,
            explanation:
              'A shift away from manufacturing (secondary sector) toward service industries (tertiary sector) is known as de-industrialisation.',
            marks: 2,
          },
        ],
      },
      {
        id: '1_3',
        unitId: 'unit1',
        code: '1.3',
        title: 'Enterprise, Business Growth & Size',
        subtitle: 'Entrepreneur characteristics, business plans, measuring size, growth & failure',
        estimatedMinutes: 14,
        learningObjectives: [
          'Identify characteristics of successful entrepreneurs and contents of a business plan.',
          'Evaluate methods of measuring business size and their limitations.',
          'Distinguish between internal (organic) growth and external growth (mergers & takeovers).',
          'Explain why some businesses remain small and why startups fail.',
        ],
        keyTerms: [
          {
            term: 'Business Plan',
            definition: 'A document detailing the business objectives, marketing strategy, operations, and financial forecasts to guide owners and secure finance.',
          },
          {
            term: 'Capital Employed',
            definition: 'Total value of long-term capital invested in the business (non-current liabilities + shareholders’ equity).',
          },
          {
            term: 'Horizontal Integration',
            definition: 'Merging with or taking over another business in the same industry and at the same stage of production.',
          },
          {
            term: 'Conglomerate Integration',
            definition: 'Combining with a business in a completely unrelated industry to spread risk.',
          },
        ],
        notes: [
          {
            heading: 'Measuring Business Size & Why Limitations Matter',
            summary:
              'There is no single perfect measure of business size. Always compare at least two measures in exam questions.',
            points: [
              'Number of employees: easy to calculate, but capital-intensive automated factories look small.',
              'Value of output / sales revenue: useful within the same industry, but high-price luxury items distort comparisons with high-volume cheap items.',
              'Capital employed: reflects machinery/investment, but labour-intensive service firms (e.g., law firms) have low capital employed.',
              'Note: Profit is NOT a valid measure of business size — a large firm can make a loss in a recession.',
            ],
          },
          {
            heading: 'Types of Integration & Why Businesses Fail',
            summary:
              'External growth is rapid via mergers or takeovers, while organic growth reinvests profits into new branches or products.',
            comparison: {
              headers: ['Integration Type', 'Definition', 'Strategic Benefit'],
              rows: [
                ['Horizontal', 'Same stage, same industry (e.g., two airlines)', 'Eliminates a rival and gains economies of scale'],
                ['Forward Vertical', 'Moves closer to customer (manufacturer buys retailer)', 'Secures guaranteed retail outlets and higher margins'],
                ['Backward Vertical', 'Moves toward raw materials (bakery buys wheat farm)', 'Secures reliable supply and controls input quality'],
              ],
            },
            examinerTip:
              'Examiners frequently ask why a business fails despite making a profit: the #1 reason is poor cash flow (running out of liquid cash due to slow customer payments or overtrading), followed by poor management and failure to adapt to market changes.',
          },
        ],
        flashcards: [
          {
            id: 'fc_1_3_1',
            topicId: '1_3',
            category: 'Evaluation',
            front: 'Why is Profit NOT a reliable measure of business size?',
            back: 'Profit depends on efficiency and market demand; a giant corporation can temporarily suffer a loss while a small niche firm earns high profit margins.',
          },
          {
            id: 'fc_1_3_2',
            topicId: '1_3',
            category: 'Definition',
            front: 'What is Backward Vertical Integration?',
            back: 'When a business merges with or takes over a supplier at an earlier stage of production in the same industry (e.g., a car maker buying a tyre factory).',
          },
          {
            id: 'fc_1_3_3',
            topicId: '1_3',
            category: 'Application',
            front: 'Why do governments support new business startups?',
            back: 'Startups create jobs, boost competition and innovation, increase GDP/output, and can grow into major exporters.',
          },
          {
            id: 'fc_1_3_4',
            topicId: '1_3',
            category: 'Evaluation',
            front: 'Give three reasons why a business may deliberately choose to remain small.',
            back: 'Personalised customer service, owner wants to retain full control without extra stress, or operating in a small niche market.',
          },
        ],
        questions: [
          {
            id: 'q_1_3_1',
            topicId: '1_3',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which metric is NOT considered a valid measure of business size in IGCSE Business Studies?',
            options: ['Number of employees', 'Capital employed', 'Annual net profit', 'Value of annual sales'],
            correctIndex: 2,
            explanation:
              'Net profit measures financial performance/efficiency rather than physical or economic scale.',
            marks: 1,
          },
          {
            id: 'q_1_3_2',
            topicId: '1_3',
            unitId: 'unit1',
            difficulty: 'Case Study',
            caseContext:
              'FreshRoast, a coffee bean roaster, acquires a chain of 35 high-street coffee shops.',
            question: 'Which type of external growth is this?',
            options: [
              'Horizontal integration',
              'Forward vertical integration',
              'Backward vertical integration',
              'Conglomerate integration',
            ],
            correctIndex: 1,
            explanation:
              'Moving closer to the final consumer (roaster acquiring retail cafes) is forward vertical integration.',
            marks: 2,
          },
          {
            id: 'q_1_3_3',
            topicId: '1_3',
            unitId: 'unit1',
            difficulty: 'Extended',
            question: 'Why does a business plan help a startup secure a bank loan?',
            options: [
              'It legally guarantees the business will never fail',
              'It shows cash-flow forecasts and market research proving repayment ability',
              'It eliminates the need for any collateral',
              'It allows the bank to take over daily operations',
            ],
            correctIndex: 1,
            explanation:
              'Lenders examine business plans for realistic revenue projections, cash-flow forecasts, and market demand before lending.',
            marks: 2,
          },
          {
            id: 'q_1_3_4',
            topicId: '1_3',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which is a common risk of rapid external growth through mergers?',
            options: [
              'Guaranteed reduction in unit costs immediately',
              'Culture clashes and communication breakdowns between merged firms',
              'Zero legal or redundancy fees',
              'Complete elimination of all market competitors',
            ],
            correctIndex: 1,
            explanation:
              'Merged businesses often struggle with conflicting management styles, duplicated roles, and communication diseconomies of scale.',
            marks: 1,
          },
        ],
      },
      {
        id: '1_4',
        unitId: 'unit1',
        code: '1.4',
        title: 'Types of Business Organisation',
        subtitle: 'Sole traders, partnerships, Ltd, PLC, franchises, and joint ventures',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare sole traders, partnerships, private limited companies (Ltd), and public limited companies (PLC).',
          'Explain limited vs unlimited liability and separate legal identity.',
          'Evaluate franchises and joint ventures as expansion strategies.',
        ],
        keyTerms: [
          {
            term: 'Unlimited Liability',
            definition: 'Owners are personally responsible for all business debts; personal assets such as their home or savings may be seized.',
          },
          {
            term: 'Limited Liability',
            definition: 'Shareholders can only lose the capital they invested in the company; personal assets are protected.',
          },
          {
            term: 'Franchise',
            definition: 'A legal agreement allowing a franchisee to trade under the established brand name and business model of a franchisor in return for fees and royalties.',
          },
          {
            term: 'Joint Venture',
            definition: 'Two or more businesses agreeing to start a new project together, sharing capital, risks, and profits.',
          },
        ],
        notes: [
          {
            heading: 'Unincorporated vs Incorporated Businesses',
            summary:
              'The critical distinction in legal structure is whether the business has a separate legal identity (incorporated) or not (unincorporated).',
            points: [
              'Sole Trader & Partnership (Unincorporated): Quick and cheap to set up, owner keeps control, but faces unlimited liability and lack of continuity if an owner dies.',
              'Private Limited Company (Ltd): Incorporated with limited liability; shares sold privately only with existing shareholders’ agreement—protects family control.',
              'Public Limited Company (PLC): Shares traded freely on a stock exchange; raises huge capital for global expansion, but faces risk of hostile takeover and strict disclosure rules.',
            ],
            comparison: {
              headers: ['Feature', 'Private Limited (Ltd)', 'Public Limited (PLC)'],
              rows: [
                ['Share Sales', 'Sold privately to invited investors/family', 'Sold to the general public on a stock exchange'],
                ['Capital Raised', 'Moderate', 'Very large sums available'],
                ['Takeover Risk', 'Low (shareholders must agree transfers)', 'High (anyone can buy majority shares)'],
              ],
            },
          },
          {
            heading: 'Franchising & Joint Ventures Explained',
            summary:
              'Both models allow growth without building every capability from scratch, but differ in risk and control.',
            points: [
              'For the Franchisor: rapid expansion using franchisee capital plus royalty income, though one bad franchisee can damage the whole brand reputation.',
              'For the Franchisee: lower risk, national marketing, and training included, but ongoing royalties and zero freedom to alter menu or pricing.',
              'Joint Ventures: ideal for entering unfamiliar foreign markets because partners share capital cost and local regulatory/cultural knowledge.',
            ],
            examinerTip:
              'Never write that a franchise is a "type of legal ownership" on its own — franchisees still operate as sole traders, partnerships, or Ltds under a franchise licence.',
          },
        ],
        flashcards: [
          {
            id: 'fc_1_4_1',
            topicId: '1_4',
            category: 'Definition',
            front: 'What does "incorporated business" mean?',
            back: 'A business with a separate legal identity from its owners (e.g., Ltd or PLC). It can sue, be sued, and continues even if shareholders change.',
          },
          {
            id: 'fc_1_4_2',
            topicId: '1_4',
            category: 'Evaluation',
            front: 'What is a disadvantage for a franchisee buying a famous fast-food franchise?',
            back: 'High upfront licence fee plus ongoing royalties on sales, and strict rules on menu, pricing, and suppliers.',
          },
          {
            id: 'fc_1_4_3',
            topicId: '1_4',
            category: 'Application',
            front: 'Why might a growing Ltd convert into a PLC?',
            back: 'To raise huge amounts of permanent share capital on the stock market to fund international expansion without taking on bank debt.',
          },
          {
            id: 'fc_1_4_4',
            topicId: '1_4',
            category: 'Definition',
            front: 'How does a Joint Venture differ from a merger?',
            back: 'In a joint venture, the parent companies remain separate independent businesses and only collaborate on one specific shared project.',
          },
        ],
        questions: [
          {
            id: 'q_1_4_1',
            topicId: '1_4',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which legal structure protects owners with limited liability while preventing shares from being sold to the general public?',
            options: ['Sole trader', 'Partnership', 'Private limited company (Ltd)', 'Public limited company (PLC)'],
            correctIndex: 2,
            explanation:
              'A Private Limited Company (Ltd) grants limited liability and restricts share sales to invited individuals approved by existing shareholders.',
            marks: 1,
          },
          {
            id: 'q_1_4_2',
            topicId: '1_4',
            unitId: 'unit1',
            difficulty: 'Extended',
            question: 'What is a major risk when a Private Limited Company converts into a Public Limited Company (PLC)?',
            options: [
              'Directors gain unlimited liability',
              'The original founders could lose control through a takeover on the stock exchange',
              'The business loses its separate legal identity',
              'It can no longer sign contracts in its own name',
            ],
            correctIndex: 1,
            explanation:
              'Because PLC shares are traded publicly, external investors can buy over 50% of shares and take control away from founders.',
            marks: 2,
          },
          {
            id: 'q_1_4_3',
            topicId: '1_4',
            unitId: 'unit1',
            difficulty: 'Case Study',
            caseContext:
              'Elena wants to open a bakery with minimal risk of failure and immediate brand recognition, even though she has limited business experience.',
            question: 'Which option best suits Elena’s goal?',
            options: [
              'Starting an independent sole trader shop from scratch',
              'Becoming a franchisee of an established bakery brand',
              'Listing on the national stock exchange as a PLC',
              'Setting up a public corporation',
            ],
            correctIndex: 1,
            explanation:
              'A franchise provides an established brand, training, and proven suppliers, reducing startup failure risk for a new owner.',
            marks: 2,
          },
          {
            id: 'q_1_4_4',
            topicId: '1_4',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Why do two international firms often form a Joint Venture when entering a new country?',
            options: [
              'To gain unlimited liability',
              'To share local market knowledge, costs, and investment risk',
              'To avoid paying any corporate taxes',
              'To dissolve both parent companies permanently',
            ],
            correctIndex: 1,
            explanation:
              'Joint ventures allow a foreign company to partner with a local firm to share capital costs, risks, and local regulatory/cultural expertise.',
            marks: 1,
          },
        ],
      },
      {
        id: '1_5',
        unitId: 'unit1',
        code: '1.5',
        title: 'Business & Stakeholder Objectives',
        subtitle: 'Profit, growth, survival, social enterprise, and stakeholder conflicts',
        estimatedMinutes: 12,
        learningObjectives: [
          'Explain why businesses set objectives and how objectives change over time.',
          'Compare private sector, public sector, and social enterprise objectives.',
          'Identify internal and external stakeholders and analyse conflicts between their objectives.',
        ],
        keyTerms: [
          {
            term: 'Stakeholder',
            definition: 'Any individual or group with a direct interest in the performance and activities of a business (e.g., employees, customers, shareholders, local community).',
          },
          {
            term: 'Social Enterprise',
            definition: 'A business with social or environmental objectives that reinvests most of its surplus/profits into achieving its mission.',
          },
          {
            term: 'Market Share',
            definition: 'The percentage of total market sales held by one business or brand.',
          },
        ],
        notes: [
          {
            heading: 'How Objectives Evolve & Stakeholder Conflicts',
            summary:
              'Business objectives are not static: a new startup prioritises survival, while an established firm targets profit maximisation or market share growth.',
            points: [
              'Survival: crucial during startup launch or economic recession.',
              'Profit & Return on Capital: rewards shareholders and funds reinvestment.',
              'Growth & Market Share: unlocks economies of scale and pricing power.',
              'Stakeholder conflict example: Shareholders want higher dividends (cost cutting), whereas workers want higher wages and job security, and the local community wants zero factory pollution.',
            ],
            examinerTip:
              'Whenever an exam question mentions a business decision (like automating a factory or raising prices), explain how it helps one stakeholder group while harming another — that earns top Analysis (AO3) marks.',
          },
          {
            heading: 'Comparing Private, Public & Social Enterprise Objectives',
            summary:
              'Different types of organisations balance financial return, community service, and social impact in distinct ways.',
            comparison: {
              headers: ['Organisation Type', 'Primary Objective', 'Use of Surplus / Profit'],
              rows: [
                ['Private Sector Firm', 'Survival, profit, growth, market share', 'Dividends to owners/shareholders & retained profit'],
                ['Public Sector Corp', 'Affordable universal access, job protection, social welfare', 'Reinvested in service quality or returned to Treasury'],
                ['Social Enterprise', 'Triple bottom line: social, environmental, and financial goals', 'Majority reinvested directly into the community or mission'],
              ],
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_1_5_1',
            topicId: '1_5',
            category: 'Application',
            front: 'Why might a firm accept lower short-term profits to increase market share?',
            back: 'Cutting prices or boosting marketing builds a loyal customer base and economies of scale, leading to larger long-term profits.',
          },
          {
            id: 'fc_1_5_2',
            topicId: '1_5',
            category: 'Definition',
            front: 'List 3 internal stakeholders and 3 external stakeholders.',
            back: 'Internal: Owners/shareholders, managers, employees. External: Customers, suppliers, banks/lenders, government, local community.',
          },
          {
            id: 'fc_1_5_3',
            topicId: '1_5',
            category: 'Evaluation',
            front: 'What conflict arises if a factory stays open 24/7 to meet customer orders?',
            back: 'Customers get faster delivery and shareholders earn higher profit, but local residents suffer noise/traffic and workers face fatigue.',
          },
          {
            id: 'fc_1_5_4',
            topicId: '1_5',
            category: 'Application',
            front: 'How can business objectives change as a startup matures over 5 years?',
            back: 'A startup initially prioritises survival and breaking even, then shifts toward profit maximisation, market share growth, and international expansion.',
          },
        ],
        questions: [
          {
            id: 'q_1_5_1',
            topicId: '1_5',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which objective is most urgent for a newly opened restaurant during a severe economic recession?',
            options: ['Becoming a multinational PLC', 'Business survival', 'Maximising charitable donations', 'Paying record shareholder dividends'],
            correctIndex: 1,
            explanation:
              'During recessions or the early startup phase, generating enough cash to cover bills and survive takes priority over expansion or dividends.',
            marks: 1,
          },
          {
            id: 'q_1_5_2',
            topicId: '1_5',
            unitId: 'unit1',
            difficulty: 'Extended',
            question: 'Which pair shows a typical conflict between two stakeholder groups?',
            options: [
              'Customers wanting lower prices vs shareholders wanting higher profit margins',
              'Suppliers wanting prompt payment vs banks wanting lower interest rates',
              'Managers wanting business growth vs owners wanting higher sales revenue',
              'Government wanting higher tax revenue vs customers wanting safer products',
            ],
            correctIndex: 0,
            explanation:
              'Lower prices satisfy customers but reduce profit margins per unit, potentially reducing dividends for shareholders.',
            marks: 2,
          },
          {
            id: 'q_1_5_3',
            topicId: '1_5',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'How does a social enterprise differ from a standard private sector company?',
            options: [
              'It is always owned by the government',
              'It cannot earn any revenue from selling products',
              'It prioritises social or environmental goals and reinvests most surplus into that mission',
              'It never employs paid staff',
            ],
            correctIndex: 2,
            explanation:
              'Social enterprises trade commercially to generate surplus, then reinvest most of it into social or environmental missions rather than private dividends.',
            marks: 1,
          },
          {
            id: 'q_1_5_4',
            topicId: '1_5',
            unitId: 'unit1',
            difficulty: 'Core',
            question: 'Which stakeholder group is primarily concerned with receiving timely interest and loan repayments?',
            options: ['Customers', 'Banks and lenders', 'Local residents', 'Competitors'],
            correctIndex: 1,
            explanation:
              'Lenders/banks monitor liquidity and gearing to ensure the business can meet interest payments and repay borrowed capital.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'unit2',
    number: 2,
    title: 'People in Business',
    description:
      'Motivation theories, organisational structures, leadership styles, recruitment, training, and effective communication.',
    topics: [
      {
        id: '2_1',
        unitId: 'unit2',
        code: '2.1',
        title: 'Motivating Employees',
        subtitle: 'Taylor, Maslow, Herzberg, financial & non-financial rewards',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain why well-motivated employees increase productivity and lower labour turnover.',
          'Apply Taylor’s Scientific Management, Maslow’s Hierarchy of Needs, and Herzberg’s Two-Factor Theory.',
          'Evaluate financial rewards (piece rate, commission, bonus, profit sharing) vs non-financial methods (job enrichment, job rotation, teamworking).',
        ],
        keyTerms: [
          {
            term: 'Maslow’s Hierarchy of Needs',
            definition: 'Five-level pyramid of human needs (physiological, safety, social, esteem, self-actualisation); lower needs must be met before higher needs motivate.',
          },
          {
            term: 'Herzberg’s Hygiene Factors',
            definition: 'Workplace conditions (pay, job security, working environment) that do not motivate on their own, but cause dissatisfaction if inadequate.',
          },
          {
            term: 'Job Enrichment',
            definition: 'Adding more challenging, responsible, and meaningful tasks to a role (Herzberg motivator) to increase satisfaction.',
          },
          {
            term: 'Job Rotation',
            definition: 'Swapping workers regularly between different tasks of similar skill level to reduce boredom.',
          },
        ],
        notes: [
          {
            heading: 'Motivation Theorists: Taylor, Maslow & Herzberg',
            summary:
              'Cambridge exams frequently test whether you can match a workplace problem to the right theorist and recommend practical fixes.',
            comparison: {
              headers: ['Theorist', 'Core Idea', 'Workplace Example'],
              rows: [
                ['F.W. Taylor', 'Workers are motivated mainly by money', 'Piece-rate pay per unit assembled'],
                ['Abraham Maslow', 'Workers climb 5 tiers from basic pay up to self-actualisation', 'Safety contracts -> Team projects -> Promotion & creative freedom'],
                ['Frederick Herzberg', 'Hygiene factors prevent dissatisfaction; Motivators create satisfaction', 'Fair salary (hygiene) + Responsibility & recognition (motivator)'],
              ],
            },
            examinerTip:
              'Do NOT confuse Job Enlargement (more tasks at the SAME level) with Job Enrichment (more complex, responsible tasks that require extra training and satisfy Herzberg’s motivators).',
          },
          {
            heading: 'Financial vs Non-Financial Rewards in Practice',
            summary:
              'Selecting the right incentive depends on whether output is easy to measure individually, whether teamwork matters, and the business’s cash budget.',
            points: [
              'Time rate (hourly/monthly): predictable pay for staff when quality matters more than speed, though provides no incentive for extra effort without bonuses.',
              'Piece rate & Commission: drives high individual output/sales, but risks rushed low-quality work or aggressive selling.',
              'Fringe benefits (health insurance, staff discounts, company car) & Profit sharing: boost loyalty and reduce costly staff turnover.',
              'Non-financial methods (teamworking, training, delegation, job enrichment): build long-term intrinsic motivation without permanently inflating wage bills.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_2_1_1',
            topicId: '2_1',
            category: 'Definition',
            front: 'What is the difference between Hygiene Factors and Motivators in Herzberg’s theory?',
            back: 'Hygiene factors (pay, conditions, supervision) prevent dissatisfaction if good, while Motivators (achievement, recognition, responsibility) actively drive high performance.',
          },
          {
            id: 'fc_2_1_2',
            topicId: '2_1',
            category: 'Evaluation',
            front: 'What is a major risk of using piece-rate pay?',
            back: 'Workers may rush output to earn more, causing lower quality and higher wastage unless strict quality checks exist.',
          },
          {
            id: 'fc_2_1_3',
            topicId: '2_1',
            category: 'Application',
            front: 'Which level of Maslow’s hierarchy does teamwork satisfy?',
            back: 'Social (love and belonging) needs — feeling accepted as part of a group.',
          },
          {
            id: 'fc_2_1_4',
            topicId: '2_1',
            category: 'Evaluation',
            front: 'Why might profit sharing motivate employees better than a fixed annual salary?',
            back: 'It links employee rewards directly to overall company success, encouraging teamwork and cost-consciousness.',
          },
        ],
        questions: [
          {
            id: 'q_2_1_1',
            topicId: '2_1',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'According to Herzberg, which of the following is a Hygiene Factor rather than a Motivator?',
            options: ['Recognition for good work', 'Company pay and working conditions', 'Opportunity for promotion', 'Increased responsibility'],
            correctIndex: 1,
            explanation:
              'Pay, working conditions, and company policies are hygiene factors: poor conditions cause dissatisfaction, but improving them alone does not create lasting motivation.',
            marks: 1,
          },
          {
            id: 'q_2_1_2',
            topicId: '2_1',
            unitId: 'unit2',
            difficulty: 'Case Study',
            caseContext:
              'Assembly line staff at TechBox perform the exact same screwing task 8 hours a day and complain of boredom.',
            question: 'Which non-financial method directly tackles boredom without requiring expensive retraining?',
            options: ['Piece rate', 'Job rotation', 'Commission', 'Delayering'],
            correctIndex: 1,
            explanation:
              'Job rotation switches workers across different tasks of similar skill level, reducing monotony and making absences easier to cover.',
            marks: 2,
          },
          {
            id: 'q_2_1_3',
            topicId: '2_1',
            unitId: 'unit2',
            difficulty: 'Extended',
            question: 'Which motivation theory directly supports paying factory workers $2 for every shirt sewn?',
            options: ['Maslow’s self-actualisation', 'Taylor’s scientific management', 'Herzberg’s job enrichment', 'Democratic leadership'],
            correctIndex: 1,
            explanation:
              'F.W. Taylor argued workers are motivated primarily by financial reward linked to physical output (piece rate).',
            marks: 1,
          },
          {
            id: 'q_2_1_4',
            topicId: '2_1',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Which reward method is most suitable for car sales executives?',
            options: ['Piece rate', 'Commission plus base salary', 'Time rate only', 'Job rotation'],
            correctIndex: 1,
            explanation:
              'Commission pays a percentage of each sale value, motivating sales staff to close deals while a base salary gives basic income security.',
            marks: 1,
          },
        ],
      },
      {
        id: '2_2',
        unitId: 'unit2',
        code: '2.2',
        title: 'Organisation & Management',
        subtitle: 'Org charts, span of control, delayering, leadership styles & trade unions',
        estimatedMinutes: 14,
        learningObjectives: [
          'Draw and interpret organisational charts, chain of command, and span of control.',
          'Evaluate delayering (flat vs tall structures) and centralisation vs decentralisation.',
          'Compare autocratic, democratic, and laissez-faire leadership styles.',
          'Explain the role of trade unions in protecting worker interests.',
        ],
        keyTerms: [
          {
            term: 'Chain of Command',
            definition: 'The line of authority through which instructions are passed down from top management to lower levels.',
          },
          {
            term: 'Span of Control',
            definition: 'The number of subordinates reporting directly to a single manager.',
          },
          {
            term: 'Delayering',
            definition: 'Removing one or more layers of middle management to create a flatter organisational hierarchy.',
          },
          {
            term: 'Delegation',
            definition: 'Giving a subordinate the authority to perform a specific task, while the manager retains ultimate responsibility.',
          },
        ],
        notes: [
          {
            heading: 'Tall vs Flat Hierarchies & Leadership Styles',
            summary:
              'A short chain of command (flat structure) speeds up communication and empowers staff, whereas a wide span of control can overload managers if staff are unskilled.',
            comparison: {
              headers: ['Leadership Style', 'Decision Approach', 'Best Used When'],
              rows: [
                ['Autocratic', 'Manager makes all decisions alone and issues orders', 'Emergency crisis or with unskilled/new workers'],
                ['Democratic', 'Manager consults workers and values their input', 'Skilled, experienced teams needing motivation & ideas'],
                ['Laissez-faire', 'Broad objectives set; employees decide how to work', 'Highly creative R&D, software, or design teams'],
              ],
            },
          },
          {
            heading: 'Centralisation vs Decentralisation & Trade Unions',
            summary:
              'Choosing how much power to keep at head office affects speed of local responsiveness, consistency, and employee motivation.',
            points: [
              'Centralised organisations keep key budgets and decisions at head office — ensuring uniform brand standards and bulk-buying control, though slow to adapt locally.',
              'Decentralised organisations empower branch managers — boosting local agility and manager motivation, though risking inconsistent decisions or duplicated costs.',
              'Trade Unions protect employees via collective bargaining over pay, safety, and hours; strong union cooperation can also streamline management consultation.',
            ],
            examinerTip:
              'When sketching or describing an org chart, link a narrow span of control to close supervision (tall hierarchy, slower messages) and a wide span of control to greater delegation (flat hierarchy, faster messages).',
          },
        ],
        flashcards: [
          {
            id: 'fc_2_2_1',
            topicId: '2_2',
            category: 'Definition',
            front: 'What happens to Span of Control when a business delayers?',
            back: 'The chain of command becomes shorter (fewer layers), and the remaining managers usually have a wider span of control.',
          },
          {
            id: 'fc_2_2_2',
            topicId: '2_2',
            category: 'Evaluation',
            front: 'Why might a manager be reluctant to delegate important tasks?',
            back: 'Fear that the subordinate might make mistakes, since the manager remains ultimately accountable for the final outcome.',
          },
          {
            id: 'fc_2_2_3',
            topicId: '2_2',
            category: 'Application',
            front: 'What is a key benefit of Decentralisation for a retail chain?',
            back: 'Local store managers can respond quickly to local customer tastes without waiting for head office approval.',
          },
          {
            id: 'fc_2_2_4',
            topicId: '2_2',
            category: 'Definition',
            front: 'What is the main role of a Trade Union?',
            back: 'An employee group that negotiates collectively with employers for better pay, safer working conditions, and fair treatment.',
          },
        ],
        questions: [
          {
            id: 'q_2_2_1',
            topicId: '2_2',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'If a retail supervisor directly manages 9 shop assistants, what is the supervisor’s span of control?',
            options: ['1', '3', '9', '10'],
            correctIndex: 2,
            explanation: 'Span of control equals the exact number of subordinates reporting directly to a manager (9).',
            marks: 1,
          },
          {
            id: 'q_2_2_2',
            topicId: '2_2',
            unitId: 'unit2',
            difficulty: 'Extended',
            question: 'Which outcome is a disadvantage of delayering a large company?',
            options: [
              'Communication becomes slower between CEO and shop floor',
              'Fewer promotion opportunities and heavier workloads for remaining managers',
              'Management salary costs increase dramatically',
              'The chain of command becomes much longer',
            ],
            correctIndex: 1,
            explanation:
              'Removing middle management lowers salary costs and speeds up communication, but leaves wider spans of control and fewer promotion steps.',
            marks: 2,
          },
          {
            id: 'q_2_2_3',
            topicId: '2_2',
            unitId: 'unit2',
            difficulty: 'Case Study',
            caseContext:
              'A chemical plant suffers a sudden toxic leak and evacuation must happen within 60 seconds.',
            question: 'Which leadership style is most appropriate during this emergency?',
            options: ['Laissez-faire', 'Democratic', 'Autocratic', 'Consultative'],
            correctIndex: 2,
            explanation:
              'In urgent safety emergencies, instant clear instructions without lengthy consultation are essential—requiring autocratic leadership.',
            marks: 2,
          },
          {
            id: 'q_2_2_4',
            topicId: '2_2',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Which statement about delegation is true?',
            options: [
              'The manager passes both authority and final blame to the subordinate',
              'The manager gives authority for the task but retains ultimate responsibility',
              'Delegation reduces employee motivation',
              'Delegation increases the number of hierarchy layers',
            ],
            correctIndex: 1,
            explanation:
              'Managers delegate authority to carry out work, freeing up their own time and motivating staff, but remain accountable for results.',
            marks: 1,
          },
        ],
      },
      {
        id: '2_3',
        unitId: 'unit2',
        code: '2.3',
        title: 'Recruitment, Selection & Training',
        subtitle: 'Job descriptions, person specifications, internal vs external, training & redundancy',
        estimatedMinutes: 14,
        learningObjectives: [
          'Explain the stages of the recruitment and selection process.',
          'Distinguish between a job description and a person specification.',
          'Compare internal vs external recruitment and on-the-job vs off-the-job training.',
          'Distinguish between dismissal and redundancy (retrenchment) and explain legal employment controls.',
        ],
        keyTerms: [
          {
            term: 'Job Description',
            definition: 'Outlines the responsibilities, duties, reporting line, and conditions of a specific job role.',
          },
          {
            term: 'Person Specification',
            definition: 'Outlines the qualifications, skills, experience, and personal qualities required from the ideal candidate.',
          },
          {
            term: 'Induction Training',
            definition: 'Training given to a new employee on arrival to introduce company layout, health & safety rules, and colleagues.',
          },
          {
            term: 'Redundancy',
            definition: 'When a job role is no longer needed by the business (e.g., due to automation or falling sales), not because of worker misconduct.',
          },
        ],
        notes: [
          {
            heading: 'Recruitment, Training & Workforce Reduction',
            summary:
              'Hiring the right person reduces costly turnover, while effective training bridges skill gaps and improves quality.',
            comparison: {
              headers: ['Method', 'Advantages', 'Disadvantages'],
              rows: [
                ['Internal Recruitment', 'Cheap, fast, motivates staff with promotion prospects', 'No fresh outside ideas; leaves another internal vacancy'],
                ['External Recruitment', 'Brings new skills, wider talent pool, fresh ideas', 'Higher advertising/interview costs; longer induction'],
                ['On-the-Job Training', 'Low cost, productive immediately, tailored to company equipment', 'Trainer slows down; bad habits may be passed on'],
                ['Off-the-Job Training', 'Expert trainers, recognised qualifications, no workplace distractions', 'Expensive course fees; lost output while away'],
              ],
            },
          },
          {
            heading: 'Full-Time vs Part-Time & Legal Controls Over Employment',
            summary:
              'Workforce planning balances flexible staffing costs against employee commitment, while employment laws enforce minimum standards.',
            points: [
              'Part-time / flexible contracts let retailers match peak trading hours and retain skilled staff needing flexible schedules, though communication and training costs per hour rise.',
              'Legal controls cover minimum wage, health & safety equipment, maximum working hours, and anti-discrimination rules (age, gender, race, disability).',
              'Unfair dismissal protection means employers must follow clear written warnings and disciplinary procedures before dismissing an employee.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_2_3_1',
            topicId: '2_3',
            category: 'Definition',
            front: 'Job Description vs Person Specification — what is the difference?',
            back: 'Job Description describes the JOB (duties, hours, title); Person Specification describes the PERSON needed (qualifications, experience, traits).',
          },
          {
            id: 'fc_2_3_2',
            topicId: '2_3',
            category: 'Definition',
            front: 'Dismissal vs Redundancy — how do they differ?',
            back: 'Dismissal is terminating a worker for misconduct or poor performance; Redundancy is when the job itself no longer exists.',
          },
          {
            id: 'fc_2_3_3',
            topicId: '2_3',
            category: 'Application',
            front: 'Why is part-time employment popular with retail stores?',
            back: 'Stores can schedule extra staff strictly during peak weekend or evening hours, cutting idle wage costs.',
          },
          {
            id: 'fc_2_3_4',
            topicId: '2_3',
            category: 'Evaluation',
            front: 'Why might a firm hesitate to pay for expensive off-the-job training?',
            back: 'Employees may gain portable qualifications and leave for a rival firm, wasting the training investment.',
          },
        ],
        questions: [
          {
            id: 'q_2_3_1',
            topicId: '2_3',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Which document lists the minimum qualifications and years of experience required for a job?',
            options: ['Job advertisement', 'Person specification', 'Job description', 'Employment contract'],
            correctIndex: 1,
            explanation:
              'A person specification states the essential and desirable qualifications, skills, and experience of the applicant.',
            marks: 1,
          },
          {
            id: 'q_2_3_2',
            topicId: '2_3',
            unitId: 'unit2',
            difficulty: 'Extended',
            question: 'Which statement accurately describes induction training?',
            options: [
              'Training sent off-site after 5 years of service',
              'Introductory training helping new hires settle into workplace procedures and safety',
              'Training only given to employees facing redundancy',
              'A type of external recruitment interview',
            ],
            correctIndex: 1,
            explanation:
              'Induction training familiarises new employees with company policies, health and safety, layout, and team members.',
            marks: 1,
          },
          {
            id: 'q_2_3_3',
            topicId: '2_3',
            unitId: 'unit2',
            difficulty: 'Case Study',
            caseContext:
              'NovaBank installs automated self-service kiosks and closes 12 teller desks. Eight tellers lose their positions.',
            question: 'How is this job loss classified?',
            options: ['Unfair dismissal', 'Redundancy', 'Disciplinary dismissal', 'Industrial action'],
            correctIndex: 1,
            explanation:
              'Because the teller roles are no longer required due to technology, this is redundancy rather than dismissal for fault.',
            marks: 2,
          },
          {
            id: 'q_2_3_4',
            topicId: '2_3',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'What is a key benefit of internal recruitment?',
            options: [
              'It always brings innovative ideas from competitors',
              'Applicants already understand the organisation’s culture and systems',
              'It eliminates the need for any job description',
              'It expands the total number of workers in the business',
            ],
            correctIndex: 1,
            explanation:
              'Internal hires already know company procedures and are a known quantity to management, saving induction time and cost.',
            marks: 1,
          },
        ],
      },
      {
        id: '2_4',
        unitId: 'unit2',
        code: '2.4',
        title: 'Internal & External Communication',
        subtitle: 'One-way vs two-way communication, methods, and overcoming barriers',
        estimatedMinutes: 11,
        learningObjectives: [
          'Explain why effective internal and external communication is vital for business success.',
          'Compare verbal, written, and visual communication methods across scenarios.',
          'Identify common communication barriers and recommend ways to remove them.',
        ],
        keyTerms: [
          {
            term: 'Two-way Communication',
            definition: 'Communication where the receiver understands the message and sends feedback back to the sender.',
          },
          {
            term: 'Communication Barriers',
            definition: 'Factors that stop a message being received or understood accurately (e.g., jargon, long chain of command, poor channel, language differences).',
          },
        ],
        notes: [
          {
            heading: 'Choosing the Right Method & Removing Barriers',
            summary:
              'Good communication requires a clear sender, appropriate medium, verified receiver, and feedback loop.',
            points: [
              'Verbal (meetings, phone, video): instant feedback and body language, but no permanent written record.',
              'Written (email, reports, memos): permanent record and precise detail, but slow feedback and risk of misreading tone.',
              'Visual (charts, safety posters, videos): grabs attention quickly and simplifies complex data, but may need text explanation.',
              'Overcoming barriers: avoid technical jargon, shorten the chain of command (delayering), provide translation/training, and confirm feedback.',
            ],
          },
          {
            heading: 'Four Common Exam Communication Scenarios',
            summary:
              'Always justify your chosen communication method using urgency, audience size, confidentiality, and need for a written record.',
            comparison: {
              headers: ['Situation', 'Best Channel', 'Why It Works'],
              rows: [
                ['Urgent shift cancellation', 'Phone call / SMS', 'Instant delivery and immediate confirmation from staff'],
                ['Annual results to shareholders', 'Written annual report & slides', 'Permanent, auditable figures with visual charts'],
                ['Complex software training', 'Video demo + hands-on workshop', 'Two-way questions + visual steps reinforce learning'],
                ['Formal disciplinary warning', 'Signed letter / email', 'Creates an unambiguous legal record for HR'],
              ],
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_2_4_1',
            topicId: '2_4',
            category: 'Definition',
            front: 'Why is Two-way Communication superior to One-way Communication for complex tasks?',
            back: 'Feedback confirms the receiver truly understood the message and allows questions to clarify ambiguities.',
          },
          {
            id: 'fc_2_4_2',
            topicId: '2_4',
            category: 'Application',
            front: 'Why should an important disciplinary warning be sent in writing rather than only verbally?',
            back: 'Written communication provides a permanent legal record of exact dates, facts, and terms.',
          },
          {
            id: 'fc_2_4_3',
            topicId: '2_4',
            category: 'Evaluation',
            front: 'How does a long chain of command create communication barriers?',
            back: 'Messages pass through many intermediate managers, causing distortion, delays, or missing details.',
          },
          {
            id: 'fc_2_4_4',
            topicId: '2_4',
            category: 'Application',
            front: 'Give two consequences of poor external communication with customers or suppliers.',
            back: '1) Wrong orders/deliveries damaging customer loyalty and brand reputation. 2) Late or incorrect stock supplies halting production.',
          },
        ],
        questions: [
          {
            id: 'q_2_4_1',
            topicId: '2_4',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Which communication method is best for urgently confirming an employee’s change in shift time with immediate feedback?',
            options: ['Company newsletter', 'Phone call', 'Annual report', 'Noticeboard poster'],
            correctIndex: 1,
            explanation: 'A phone call delivers urgent verbal communication with immediate confirmation/feedback from the receiver.',
            marks: 1,
          },
          {
            id: 'q_2_4_2',
            topicId: '2_4',
            unitId: 'unit2',
            difficulty: 'Extended',
            question: 'What is a likely barrier when an IT director sends a technical network warning full of acronyms to store cashiers?',
            options: ['Physical distance', 'Technical jargon not understood by receivers', 'Too much feedback', 'Short chain of command'],
            correctIndex: 1,
            explanation: 'Using specialist jargon with non-specialist staff leads to misunderstanding or ignored instructions.',
            marks: 1,
          },
          {
            id: 'q_2_4_3',
            topicId: '2_4',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Which is an example of external communication?',
            options: [
              'A memo from the HR manager to factory supervisors',
              'A quarterly newsletter emailed to suppliers and customers',
              'A morning team briefing inside a warehouse',
              'An internal intranet announcement',
            ],
            correctIndex: 1,
            explanation: 'External communication occurs between the business and outside stakeholders such as customers, suppliers, or regulators.',
            marks: 1,
          },
          {
            id: 'q_2_4_4',
            topicId: '2_4',
            unitId: 'unit2',
            difficulty: 'Core',
            question: 'Why might visual posters be used alongside written safety manuals in a factory?',
            options: [
              'Posters eliminate the need for employee training',
              'Visual signs transcend language barriers and communicate hazards instantly',
              'Posters provide detailed legal contracts',
              'Visual communication guarantees two-way feedback',
            ],
            correctIndex: 1,
            explanation: 'Visual symbols are fast to understand even for workers who speak different languages.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'unit3',
    number: 3,
    title: 'Marketing',
    description:
      'Customer needs, market segmentation, primary & secondary market research, the 4 Ps marketing mix, and marketing strategy.',
    topics: [
      {
        id: '3_1',
        unitId: 'unit3',
        code: '3.1',
        title: 'Marketing, Competition & the Customer',
        subtitle: 'Role of marketing, niche vs mass markets, and market segmentation',
        estimatedMinutes: 12,
        learningObjectives: [
          'Explain the role of marketing in identifying and satisfying customer needs profitably.',
          'Compare mass marketing and niche marketing.',
          'Explain how and why businesses segment markets (age, income, lifestyle, location, gender).',
        ],
        keyTerms: [
          {
            term: 'Niche Market',
            definition: 'A small, specialised segment of a larger market with specific customer needs (e.g., vegan luxury watch straps).',
          },
          {
            term: 'Mass Market',
            definition: 'A large market where a standardised product is sold to a broad range of consumers (e.g., everyday toothpaste).',
          },
          {
            term: 'Market Segmentation',
            definition: 'Dividing a whole market into distinct subgroups of consumers with similar characteristics or needs.',
          },
        ],
        notes: [
          {
            heading: 'Mass vs Niche & Segmentation',
            summary:
              'Effective segmentation helps businesses tailor their 4 Ps directly to profitable buyer groups rather than wasting marketing spend.',
            comparison: {
              headers: ['Feature', 'Mass Market', 'Niche Market'],
              rows: [
                ['Sales Volume & Scale', 'High volume; economies of scale', 'Low volume; higher unit costs'],
                ['Competition', 'Intense competition from large brands', 'Less competition; vulnerable if big rivals enter'],
                ['Pricing Power', 'Lower prices / thinner margins', 'Higher prices for specialised features'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/bus_marketing_mix.svg',
              alt: 'Illustrated 4Ps Marketing Mix diagram showing Product, Price, Place, and Promotion around the Target Customer',
              caption: 'The 4Ps Marketing Mix: all four elements must match the target customer segment.',
            },
            examinerTip:
              'For 6-mark and 12-mark marketing questions, link every recommendation across at least TWO Ps (e.g. a niche luxury brand needs prestige packaging AND boutique retail Place, not discount supermarkets).',
          },
          {
            heading: 'Product-Orientated vs Market-Orientated & Customer Loyalty',
            summary:
              'Successful marketing starts by researching changing consumer spending patterns rather than guessing what will sell.',
            points: [
              'Product-orientated firms focus on technical invention first, risking expensive flops if customers do not want the product.',
              'Market-orientated firms research customer needs first, lowering launch failure risk and guiding R&D spending.',
              'Why markets change: rising incomes, new online rivals, demographic shifts (ageing populations), and changing fashion/eco-trends.',
              'Building customer loyalty costs far less than constantly finding new buyers — achieved via quality, rewards schemes, and reliable after-sales support.',
            ],
          },
        ],
        flashcards: [
          {
            id: 'fc_3_1_1',
            topicId: '3_1',
            category: 'Evaluation',
            front: 'What is a key risk of relying solely on a Niche Market?',
            back: 'Limited total sales potential and vulnerability if consumer tastes change or a giant competitor enters.',
          },
          {
            id: 'fc_3_1_2',
            topicId: '3_1',
            category: 'Application',
            front: 'Give 4 bases used for market segmentation.',
            back: 'Socio-economic group (income), Age, Gender, Location/Region, and Lifestyle/Interests.',
          },
          {
            id: 'fc_3_1_3',
            topicId: '3_1',
            category: 'Definition',
            front: 'How can a business maintain customer loyalty in a competitive market?',
            back: 'Consistent product quality, strong branding, loyalty cards/discounts, and responsive after-sales customer service.',
          },
          {
            id: 'fc_3_1_4',
            topicId: '3_1',
            category: 'Definition',
            front: 'How does Product Orientation differ from Market Orientation?',
            back: 'Product orientation develops a product first and tries to sell it; Market orientation researches customer needs first before designing the product.',
          },
        ],
        questions: [
          {
            id: 'q_3_1_1',
            topicId: '3_1',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which is an advantage of operating in a niche market?',
            options: [
              'Maximum economies of scale from massive production runs',
              'Less direct competition and ability to charge higher prices for specialised goods',
              'Guaranteed protection against changing fashions',
              'Lower average marketing cost per potential buyer',
            ],
            correctIndex: 1,
            explanation:
              'Niche firms serve focused needs that major brands often ignore, allowing stronger profit margins per unit.',
            marks: 1,
          },
          {
            id: 'q_3_1_2',
            topicId: '3_1',
            unitId: 'unit3',
            difficulty: 'Extended',
            question: 'A sportswear brand sells budget trainers for teenagers and $280 marathon shoes for serious runners. What strategy is it using?',
            options: ['Backward integration', 'Market segmentation', 'Product orientation', 'Cost-plus pricing'],
            correctIndex: 1,
            explanation: 'Targeting distinct customer groups by age, income, and lifestyle is market segmentation.',
            marks: 1,
          },
          {
            id: 'q_3_1_3',
            topicId: '3_1',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which statement best defines a market-orientated business?',
            options: [
              'It invents products first and tries to persuade customers to buy them',
              'It conducts market research first to identify customer needs before developing products',
              'It only sells to government departments',
              'It always sets the lowest price in the industry',
            ],
            correctIndex: 1,
            explanation: 'Market orientation begins with researching customer wants and designing products to satisfy them.',
            marks: 1,
          },
          {
            id: 'q_3_1_4',
            topicId: '3_1',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Why might markets become more competitive over time?',
            options: [
              'Growth of e-commerce and globalisation allowing foreign rivals to sell locally',
              'Decreasing internet access among consumers',
              'Strict bans on advertising',
              'Falling consumer incomes everywhere',
            ],
            correctIndex: 0,
            explanation: 'Globalisation, online shopping, and cheaper transport allow domestic and international firms to compete directly.',
            marks: 1,
          },
        ],
      },
      {
        id: '3_2',
        unitId: 'unit3',
        code: '3.2',
        title: 'Market Research',
        subtitle: 'Primary vs secondary research, sampling methods, and data accuracy',
        estimatedMinutes: 13,
        learningObjectives: [
          'Distinguish between primary (field) and secondary (desk) market research.',
          'Compare questionnaires, interviews, focus groups, and observation.',
          'Explain random vs quota sampling and evaluate factors affecting research accuracy.',
        ],
        keyTerms: [
          {
            term: 'Primary Research',
            definition: 'Collecting original, first-hand data directly from potential or existing customers for a specific business purpose.',
          },
          {
            term: 'Secondary Research',
            definition: 'Using existing data that has already been collected and published for another purpose (e.g., government census, trade journals, company sales records).',
          },
          {
            term: 'Quota Sample',
            definition: 'Selecting respondents deliberately in fixed proportions to match key segments of the target population (e.g., 50% under 30, 50% over 30).',
          },
        ],
        notes: [
          {
            heading: 'Primary vs Secondary & Data Reliability',
            summary:
              'Businesses usually conduct cheaper secondary research first before paying for targeted primary research.',
            points: [
              'Primary benefits: up-to-date, tailored to exact questions, confidential from competitors. Drawbacks: expensive and time-consuming.',
              'Secondary benefits: fast, cheap or free, large national datasets. Drawbacks: may be outdated or not tailored to the firm’s niche.',
              'Accuracy depends on sample size (too small = unreliable), sampling bias, poorly worded leading questions, and honesty of answers in focus groups.',
            ],
          },
          {
            heading: 'Primary Research Methods & Data Presentation',
            summary:
              'Pick the research tool that matches your budget and whether you need numerical statistics (quantitative) or deep customer opinions (qualitative).',
            comparison: {
              headers: ['Method', 'Strength', 'Weakness'],
              rows: [
                ['Questionnaires / Surveys', 'Cheap to scale online; generates clear quantitative charts', 'Low response rate; leading questions distort results'],
                ['Interviews', 'Interviewer clarifies questions & reads body language', 'Expensive per person; interviewer bias risk'],
                ['Focus Groups', 'Rich qualitative insights into packaging or branding ideas', 'Dominant members sway peers; small sample'],
                ['Observation', 'Captures real shopper behaviour without memory bias', 'Shows WHAT buyers do, not WHY they did it'],
              ],
            },
          },
        ],
        flashcards: [
          {
            id: 'fc_3_2_1',
            topicId: '3_2',
            category: 'Definition',
            front: 'Give two internal sources of secondary research.',
            back: 'Past company sales records, customer complaints logs, or loyalty card purchase histories.',
          },
          {
            id: 'fc_3_2_2',
            topicId: '3_2',
            category: 'Evaluation',
            front: 'What is a drawback of Focus Groups?',
            back: 'Dominant personalities may sway quieter participants’ answers, and small groups may not represent the whole market.',
          },
          {
            id: 'fc_3_2_3',
            topicId: '3_2',
            category: 'Application',
            front: 'When is Quota Sampling better than Random Sampling?',
            back: 'When you need guaranteed representation from specific age or income segments in your target market.',
          },
          {
            id: 'fc_3_2_4',
            topicId: '3_2',
            category: 'Definition',
            front: 'Compare Quantitative vs Qualitative market research data.',
            back: 'Quantitative data gives numerical figures (e.g. 68% prefer blue); Qualitative data explains attitudes and reasons behind customer choices.',
          },
        ],
        questions: [
          {
            id: 'q_3_2_1',
            topicId: '3_2',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which is an example of primary market research?',
            options: [
              'Reading a government population census report',
              'Analysing a competitor’s published annual report',
              'Running an online survey asking customers to rate a new snack flavour',
              'Downloading a newspaper article on retail trends',
            ],
            correctIndex: 2,
            explanation: 'Surveying customers directly produces original, first-hand primary data.',
            marks: 1,
          },
          {
            id: 'q_3_2_2',
            topicId: '3_2',
            unitId: 'unit3',
            difficulty: 'Extended',
            question: 'Why might secondary research from 2019 be unreliable for launching a mobile app in 2026?',
            options: [
              'Secondary data is always qualitative',
              'Consumer technology habits change rapidly, making older data outdated',
              'Secondary data costs too much to gather',
              'Competitors cannot access published data',
            ],
            correctIndex: 1,
            explanation: 'Fast-moving tech markets quickly render multi-year-old secondary data obsolete.',
            marks: 1,
          },
          {
            id: 'q_3_2_3',
            topicId: '3_2',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'What makes a sample biased in a street questionnaire?',
            options: [
              'Using clear multiple-choice questions',
              'Only interviewing shoppers outside a luxury boutique on a Tuesday morning',
              'Surveying 1,000 people across multiple towns',
              'Keeping responses anonymous',
            ],
            correctIndex: 1,
            explanation: 'Interviewing only luxury shoppers at one weekday time excludes working commuters and budget buyers, creating sample bias.',
            marks: 2,
          },
          {
            id: 'q_3_2_4',
            topicId: '3_2',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which type of research data focuses on opinions, feelings, and reasons why consumers buy?',
            options: ['Quantitative data', 'Qualitative data', 'Desk statistics', 'Break-even figures'],
            correctIndex: 1,
            explanation: 'Qualitative data captures attitudes, motivations, and opinions, often via focus groups or open-ended interviews.',
            marks: 1,
          },
        ],
      },
      {
        id: '3_3',
        unitId: 'unit3',
        code: '3.3',
        title: 'Marketing Mix: The 4 Ps',
        subtitle: 'Product lifecycle, pricing methods, distribution channels, and promotion',
        estimatedMinutes: 18,
        learningObjectives: [
          'Explain the Product Life Cycle and evaluate extension strategies.',
          'Compare pricing strategies (cost-plus, competitive, penetration, skimming, promotional) and price elasticity.',
          'Evaluate channels of distribution (direct, retailers, wholesalers, agents, e-commerce).',
          'Compare above-the-line advertising, sales promotion, and digital marketing.',
        ],
        keyTerms: [
          {
            term: 'Price Skimming',
            definition: 'Setting a high initial price for a new, innovative product to maximise profit from early adopters before lowering it later.',
          },
          {
            term: 'Penetration Pricing',
            definition: 'Setting a low initial price when entering a competitive market to quickly attract customers and build market share.',
          },
          {
            term: 'Extension Strategy',
            definition: 'Actions taken during maturity/decline (e.g., new packaging, new markets, new flavours) to boost sales and extend the Product Life Cycle.',
          },
          {
            term: 'Price Elasticity of Demand (PED)',
            definition: 'Measures how responsive quantity demanded is to a change in price.',
          },
        ],
        notes: [
          {
            heading: 'Product Life Cycle & Pricing Strategies',
            summary:
              'Every element of the 4 Ps must support the others: a luxury brand needs premium skimming pricing, selective boutiques, and prestige advertising.',
            points: [
              'Product Life Cycle stages: Development -> Introduction -> Growth -> Maturity -> Decline.',
              'If demand is price inelastic (few substitutes, strong brand): raising price increases total revenue.',
              'If demand is price elastic (many close substitutes): cutting price increases sales volume enough to raise total revenue.',
            ],
            comparison: {
              headers: ['Pricing Method', 'When to Use', 'Key Risk'],
              rows: [
                ['Price Skimming', 'Unique tech/patented launch with loyal early adopters', 'High price limits mass sales and attracts rivals'],
                ['Penetration', 'New brand entering crowded market (e.g., streaming or snacks)', 'Low margins; customers may leave when price rises'],
                ['Cost-Plus', 'Calculating unit cost + fixed % profit markup', 'Ignores competitor prices and customer willingness to pay'],
              ],
            },
          },
          {
            heading: 'Place (Distribution Channels) & Promotion Mix',
            summary:
              'Choosing the right Place and Promotion balances profit margin retention, market coverage, and marketing budget.',
            points: [
              'Direct to consumer (online/own shops): keeps full margin and brand control, but requires handling storage, shipping, and marketing alone.',
              'Manufacturer -> Wholesaler -> Retailer -> Consumer: reaches thousands of small shops via bulk breaking, though intermediary profit cuts producer margin.',
              'Above-the-line promotion (TV, radio, social ads) builds long-term brand image; Below-the-line (BOGOF, coupons, free samples) triggers immediate short-term sales.',
            ],
            examinerTip:
              'For 6-mark and 12-mark Marketing Mix questions, ALWAYS check whether the 4 Ps fit together consistently (e.g., do not recommend discount coupons for a luxury Swiss watch!).',
          },
        ],
        flashcards: [
          {
            id: 'fc_3_3_1',
            topicId: '3_3',
            category: 'Formula',
            front: 'How does Cost-Plus Pricing work?',
            back: 'Total Cost per unit + a fixed percentage markup (e.g., $20 unit cost + 50% markup = $30 selling price).',
          },
          {
            id: 'fc_3_3_2',
            topicId: '3_3',
            category: 'Application',
            front: 'Give 3 extension strategies for a maturing chocolate bar brand.',
            back: '1) Launch new flavours/sizes. 2) Redesign packaging. 3) Export to new countries or target new uses (e.g., baking chocolate).',
          },
          {
            id: 'fc_3_3_3',
            topicId: '3_3',
            category: 'Evaluation',
            front: 'Why do manufacturers use Wholesalers instead of selling straight to small corner shops?',
            back: 'Wholesalers buy in huge bulk, break bulk into smaller packs, handle storage/transport, and cut administrative invoices.',
          },
          {
            id: 'fc_3_3_4',
            topicId: '3_3',
            category: 'Application',
            front: 'What is the difference between Advertising and Sales Promotion?',
            back: 'Advertising builds long-term brand awareness/persuasion; Sales Promotion gives short-term buying incentives (coupons, BOGOF, free samples).',
          },
        ],
        questions: [
          {
            id: 'q_3_3_1',
            topicId: '3_3',
            unitId: 'unit3',
            difficulty: 'Case Study',
            caseContext:
              'PixelCore launches a patented VR headset with no close rivals and wants to recover R&D costs fast from tech enthusiasts.',
            question: 'Which pricing strategy fits best?',
            options: ['Penetration pricing', 'Price skimming', 'Loss-leader pricing', 'Predatory pricing'],
            correctIndex: 1,
            explanation:
              'Price skimming charges a high launch price for innovative products with few substitutes to maximise early margins and recover R&D.',
            marks: 2,
          },
          {
            id: 'q_3_3_2',
            topicId: '3_3',
            unitId: 'unit3',
            difficulty: 'Extended',
            question: 'If a product has price-inelastic demand, what happens when the firm raises its price by 10%?',
            options: [
              'Quantity demanded falls by more than 10%, cutting total revenue',
              'Quantity demanded falls by less than 10%, increasing total revenue',
              'Demand drops immediately to zero',
              'Fixed costs increase automatically',
            ],
            correctIndex: 1,
            explanation:
              'With inelastic demand, buyers are insensitive to price rises—quantity falls proportionally less than the price rise, boosting total revenue.',
            marks: 2,
          },
          {
            id: 'q_3_3_3',
            topicId: '3_3',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which of the following is an Extension Strategy at the maturity stage of the Product Life Cycle?',
            options: [
              'Halting all advertising permanently',
              'Introducing a new flavour and refreshing packaging',
              'Conducting initial R&D prototypes before launch',
              'Increasing production defects',
            ],
            correctIndex: 1,
            explanation:
              'Updating flavours, packaging, or entering new markets extends maturity and delays decline.',
            marks: 1,
          },
          {
            id: 'q_3_3_4',
            topicId: '3_3',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'What is an advantage of selling directly to consumers via an e-commerce website?',
            options: [
              'No delivery or website maintenance costs',
              'The business keeps the full retail profit margin without paying intermediaries',
              'Zero competition from rival websites',
              'Customers can always try products physically before buying',
            ],
            correctIndex: 1,
            explanation:
              'Direct online sales bypass wholesalers and retailers, letting the producer retain higher margins and control brand presentation.',
            marks: 1,
          },
        ],
      },
      {
        id: '3_4',
        unitId: 'unit3',
        code: '3.4',
        title: 'Marketing Strategy',
        subtitle: 'Justifying a marketing mix, legal consumer controls, and entering foreign markets',
        estimatedMinutes: 12,
        learningObjectives: [
          'Recommend and justify an integrated marketing strategy for a given business objective.',
          'Explain how consumer protection laws restrict misleading pricing, faulty goods, and advertising.',
          'Evaluate opportunities and problems of entering new international markets.',
        ],
        keyTerms: [
          {
            term: 'Marketing Strategy',
            definition: 'A coordinated plan combining the 4 Ps (Product, Price, Place, Promotion) to achieve specific marketing objectives such as raising market share.',
          },
          {
            term: 'E-commerce',
            definition: 'Buying and selling goods and services over the internet.',
          },
        ],
        notes: [
          {
            heading: 'Aligning Strategy, Laws & Global Expansion',
            summary:
              'In Paper 2, you must ensure all 4 Ps match the target market and budget—never recommend an expensive TV ad campaign for a cash-strapped local startup.',
            points: [
              'Legal controls: laws prohibit false claims (weights, ingredients), unsafe products, and misleading "was/now" discounts.',
              'Entering foreign markets: huge growth potential when domestic markets saturate, but risks include cultural/language errors, tariffs, transport costs, and strong local rivals.',
              'Solutions for overseas entry: joint ventures, franchising, licensing, or localising product flavours/marketing.',
            ],
          },
          {
            heading: 'E-Commerce Benefits vs Risks & Selecting the Right Strategy',
            summary:
              'E-commerce transforms both Place and Promotion, but must align with the product type and business capacity.',
            comparison: {
              headers: ['Aspect', 'Opportunity of E-Commerce', 'Threat / Limitation'],
              rows: [
                ['Market Reach', 'Open 24/7 to global buyers without shop rent', 'High courier fees, customs delays, and fierce online price comparison'],
                ['Customer Insight', 'Tracks clicks, basket abandonment, and buying habits', 'High apparel return rates; cybersecurity & payment trust risks'],
              ],
            },
            examinerTip:
              'When recommending a marketing strategy in Paper 2, anchor your choice in the business’s SIZE, BUDGET, and COMPETITOR ACTIONS — a small firm should target a niche rather than fighting a giant head-on.',
          },
        ],
        flashcards: [
          {
            id: 'fc_3_4_1',
            topicId: '3_4',
            category: 'Evaluation',
            front: 'Why might a small business prefer social media marketing over TV commercials?',
            back: 'Far lower cost, precise demographic targeting, and measurable click/conversion data.',
          },
          {
            id: 'fc_3_4_2',
            topicId: '3_4',
            category: 'Application',
            front: 'Give two barriers when expanding a domestic food brand into a foreign country.',
            back: 'Different cultural tastes/dietary laws and import tariffs raising retail selling prices.',
          },
          {
            id: 'fc_3_4_3',
            topicId: '3_4',
            category: 'Definition',
            front: 'Why do governments pass consumer protection laws?',
            back: 'To ensure products are safe, fit for purpose, accurately described, and fairly priced.',
          },
          {
            id: 'fc_3_4_4',
            topicId: '3_4',
            category: 'Evaluation',
            front: 'Give two advantages and two drawbacks of selling via E-commerce for a small retailer.',
            back: 'Advantages: 24/7 global reach and lower physical shop rent. Drawbacks: delivery/return shipping costs and intense online price competition.',
          },
        ],
        questions: [
          {
            id: 'q_3_4_1',
            topicId: '3_4',
            unitId: 'unit3',
            difficulty: 'Case Study',
            caseContext:
              'EcoSip is a small startup selling reusable bamboo cups to university students on a $2,000 marketing budget.',
            question: 'Which promotion strategy is most cost-effective and consistent with its target market?',
            options: [
              'Prime-time national television adverts',
              'Targeted social media campaigns and campus ambassador pop-ups',
              'Full-page ads in luxury yacht magazines',
              'Global airport billboard sponsorship',
            ],
            correctIndex: 1,
            explanation:
              'Social media and campus pop-ups match student demographics and fit tightly within a $2,000 startup budget.',
            marks: 2,
          },
          {
            id: 'q_3_4_2',
            topicId: '3_4',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'Which legal rule protects consumers against faulty or unsafe electrical appliances?',
            options: [
              'Minimum wage legislation',
              'Consumer protection / product safety laws',
              'Zoning planning laws',
              'Import quota agreements',
            ],
            correctIndex: 1,
            explanation: 'Consumer protection legislation requires goods to be safe, as described, and of satisfactory quality.',
            marks: 1,
          },
          {
            id: 'q_3_4_3',
            topicId: '3_4',
            unitId: 'unit3',
            difficulty: 'Extended',
            question: 'Why might a firm licence its brand or form a joint venture when entering an unfamiliar overseas market?',
            options: [
              'To gain access to local market knowledge and lower capital risk',
              'To avoid paying any royalties',
              'To eliminate the need for product adaptation',
              'To avoid all local employment laws',
            ],
            correctIndex: 0,
            explanation: 'Local partners understand cultural norms, distribution networks, and regulations while sharing financial risk.',
            marks: 2,
          },
          {
            id: 'q_3_4_4',
            topicId: '3_4',
            unitId: 'unit3',
            difficulty: 'Core',
            question: 'What is a common drawback of relying heavily on e-commerce for a clothing retailer?',
            options: [
              'Customers cannot reach the store outside 9–5 hours',
              'High rate of product returns due to sizing issues and shipping costs',
              'Zero access to global customers',
              'Impossibility of tracking website visitors',
            ],
            correctIndex: 1,
            explanation: 'Online apparel faces high return rates because shoppers cannot try items on beforehand.',
            marks: 1,
          },
        ],
      },
    ],
  },
];
