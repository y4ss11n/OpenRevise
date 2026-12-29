import type { SyllabusUnit } from '../types/study';

export const ICT_UNITS: SyllabusUnit[] = [
  {
    id: 'ict_u1',
    number: 1,
    title: 'Hardware, Software & Storage Systems',
    description: 'CPU, RAM vs ROM, operating systems, input/output devices, and magnetic/optical/solid-state storage.',
    topics: [
      {
        id: 'ict_1_1',
        unitId: 'ict_u1',
        code: 'I1.1',
        title: 'Types & Components of Computer Systems',
        subtitle: 'Hardware, system vs application software, RAM vs ROM, CLI vs GUI & emerging tech',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish hardware (physical components) from system and application software.',
          'Compare RAM and ROM in volatility, contents, and read/write capability.',
          'Evaluate Command Line Interface (CLI) vs Graphical User Interface (GUI) for different users.',
        ],
        keyTerms: [
          { term: 'RAM (Random Access Memory)', definition: 'Volatile read/write main memory storing the OS, active applications, and data currently in use.' },
          { term: 'ROM (Read Only Memory)', definition: 'Non-volatile permanent memory storing boot-up instructions (BIOS) that cannot normally be overwritten.' },
          { term: 'GUI (Graphical User Interface)', definition: 'WIMP interface (Windows, Icons, Menus, Pointers) designed for intuitive everyday use without memorising commands.' },
        ],
        notes: [
          {
            heading: 'Internal Memory & User Interfaces',
            summary: 'Exam questions frequently ask you to justify CLI vs GUI or RAM vs ROM for a specific user scenario.',
            comparison: {
              headers: ['Feature', 'RAM', 'ROM'],
              rows: [
                ['Volatility', 'Volatile (loses data when power is off)', 'Non-volatile (retains data without power)'],
                ['Modifiability', 'Read and write freely', 'Read-only during normal operation'],
                ['Contents', 'Running OS, open programs, active files', 'Boot firmware / BIOS start-up instructions'],
              ],
            },
            examinerTip: 'When comparing CLI and GUI, never just say "GUI is easier". State that GUI uses icons/menus so novices avoid memorising syntax, whereas CLI uses less RAM/CPU and lets technicians automate tasks via scripts.',
          },
          {
            heading: 'Emerging Technologies (AI, VR, AR & Robotics)',
            summary: 'Artificial Intelligence simulates human decision-making (medical diagnosis, autonomous vehicles), while VR creates fully immersive simulated training environments.',
            points: [
              'Extended Reality (VR/AR): Virtual Reality replaces surroundings (flight simulators, surgery training); Augmented Reality overlays digital info onto real views.',
              'Biometrics: Fingerprint, iris, and facial recognition provide harder-to-forge authentication than passwords.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_i1_1', topicId: 'ict_1_1', category: 'Definition', front: 'RAM vs ROM — what is the core difference?', back: 'RAM is volatile read/write working memory; ROM is non-volatile read-only memory storing boot instructions (BIOS).' },
          { id: 'fc_i1_2', topicId: 'ict_1_1', category: 'Evaluation', front: 'Why would a network technician prefer a CLI over a GUI?', back: 'CLI uses minimal system memory, gives direct control over system commands, and allows repetitive tasks to be scripted.' },
          { id: 'fc_i1_3', topicId: 'ict_1_1', category: 'Definition', front: 'Give two examples of System Software vs Application Software.', back: 'System: Operating System, Device Drivers, Compilers. Application: Word Processor, Spreadsheet, Database.' },
        ],
        questions: [
          {
            id: 'q_i1_1', topicId: 'ict_1_1', unitId: 'ict_u1', difficulty: 'Core',
            question: 'Which statement accurately describes Read Only Memory (ROM)?',
            options: [
              'It is volatile and stores currently open browser tabs',
              'It is non-volatile and holds essential start-up instructions (BIOS)',
              'It has a much larger capacity than an SSD',
              'It is erased every time the computer shuts down',
            ],
            correctIndex: 1,
            explanation: 'ROM keeps BIOS boot instructions permanently even when power is switched off.',
            marks: 1,
          },
          {
            id: 'q_i1_2', topicId: 'ict_1_1', unitId: 'ict_u1', difficulty: 'Core',
            question: 'Why does a smartphone operating system provide a GUI rather than a CLI?',
            options: [
              'GUIs use significantly less RAM and storage than text-only shells',
              'Users can tap icons and menus intuitively without memorising command syntax',
              'CLIs cannot run on modern processor architectures or mobile chips',
              'GUIs let users execute complex batch scripts faster than typing commands',
            ],
            correctIndex: 1,
            explanation: 'WIMP/touch GUIs are intuitive for general users who do not want to memorise text commands.',
            marks: 1,
          },
          {
            id: 'q_i1_3', topicId: 'ict_1_1', unitId: 'ict_u1', difficulty: 'Extended',
            question: 'Which software category translates high-level program code and manages hardware resources?',
            options: ['Spreadsheet software', 'Desktop publishing', 'System software', 'Presentation software'],
            correctIndex: 2,
            explanation: 'Operating systems, device drivers, compilers, and linkers are all system software.',
            marks: 1,
          },
        ],
      },
      {
        id: 'ict_1_2',
        unitId: 'ict_u1',
        code: 'I1.2',
        title: 'Input, Output & Backing Storage Devices',
        subtitle: 'Sensors, OMR/OCR/MICR, RFID, printers/plotters, and SSD vs HDD vs Optical media',
        estimatedMinutes: 16,
        learningObjectives: [
          'Select appropriate direct data entry devices (RFID, QR, OMR, OCR, MICR, NFC) for real-world scenarios.',
          'Distinguish sensors (analogue input via ADC) used in monitoring vs control systems.',
          'Compare magnetic (HDD), optical (Blu-ray/DVD), and solid-state (SSD) storage.',
        ],
        keyTerms: [
          { term: 'OMR (Optical Mark Recognition)', definition: 'Reads shaded pencil marks on fixed-position forms such as multiple-choice exam sheets or lottery tickets.' },
          { term: 'RFID', definition: 'Radio Frequency Identification using microchips and antennas to read tags wirelessly without line of sight.' },
          { term: 'SSD (Solid State Drive)', definition: 'Non-volatile flash memory storage with no moving parts, offering faster access, silence, and shock resistance.' },
        ],
        notes: [
          {
            heading: 'Direct Data Entry & Backing Storage Comparison',
            summary: 'Always link device properties (no moving parts, line of sight, high batch speed) directly to the business context.',
            comparison: {
              headers: ['Storage Medium', 'Access Speed & Durability', 'Best Use Case'],
              rows: [
                ['Magnetic HDD', 'High capacity, low cost/GB; fragile moving platters', 'Desktop archives & bulk server storage'],
                ['Solid State (SSD)', 'Fastest random access, silent, shock-proof, low power', 'Laptops, OS boot drives, mobile devices'],
                ['Optical (DVD/Blu-ray)', 'Cheap, portable, slow write speed, easily scratched', 'Distributing films, software installers, backups'],
              ],
            },
            examinerTip: 'Sensors output ANALOGUE signals. Always mention an ADC (Analogue-to-Digital Converter) when explaining how temperature or pH sensors feed data into a microprocessor!',
          },
        ],
        flashcards: [
          { id: 'fc_i1_4', topicId: 'ict_1_2', category: 'Application', front: 'Why do libraries and airports use RFID instead of barcodes?', back: 'RFID tags do not need line-of-sight scanning, can be read several metres away, and multiple tags can be read simultaneously.' },
          { id: 'fc_i1_5', topicId: 'ict_1_2', category: 'Definition', front: 'What device converts raw sensor voltage into binary for a computer?', back: 'An Analogue-to-Digital Converter (ADC).' },
          { id: 'fc_i1_6', topicId: 'ict_1_2', category: 'Application', front: 'When is a 3D printer or plotter used instead of a laser printer?', back: 'Plotters print huge vector architectural blueprints; 3D printers fabricate solid physical prototypes layer by layer.' },
        ],
        questions: [
          {
            id: 'q_i1_4', topicId: 'ict_1_2', unitId: 'ict_u1', difficulty: 'Core',
            question: 'Which direct data entry technology is best suited for marking 5,000 shaded multiple-choice answer sheets rapidly?',
            options: ['MICR', 'OMR', 'Trackerball', 'Dot matrix printer'],
            correctIndex: 1,
            explanation: 'Optical Mark Recognition (OMR) detects darkened marks in predetermined grid positions quickly and accurately.',
            marks: 1,
          },
          {
            id: 'q_i1_5', topicId: 'ict_1_2', unitId: 'ict_u1', difficulty: 'Extended',
            question: 'Why are Solid State Drives (SSDs) preferred over HDDs in rugged field laptops?',
            options: [
              'SSDs store data on spinning magnetic platters',
              'SSDs have no moving parts, resist physical shocks, boot faster, and consume less battery',
              'SSDs are cheaper per terabyte than magnetic tape',
              'SSDs require an optical laser to read',
            ],
            correctIndex: 1,
            explanation: 'Lack of mechanical read/write heads makes SSDs shock-resistant, quiet, fast, and energy-efficient.',
            marks: 2,
          },
          {
            id: 'q_i1_6', topicId: 'ict_1_2', unitId: 'ict_u1', difficulty: 'Extended',
            question: 'A greenhouse computer reads moisture levels from a soil sensor. What must happen before the CPU processes the signal?',
            options: [
              'A DAC converts the digital signal into analogue motor voltage',
              'An ADC converts the analogue sensor signal into digital binary data',
              'A compiler translates the sensor voltage into high-level source code',
              'An actuator amplifies the incoming soil moisture voltage for storage',
            ],
            correctIndex: 1,
            explanation: 'Physical sensors measure continuous analogue quantities, requiring an Analogue-to-Digital Converter (ADC).',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'ict_u2',
    number: 2,
    title: 'Networks, Communication & Effects of IT',
    description: 'LAN/WAN, routers, switches, Bluetooth vs Wi-Fi, cloud computing, video conferencing & workplace impact.',
    topics: [
      {
        id: 'ict_2_1',
        unitId: 'ict_u2',
        code: 'I2.1',
        title: 'Network Hardware, LAN/WAN & Cloud Computing',
        subtitle: 'Routers vs switches, IP/MAC addressing, Wi-Fi vs Bluetooth & intranet vs internet',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish the role of a router (IP packets between networks) from a switch (MAC frames inside a LAN).',
          'Compare Wi-Fi, Bluetooth, and wired Ethernet in range, bandwidth, and security.',
          'Evaluate cloud storage vs local storage and Internet vs Intranet vs Extranet.',
        ],
        keyTerms: [
          { term: 'Router', definition: 'Connects separate networks (e.g., a LAN to the Internet) and inspects IP addresses to forward data packets.' },
          { term: 'Switch', definition: 'Connects devices within a single LAN and forwards frames strictly to the target device MAC address.' },
          { term: 'Intranet', definition: 'Private internal network within an organisation using internet protocols, accessible only to authorised staff.' },
        ],
        notes: [
          {
            heading: 'Network Hardware & Wireless Protocols',
            summary: 'Know how packets move: Switches use MAC addresses locally; Routers read IP addresses and routing tables across WANs.',
            comparison: {
              headers: ['Feature', 'Bluetooth', 'Wi-Fi'],
              rows: [
                ['Typical Range', 'Short (~10 metres)', 'Medium (~30–100 metres inside buildings)'],
                ['Bandwidth', 'Low–Moderate (audio, peripherals)', 'High (HD video streaming, large files)'],
                ['Main Use', 'Headsets, smartwatches, file pairing', 'Laptops/phones connecting to LAN/Internet'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/ict_network_topologies.svg',
              alt: 'Illustrated Star LAN network, Internet WAN cloud, and Hub vs Switch vs Router cheat strip',
              caption: 'Star LAN vs Internet WAN with the Hub / Switch / Router hardware quick guide.',
            },
            examinerTip: 'For a 4-mark question on Video Conferencing hardware, name FOUR distinct items: webcam, microphone, speakers/headphones, and high-speed broadband router + codec software.',
          },
        ],
        flashcards: [
          { id: 'fc_i2_1', topicId: 'ict_2_1', category: 'Definition', front: 'How does a Switch differ from a Hub?', back: 'A hub broadcasts packets to ALL ports causing collisions and security risk; a switch learns MAC addresses and sends frames only to the intended port.' },
          { id: 'fc_i2_2', topicId: 'ict_2_1', category: 'Evaluation', front: 'Give one advantage and one drawback of Cloud Storage.', back: 'Advantage: Access files anywhere on any device with automatic off-site backup. Drawback: Requires internet connection and ongoing subscription costs.' },
        ],
        questions: [
          {
            id: 'q_i2_1', topicId: 'ict_2_1', unitId: 'ict_u2', difficulty: 'Core',
            question: 'Which device connects a school LAN to the ISP and forwards packets using IP addresses?',
            options: ['Hub', 'Switch', 'Router', 'Repeater'],
            correctIndex: 2,
            explanation: 'A router bridges different networks and inspects destination IP addresses to route packets across the internet.',
            marks: 1,
          },
          {
            id: 'q_i2_2', topicId: 'ict_2_1', unitId: 'ict_u2', difficulty: 'Core',
            question: 'Which network allows external business partners and suppliers controlled login access to part of a company’s private intranet?',
            options: ['World Wide Web', 'Extranet', 'Bluetooth PAN', 'Standalone PC'],
            correctIndex: 1,
            explanation: 'An extranet extends selected intranet resources securely to authorised external partners or customers.',
            marks: 1,
          },
          {
            id: 'q_i2_3', topicId: 'ict_2_1', unitId: 'ict_u2', difficulty: 'Extended',
            question: 'Why is a network switch more secure and faster than a hub on a busy office LAN?',
            options: [
              'A switch assigns external IP addresses to replace private LAN addresses',
              'A switch forwards frames only to the target MAC address instead of broadcasting',
              'A switch broadcasts data frames to all ports simultaneously at higher voltage',
              'A hub routes packets between separate WANs while a switch only joins two PCs',
            ],
            correctIndex: 1,
            explanation: 'Targeted MAC-address forwarding eliminates unnecessary traffic collisions and stops other ports sniffing packets.',
            marks: 2,
          },
        ],
      },
      {
        id: 'ict_2_2',
        unitId: 'ict_u2',
        code: 'I2.2',
        title: 'Effects of Using IT & Workplace Ergonomics',
        subtitle: 'Automation, remote work, microprocessor appliances & health risks (RSI, eyestrain)',
        estimatedMinutes: 13,
        learningObjectives: [
          'Evaluate positive and negative impacts of ICT on employment patterns and work-life balance.',
          'Identify health problems (RSI, backache, eye strain) and exact ergonomic solutions.',
        ],
        keyTerms: [
          { term: 'RSI (Repetitive Strain Injury)', definition: 'Pain or inflammation in wrists/fingers caused by prolonged typing or mouse clicking without breaks or wrist support.' },
          { term: 'Microprocessor-Controlled Device', definition: 'Household appliances (washing machines, smart thermostats) containing embedded chips that automate timing and sensors.' },
        ],
        notes: [
          {
            heading: 'Health Risks & Practical Prevention',
            summary: 'Always pair every health issue with a concrete hardware or behavioural fix.',
            comparison: {
              headers: ['Health Issue', 'Cause', 'ICT Prevention'],
              rows: [
                ['RSI', 'Continuous keyboard/mouse repetition', 'Ergonomic split keyboard, wrist rest, regular 5-min breaks'],
                ['Eye Strain / Headaches', 'Screen glare, flicker, poor lighting', 'Anti-glare filter, 20-20-20 rule, adjustable brightness'],
                ['Back / Neck Pain', 'Slouching at wrong desk height', 'Adjustable lumbar chair, monitor top at eye level, footrest'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_i2_3', topicId: 'ict_2_2', category: 'Application', front: 'Give two drawbacks of microprocessor-controlled home appliances.', back: 'Users may become over-reliant/deskilled, and appliances can be harder/more expensive to repair if the chip fails.' },
          { id: 'fc_i2_4', topicId: 'ict_2_2', category: 'Application', front: 'How can an office worker reduce Back Pain and RSI?', back: 'Use an adjustable ergonomic chair with lumbar support, keep monitor at eye level, use a wrist rest, and take regular breaks.' },
        ],
        questions: [
          {
            id: 'q_i2_4', topicId: 'ict_2_2', unitId: 'ict_u2', difficulty: 'Core',
            question: 'Which measure directly prevents Repetitive Strain Injury (RSI) in wrists and hands?',
            options: [
              'Applying an anti-glare screen filter and using soft ambient lighting',
              'Using an ergonomic keyboard with a wrist rest and taking regular breaks',
              'Placing the monitor higher than eye level and leaning back without support',
              'Increasing monitor refresh rate and switching to a darker desktop theme',
            ],
            correctIndex: 1,
            explanation: 'Ergonomic peripherals reduce tendon strain and scheduled pauses let muscles recover.',
            marks: 1,
          },
          {
            id: 'q_i2_5', topicId: 'ict_2_2', unitId: 'ict_u2', difficulty: 'Core',
            question: 'What is a key benefit of teleworking (working from home using ICT) for employees?',
            options: [
              'Reduced commuting time and costs with greater scheduling flexibility',
              'Lower home electricity and broadband bills paid automatically by staff',
              'Stronger face-to-face team supervision and fewer remote distractions',
              'Guaranteed separation between working hours and personal home life',
            ],
            correctIndex: 0,
            explanation: 'Teleworking removes daily commuting expenses and supports flexible scheduling.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'ict_u3',
    number: 3,
    title: 'ICT Applications, Systems Life Cycle & Security',
    description: 'Expert systems, banking/EPOS, Systems Life Cycle stages, eSafety, encryption & malware protection.',
    topics: [
      {
        id: 'ict_3_1',
        unitId: 'ict_u3',
        code: 'I3.1',
        title: 'ICT Applications & Expert Systems',
        subtitle: 'EPOS/stock control, EFTPOS/online banking, ANPR, GPS & expert system components',
        estimatedMinutes: 16,
        learningObjectives: [
          'Describe the 4 components of an Expert System (knowledge base, rule base, inference engine, user interface).',
          'Explain how EPOS barcode scanning updates stock automatically and triggers re-orders.',
          'Trace electronic banking steps (EFTPOS, cheque clearing, online banking security).',
        ],
        keyTerms: [
          { term: 'Inference Engine', definition: 'Software component inside an expert system that applies IF-THEN rules from the rule base to facts in the knowledge base.' },
          { term: 'EPOS (Electronic Point of Sale)', definition: 'Checkout terminal that scans barcodes, retrieves prices, and automatically deducts stock levels in real time.' },
        ],
        notes: [
          {
            heading: 'Inside an Expert System & EPOS Stock Control',
            summary: 'An Expert System mimics human specialists (medical diagnosis, mineral prospecting, car fault diagnosis) using 4 linked parts.',
            points: [
              'Knowledge Base: database of specialist facts; Rule Base: IF-THEN logical rules.',
              'Inference Engine: reasoning processor matching user symptoms against rules; User Interface: asks questions and outputs probabilities + explanation.',
              'EPOS Stock Control: Barcode -> Look up item in Stock DB -> Print receipt -> Decrement stock by 1 -> If stock <= re-order level, automatically send electronic order to supplier.',
            ],
            examinerTip: 'Never say a barcode contains the price! The barcode only stores the Item ID number; the supermarket computer looks up the price and name in its database.',
          },
        ],
        flashcards: [
          { id: 'fc_i3_1', topicId: 'ict_3_1', category: 'Definition', front: 'Name the 4 main components of an Expert System.', back: '1) User Interface, 2) Inference Engine, 3) Knowledge Base, 4) Rule Base.' },
          { id: 'fc_i3_2', topicId: 'ict_3_1', category: 'Application', front: 'Does a supermarket barcode store the product’s price?', back: 'No — it stores the unique product ID; EPOS looks up the current price in the store database.' },
        ],
        questions: [
          {
            id: 'q_i3_1', topicId: 'ict_3_1', unitId: 'ict_u3', difficulty: 'Extended',
            question: 'In an Expert System, which component applies logical IF-THEN rules to the knowledge base to reach a diagnosis?',
            options: ['Barcode scanner', 'Inference engine', 'Optical mark reader', 'Relational table'],
            correctIndex: 1,
            explanation: 'The inference engine acts as the reasoning search engine over the rule base and knowledge base.',
            marks: 2,
          },
          {
            id: 'q_i3_2', topicId: 'ict_3_1', unitId: 'ict_u3', difficulty: 'Core',
            question: 'At an EPOS checkout, what triggers an automatic restock order to the supplier?',
            options: [
              'Every single time 1 item is scanned',
              'When stock quantity drops to or below the preset re-order level',
              'Only when the shop closes at midnight',
              'When the receipt paper runs out',
            ],
            correctIndex: 1,
            explanation: 'EPOS compares remaining stock against the threshold re-order level and auto-orders the re-order quantity.',
            marks: 1,
          },
        ],
      },
      {
        id: 'ict_3_2',
        unitId: 'ict_u3',
        code: 'I3.2',
        title: 'Systems Life Cycle (SLC) & Changeover',
        subtitle: 'Observation/interviews/questionnaires, testing data types, changeover & documentation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Sequence all 6 stages of the Systems Life Cycle and pick fact-finding methods.',
          'Design test data covering Normal, Abnormal, Extreme, and Live data.',
          'Compare Direct, Parallel, Pilot, and Phased implementation methods.',
        ],
        keyTerms: [
          { term: 'Extreme Test Data', definition: 'Values right at the acceptable upper or lower boundaries (e.g., 0 or 100 for a 0–100 percentage mark).' },
          { term: 'Parallel Running', definition: 'Running both old and new IT systems simultaneously for a period to provide a backup if the new system fails.' },
        ],
        notes: [
          {
            heading: 'Systems Life Cycle & Changeover Comparison',
            summary: 'Stages in order: Analysis -> Design -> Development & Testing -> Implementation -> Documentation -> Evaluation.',
            comparison: {
              headers: ['Changeover Method', 'Advantage', 'Disadvantage'],
              rows: [
                ['Direct', 'Lowest cost; immediate new features', 'High risk if new system crashes (no backup)'],
                ['Parallel', 'Safe fallback to old system', 'Expensive — data must be entered twice'],
                ['Pilot', 'Tested in one branch before full rollout', 'Branches use incompatible systems temporarily'],
                ['Phased', 'Modules introduced one at a time safely', 'Slowest full deployment across the business'],
              ],
            },
            examinerTip: 'Distinguish Technical Documentation (for programmers/maintainers: code listings, ERDs, algorithms) from User Documentation (for end users: step-by-step how-to guides, FAQs, troubleshooting).',
          },
        ],
        flashcards: [
          { id: 'fc_i3_3', topicId: 'ict_3_2', category: 'Application', front: 'For valid exam scores 0–100, give an example of Normal, Extreme, and Abnormal test data.', back: 'Normal: 54; Extreme: 0 and 100; Abnormal: −5, 105, or "abc".' },
          { id: 'fc_i3_4', topicId: 'ict_3_2', category: 'Definition', front: 'What belongs in Technical Documentation vs User Documentation?', back: 'Technical: data dictionary, DFDs, program code for developers. User: installation guide, screenshots, error troubleshooting for staff.' },
        ],
        questions: [
          {
            id: 'q_i3_3', topicId: 'ict_3_2', unitId: 'ict_u3', difficulty: 'Core',
            question: 'Which changeover method runs the old and new software side by side to ensure zero data loss if errors occur?',
            options: ['Direct changeover', 'Parallel running', 'Pilot implementation', 'Alpha testing'],
            correctIndex: 1,
            explanation: 'Parallel running keeps the legacy system active alongside the new one until verified reliable.',
            marks: 1,
          },
          {
            id: 'q_i3_4', topicId: 'ict_3_2', unitId: 'ict_u3', difficulty: 'Extended',
            question: 'A field accepts integers from 1 to 12 (months). What type of test data is the number 12?',
            options: ['Abnormal data', 'Extreme data', 'Invalid string', 'Random data'],
            correctIndex: 1,
            explanation: '12 lies on the exact valid upper boundary, making it Extreme test data.',
            marks: 2,
          },
          {
            id: 'q_i3_5', topicId: 'ict_3_2', unitId: 'ict_u3', difficulty: 'Core',
            question: 'Which fact-finding method lets an analyst see how staff ACTUALLY perform a task without bias?',
            options: ['Questionnaire', 'Observation', 'Guessing', 'User manual'],
            correctIndex: 1,
            explanation: 'Observation lets the analyst watch genuine real-world workflows directly (though workers may behave differently while watched).',
            marks: 1,
          },
        ],
      },
      {
        id: 'ict_3_3',
        unitId: 'ict_u3',
        code: 'I3.3',
        title: 'Safety, Security, Encryption & eSafety',
        subtitle: 'Phishing, smishing, pharming, SSL/TLS certificates, firewalls & biometrics',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish phishing, smishing, vishing, and pharming attacks.',
          'Explain how asymmetric/symmetric encryption, digital certificates (HTTPS), and firewalls protect data.',
          'Apply eSafety principles and software copyright rules.',
        ],
        keyTerms: [
          { term: 'Phishing', definition: 'Sending fraudulent emails pretending to be legitimate organisations to trick users into revealing passwords or bank details.' },
          { term: 'Pharming', definition: 'Malicious code redirecting a user’s browser from a real URL to a fake lookalike website without clicking any email link.' },
          { term: 'Encryption', definition: 'Scrambling plaintext into unreadable ciphertext using a key so intercepted data cannot be understood without the decryption key.' },
        ],
        notes: [
          {
            heading: 'Cyber Threats & Layered Defences',
            summary: 'Encryption does NOT stop hackers intercepting data—it stops intercepted data from being understood!',
            points: [
              'Firewall: inspects incoming and outgoing network traffic against security rules, blocking unauthorised ports or IP addresses.',
              'Two-Factor Authentication (2FA): requires something you know (password) + something you have/are (OTP code or fingerprint).',
              'Digital Certificate / HTTPS: verifies the website’s identity via a trusted Certificate Authority and encrypts traffic using TLS.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_i3_5', topicId: 'ict_3_3', category: 'Definition', front: 'Phishing vs Pharming — what is the difference?', back: 'Phishing relies on the user clicking a link in a fake email; Pharming silently redirects the browser via poisoned DNS/hosts file even when the user types the real URL.' },
          { id: 'fc_i3_6', topicId: 'ict_3_3', category: 'Application', front: 'Does Encryption prevent hackers from intercepting network packets?', back: 'No — it ensures that even if packets are intercepted, the data is unreadable ciphertext without the key.' },
        ],
        questions: [
          {
            id: 'q_i3_6', topicId: 'ict_3_3', unitId: 'ict_u3', difficulty: 'Extended',
            question: 'A student types their bank’s exact correct URL into a browser, yet is silently sent to a fake phishing page. What attack has occurred?',
            options: ['Shoulder surfing', 'Pharming', 'Keylogging', 'Spyware printing'],
            correctIndex: 1,
            explanation: 'Pharming hijacks DNS/local host routing so even typing the legitimate URL lands on a spoofed site.',
            marks: 2,
          },
          {
            id: 'q_i3_7', topicId: 'ict_3_3', unitId: 'ict_u3', difficulty: 'Core',
            question: 'Which security feature stops unauthorised external traffic entering a company network while allowing permitted web traffic?',
            options: ['Firewall', 'Mail merge', 'Defragmenter', 'OCR'],
            correctIndex: 0,
            explanation: 'A firewall filters packets and blocks unauthorised inbound/outbound connections.',
            marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'ict_u4',
    number: 4,
    title: 'Data Manipulation, Spreadsheets & Web Authoring',
    description: 'Relational databases, validation vs verification, VLOOKUP/SUMIF/COUNTIF, HTML/CSS & mail merge.',
    topics: [
      {
        id: 'ict_4_1',
        unitId: 'ict_u4',
        code: 'I4.1',
        title: 'Databases, Validation & Verification',
        subtitle: 'Primary/foreign keys, relational tables, data types & validation vs verification',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain why relational databases beat flat-file databases (reduced redundancy, data integrity).',
          'Choose primary keys, foreign keys, and field data types (Text, Numeric, Boolean, Date).',
          'Apply validation checks (range, length, format, presence, check digit) and verification (double entry, visual check).',
        ],
        keyTerms: [
          { term: 'Primary Key', definition: 'A field containing a unique identifier for every single record in a table (e.g., StudentID).' },
          { term: 'Foreign Key', definition: 'A primary key from another table used to establish a one-to-many relationship between two tables.' },
          { term: 'Check Digit', definition: 'An extra digit calculated from preceding digits (e.g., in ISBNs or barcodes) to catch transposition/typing errors.' },
        ],
        notes: [
          {
            heading: 'Relational Databases & Data Accuracy',
            summary: 'Never store phone numbers as Integer—leading zeros (like 07700) get stripped! Store telephone numbers as Alphanumeric / Text.',
            comparison: {
              headers: ['Check Type', 'Purpose', 'Examples'],
              rows: [
                ['Validation', 'Checks data is reasonable/follows rules', 'Range check (0–100), Format check (LLNN), Presence check'],
                ['Verification', 'Checks data matches source document accurately', 'Double data entry, Visual proofreading check'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_i4_1', topicId: 'ict_4_1', category: 'Application', front: 'Why should phone numbers be stored as Text rather than Integer?', back: 'Because leading zeros (e.g., 0791...) are preserved in Text, whereas numeric fields strip leading zeros.' },
          { id: 'fc_i4_2', topicId: 'ict_4_1', category: 'Definition', front: 'Give two advantages of a Relational Database over a Flat-File Database.', back: '1) Eliminates duplicate data (saves storage), 2) Prevents update anomalies and ensures referential integrity.' },
        ],
        questions: [
          {
            id: 'q_i4_1', topicId: 'ict_4_1', unitId: 'ict_u4', difficulty: 'Core',
            question: 'Which validation check ensures a registration code always follows the pattern two letters followed by four digits (e.g., AB1234)?',
            options: ['Range check', 'Format (picture) check', 'Presence check', 'Check digit'],
            correctIndex: 1,
            explanation: 'A format check enforces a strict character pattern (e.g., LLDDDD).',
            marks: 1,
          },
          {
            id: 'q_i4_2', topicId: 'ict_4_1', unitId: 'ict_u4', difficulty: 'Extended',
            question: 'Which verification method requires typing a new password or bank account number twice so the system flags mismatches?',
            options: ['Range check', 'Double entry verification', 'Presence check', 'Lookup check'],
            correctIndex: 1,
            explanation: 'Double entry compares two independent inputs to catch transcription typos.',
            marks: 1,
          },
        ],
      },
      {
        id: 'ict_4_2',
        unitId: 'ict_u4',
        code: 'I4.2',
        title: 'Spreadsheets & Data Modelling',
        subtitle: 'Absolute ($A$1) vs relative references, IF, COUNTIF, SUMIF, VLOOKUP & graphs',
        estimatedMinutes: 16,
        learningObjectives: [
          'Use absolute cell references ($B$2) accurately when replicating formulas.',
          'Write and trace IF, COUNTIF, SUMIF, AVERAGE, and VLOOKUP formulas.',
          'Explain why spreadsheets are used for financial "what-if" modelling.',
        ],
        keyTerms: [
          { term: 'Absolute Cell Reference', definition: 'Fixing a row and/or column with dollar signs (e.g., $C$2) so it stays locked when copied/replicated across cells.' },
          { term: 'VLOOKUP', definition: 'Searches vertically down the first column of a lookup table and returns a matching value from a specified column.' },
        ],
        notes: [
          {
            heading: 'Essential Exam Spreadsheet Formulas',
            summary: 'Always start formulas with = and specify FALSE (exact match) as the 4th parameter in VLOOKUP when looking up product codes or grades!',
            formula: {
              label: 'Must-Know Paper 3 Functions',
              expression: '=VLOOKUP(A2, $E$2:$F$10, 2, FALSE)  |  =SUMIF(B2:B20, "Paid", C2:C20)',
              example: '=IF(D2>=50, "Pass", "Fail") checks D2 and outputs "Pass" if 50 or above.',
            },
            examinerTip: 'Never hardcode tax rates inside formulas if they sit in cell $B$1—reference $B$1 so changing one cell updates the whole model automatically!',
          },
        ],
        flashcards: [
          { id: 'fc_i4_3', topicId: 'ict_4_2', category: 'Formula', front: 'What does the 4th argument FALSE do in =VLOOKUP(A2, $D$2:$E$8, 2, FALSE)?', back: 'Forces an EXACT match on the lookup value A2 instead of an approximate match.' },
          { id: 'fc_i4_4', topicId: 'ict_4_2', category: 'Formula', front: 'When copying =B2*C1 down a column, how do you keep C1 fixed?', back: 'Use an absolute reference: =B2*$C$1.' },
        ],
        questions: [
          {
            id: 'q_i4_3', topicId: 'ict_4_2', unitId: 'ict_u4', difficulty: 'Core',
            question: 'Which spreadsheet function counts only cells in A1:A20 that meet the criteria ">50"?',
            options: ['=SUM(A1:A20)', '=COUNTIF(A1:A20, ">50")', '=VLOOKUP(">50", A1:A20, 1)', '=AVERAGE(A1:A20)'],
            correctIndex: 1,
            explanation: 'COUNTIF(range, criteria) counts cells matching the specified condition.',
            marks: 2,
          },
          {
            id: 'q_i4_4', topicId: 'ict_4_2', unitId: 'ict_u4', difficulty: 'Extended',
            question: 'In =VLOOKUP(B4, $G$2:$I$15, 3, FALSE), what does the number 3 specify?',
            options: [
              'Return the value from the 3rd column of the lookup range $G$2:$I$15',
              'Search for the lookup value inside the 3rd row of the range $G$2:$I$15',
              'Match up to 3 characters of cell B4 inside the first column of the table',
              'Round the matched numeric result to 3 decimal places automatically',
            ],
            correctIndex: 0,
            explanation: 'The col_index_num (3) tells Excel which column of the lookup range contains the return value (column I).',
            marks: 2,
          },
        ],
      },
      {
        id: 'ict_4_3',
        unitId: 'ict_u4',
        code: 'I4.3',
        title: 'Document Production, Mail Merge & Web Authoring',
        subtitle: 'Corporate house styles, mail merge workflow, HTML content layer vs CSS presentation layer',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain the purpose of corporate house style, headers/footers, widow/orphan control, and mail merge.',
          'Separate the 3 web development layers: Content (HTML), Presentation (CSS), and Behaviour (JavaScript).',
          'Explain why external stylesheets (.css) are used across multi-page websites.',
        ],
        keyTerms: [
          { term: 'Mail Merge', definition: 'Combining a standard master document template with a data source file to generate personalised letters or emails automatically.' },
          { term: 'External Stylesheet (CSS)', definition: 'A linked .css file controlling fonts, colours, and layout consistently across every page on a website.' },
        ],
        notes: [
          {
            heading: 'Three Layers of Web Development & Proofing',
            summary: 'Spellcheckers catch misspellings, NOT homophones or wrong words like "their/there" or "form/from"—human visual proofreading is still essential!',
            comparison: {
              headers: ['Web Layer', 'Language', 'Responsibility'],
              rows: [
                ['Content / Structure', 'HTML', 'Headings, paragraphs, tables, hyperlinks, images'],
                ['Presentation', 'CSS', 'Colours, fonts, borders, margins, backgrounds'],
                ['Behaviour', 'JavaScript', 'Interactive validation, menus, animations'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_i4_5', topicId: 'ict_4_3', category: 'Definition', front: 'Why can’t a spellchecker replace human proofreading?', back: 'Spellcheckers miss correctly spelled wrong words (e.g., "fro" instead of "for", or "there/their") and factual/layout errors.' },
          { id: 'fc_i4_6', topicId: 'ict_4_3', category: 'Application', front: 'What is the main advantage of an external CSS file over inline styles?', back: 'Changing one rule in the external .css file updates the appearance across every linked web page instantly.' },
        ],
        questions: [
          {
            id: 'q_i4_5', topicId: 'ict_4_3', unitId: 'ict_u4', difficulty: 'Core',
            question: 'Which two files are required to perform a Mail Merge?',
            options: [
              'An external CSS stylesheet and an HTML header template file',
              'A master template document (with merge fields) and a structured data source',
              'Two identical flat-file spreadsheets linked by an IF formula',
              'A finished PDF brochure and an unformatted plain-text spellcheck log',
            ],
            correctIndex: 1,
            explanation: 'Mail merge inserts records from a data source (e.g., CSV/database) into placeholders inside a master document.',
            marks: 1,
          },
          {
            id: 'q_i4_6', topicId: 'ict_4_3', unitId: 'ict_u4', difficulty: 'Core',
            question: 'Which web layer controls visual presentation such as background colour, font family, and table borders?',
            options: ['HTML Content Layer', 'CSS Presentation Layer', 'JavaScript Behaviour Layer', 'HTTP Transport Layer'],
            correctIndex: 1,
            explanation: 'Cascading Style Sheets (CSS) handle all visual formatting and presentation.',
            marks: 1,
          },
        ],
      },
    ],
  },
];
