import type { RevisionBlock } from '../../../types/study';

export const CS_ENRICHMENT: Record<string, RevisionBlock[]> = {
  cs_1_1: [
    {
      heading: 'Worked Binary, Two’s Complement & Logical Shift Examples',
      summary: 'Practise conversions by hand without guessing — Paper 1 forbids calculators!',
      points: [
        'Two’s complement negative (−42 in 8-bit): (1) write +42 = 00101010; (2) invert bits = 11010101; (3) add 1 = 11010110. Quick check: −128 + 64 + 16 + 4 + 2 = −42!',
        'Logical LEFT shift by 2 bits: 00001101 (13) → 00110100 (52 = 13 × 4). Shifting off the left MSB causes overflow.',
        'Logical RIGHT shift by 1 bit: divides by 2 (loses LSB → rounding/precision loss!).',
        'Binary addition carry rules: 1+0 = 1 · 1+1 = 0 carry 1 · 1+1+1 = 1 carry 1.',
      ],
    },
  ],
  cs_1_2: [
    {
      heading: 'Sound, Bitmap Images & Lossy vs Lossless Compression',
      summary: 'Know exact calculation units (bits vs bytes, ÷8, ÷1024 for KiB/MiB under IEC standard!).',
      formula: {
        label: 'File Size Formulas',
        expression: 'Image = width × height × colour depth (bits)   ·   Sound = sample rate × resolution × time (s)',
        example: '1000 × 800 px at 24-bit = 19,200,000 bits = 2,400,000 bytes (÷ 1024² ≈ 2.29 MiB).',
      },
      comparison: {
        headers: ['Compression', 'Data Lost?', 'Best Used For'],
        rows: [
          ['Lossless (PNG, ZIP, RLE)', 'NONE (exact original restored)', 'Code, text, spreadsheets, medical scans'],
          ['Lossy (JPEG, MP3, MP4)', 'YES (drops imperceptible detail)', 'Streaming video, photos, music'],
        ],
      },
    },
  ],
  cs_1_3: [
    {
      heading: 'Packet Switching, Error Detection & Symmetric vs Asymmetric Encryption',
      summary: 'Clearly separate HOW transmission checks errors from HOW encryption keeps data secret.',
      points: [
        'Packet structure: Header (source/dest IP, packet #, checksum) · Payload (actual data) · Trailer (end marker/error check). Routers may send packets along different routes; destination reorders them using sequence numbers.',
        'Check digit (e.g. ISBN-13) catches human typing errors (transposition, wrong digit). Parity bit catches odd numbers of flipped bits (misses even-bit swaps!). ARQ uses timeout + acknowledgement + resend.',
        'Asymmetric encryption: receiver publishes PUBLIC KEY (encrypts data); receiver keeps PRIVATE KEY secret (decrypts data) — solves the key-exchange problem!',
      ],
    },
  ],
  cs_2_1: [
    {
      heading: 'CPU Performance Factors & FDE Register Trace',
      summary: 'Explain precisely why clock speed, cores, and cache change execution throughput.',
      points: [
        'Register roles: PC (address of NEXT instruction) · MAR (address being read/written in RAM) · MDR (data just fetched or about to be written) · CIR (current instruction being decoded) · ACC (running ALU arithmetic results).',
        'Clock speed: cycles per second (GHz) — more instructions fetched per second (but more heat/power!).',
        'Cache memory: super-fast tiny memory inside CPU storing frequently used instructions/data so CPU waits less on slow RAM.',
        'Multiple cores: allows parallel instruction execution (note: doubling cores rarely doubles speed due to shared bus/sync overhead).',
      ],
    },
  ],
  cs_2_2: [
    {
      heading: 'RAM vs ROM, Virtual Memory & Embedded Sensor Loops',
      summary: 'Match every hardware component to its volatility and exact role in the system.',
      comparison: {
        headers: ['Memory / Storage', 'Volatility', 'Primary Purpose'],
        rows: [
          ['RAM', 'Volatile (lost on power-off)', 'Running OS, apps & active data'],
          ['ROM', 'Non-volatile (permanent)', 'BIOS / bootstrap startup instructions'],
          ['SSD / HDD / Optical', 'Non-volatile secondary', 'Long-term user files & software'],
        ],
      },
      points: [
        'Virtual memory: when RAM fills up, OS swaps inactive pages onto secondary storage (HDD/SSD). Heavy swapping slows the computer down sharply (“disk thrashing”).',
        'Sensor feedback loop: Sensor measures analogue physical data → ADC converts to digital → Microprocessor compares to preset threshold → sends signal via DAC/actuator to adjust motor/heater/valve.',
      ],
    },
  ],
  cs_2_3: [
    {
      heading: 'IPv4 vs IPv6, MAC Addresses & Router Role',
      summary: 'Distinguish permanent hardware identity (MAC) from changeable network location (IP).',
      points: [
        'MAC address: 48-bit (6 hex pairs), burned into NIC at factory, globally unique, rarely changes (used locally inside LAN switches).',
        'IPv4: 32-bit (4 denary groups 0–255, ~4.3 billion addresses, running out). IPv6: 128-bit (8 hex groups, huge address space).',
        'Router assigns local private IPs (via DHCP) and forwards data packets between different networks (LAN ↔ Internet) using routing tables.',
      ],
    },
  ],
  cs_3_1_sys: [
    {
      heading: 'Operating System Jobs & Compiler vs Interpreter Trade-offs',
      summary: 'An interrupt pauses the CPU cleanly to handle urgent events (e.g. keystroke, divide-by-zero, printer out of paper).',
      points: [
        'Core OS functions: memory management, multitasking/scheduling, peripheral driver management, file management, user accounts/security, GUI/CLI.',
        'Compiler: translates WHOLE program into standalone executable machine code ONCE → fast run-time & hides source code, but lists all errors only after compiling.',
        'Interpreter: translates & runs ONE line at a time → easier debugging (stops at first error), portable, but slower execution and requires interpreter installed.',
      ],
    },
  ],
  cs_3_2: [
    {
      heading: 'How Loading a Web Page Works (DNS → HTTP/S → HTML)',
      summary: 'Memorise this 5-step sequence for guaranteed full marks on Paper 1 internet questions.',
      points: [
        '1) User enters URL in browser. 2) Browser asks DNS server to translate domain name into an IP address.',
        '3) Browser connects to web server IP using HTTP (or TLS-encrypted HTTPS). 4) Server sends back HTML/CSS/JS files.',
        '5) Browser renders the webpage visually. Session cookies stay only in RAM until browser closes; persistent cookies store login/preferences on disk.',
        'Digital currency / blockchain: decentralised ledger where each block stores transactions, timestamp, own hash, and PREVIOUS block’s hash — making tampering immediately obvious.',
      ],
    },
  ],
  cs_3_3: [
    {
      heading: 'Cyber Security Defences & Threat Comparison',
      summary: 'Match every attack directly to the exact technical AND human countermeasure.',
      comparison: {
        headers: ['Threat', 'How It Works', 'Best Defence'],
        rows: [
          ['Phishing / Pharming', 'Fake email or DNS redirect to spoof site', 'Check URL/HTTPS, staff training, anti-phishing'],
          ['DDoS', 'Botnet floods server with fake requests', 'Firewall, rate-limiting, proxy/CDN filter'],
          ['Ransomware / Malware', 'Encrypts files or steals data secretly', 'Updated anti-malware, offline backups, patching'],
          ['Brute-force / SQLi', 'Guesses passwords or injects SQL code', '2FA, strong passwords, parameterised queries'],
        ],
      },
      points: [
        'AI systems combine a knowledge base, rules base, inference engine, and interface (expert systems) — OR machine learning models trained on labelled/unlabelled datasets.',
      ],
    },
  ],
  cs_4_1_pd: [
    {
      heading: 'Program Development Life Cycle & Decomposition',
      summary: 'Structure every coding solution cleanly before writing a single line of pseudocode.',
      points: [
        '4 PDLC stages: (1) Analysis (abstraction, decomposition, requirements), (2) Design (flowcharts, pseudocode, structure diagrams), (3) Coding (modular writing & iterative testing), (4) Testing (normal, abnormal, extreme, boundary data).',
        'Flowchart shapes: Oval = Start/Stop · Parallelogram = Input/Output · Rectangle = Process/Assignment · Diamond = Decision (always YES & NO branches!).',
      ],
    },
  ],
  cs_3_1: [
    {
      heading: 'Linear Search, Bubble Sort & Trace Table Rules',
      summary: 'Trace tables require disciplined row-by-row updates — never skip iterations mentally!',
      points: [
        'Linear search: checks every item from index 0 to end until found (works on UNSORTED lists; O(n) worst case).',
        'Bubble sort: compares adjacent pairs, swaps if out of order, sets Swapped ← TRUE. Stops early when a FULL pass completes with Swapped = FALSE!',
        'Trace table tip: write ONLY the changed variable value on a row (or clearly follow paper format), and include an OUTPUT column showing printed items in exact order.',
      ],
    },
  ],
  cs_4_3: [
    {
      heading: 'Validation vs Verification + Test Data Types',
      summary: 'Validation checks if data is REASONABLE; verification checks if data was COPIED ACCURATELY.',
      points: [
        'Validation types: Range (0–100), Length (8 chars), Type (integer), Presence (not blank), Format (DD/MM/YYYY), Check digit.',
        'Verification types: Double entry (enter password twice) and Visual check (human proofreading against original form).',
        'Test data for valid age 18–65: Normal (30) · Abnormal/Erroneous (−5, “abc”) · Extreme (18, 65) · Boundary (17 rejected, 18 accepted; 65 accepted, 66 rejected).',
      ],
    },
  ],
  cs_5_1: [
    {
      heading: 'Picking the Right Loop & Procedures vs Functions',
      summary: 'Match loop type directly to how many iterations are known beforehand.',
      points: [
        'FOR … NEXT: fixed count known in advance (e.g. loop 1..30 students).',
        'WHILE … DO … ENDWHILE: condition checked BEFORE body (may run 0 times!).',
        'REPEAT … UNTIL: condition checked AFTER body (ALWAYS runs at least 1 time — great for input validation!).',
        'Procedure performs an action and returns NO value; Function computes and RETURNS a single value via RETURN. File handling MUST always CLOSEFILE after OPENFILE/READFILE/WRITEFILE.',
      ],
    },
  ],
  cs_5_2: [
    {
      heading: 'Pseudocode Patterns for 1D/2D Arrays & Strings',
      summary: 'Cambridge Paper 2 pseudocode uses 1-based indexing (e.g. Scores[1:10]) unless stated otherwise — ALWAYS check the question!',
      points: [
        '2D array traversal uses nested FOR loops: outer loop over rows (1 TO NumRows), inner loop over columns (1 TO NumCols).',
        'String helpers: LENGTH(s), SUBSTRING(s, start, count), UCASE(s), LCASE(s). Example: SUBSTRING("IGCSE", 2, 3) returns "GCS".',
        'Common 15-mark scenario tips: initialise totals to 0, initialise Max to first element (NOT 0, in case all values are negative!), use meaningful variable names, and add brief comments.',
      ],
    },
  ],
  cs_4_1: [
    {
      heading: 'SQL Query Template & Primary Key Rules',
      summary: 'SQL marks are strictly awarded for exact keyword spelling and matching data types.',
      points: [
        'Standard template: SELECT Col1, Col2 FROM TableName WHERE Condition ORDER BY Col1 DESC;',
        'Aggregate functions: COUNT(*), SUM(Price), AVG(Mark), MAX(Score), MIN(Age).',
        'Primary key uniquely identifies every record (cannot be NULL or duplicated!). Text filters go in single quotes (e.g. WHERE Country = \'Egypt\'); numeric filters do NOT.',
        'Watch operator logic: AND requires BOTH conditions true; OR accepts either.',
      ],
    },
  ],
  cs_6_2: [
    {
      heading: 'Boolean Logic & Truth Table Checklist (Paper 1)',
      summary: 'Complete intermediate columns (e.g. NOT A, A AND B) so you never lose track of a 3-input expression.',
      comparison: {
        headers: ['Gate', 'Outputs 1 Only When…', 'Key Rule'],
        rows: [
          ['AND / NAND', 'Both 1 / NOT both 1', 'NAND is inverted AND'],
          ['OR / NOR', 'At least one 1 / Both 0', 'NOR is inverted OR'],
          ['XOR', 'Inputs are DIFFERENT', '0,1 → 1 · 1,0 → 1 · same → 0'],
          ['NOT', 'Single input is 0', 'Flips 0 ↔ 1'],
        ],
      },
      points: [
        'Row count rule: 2 inputs = 2² = 4 rows · 3 inputs = 2³ = 8 rows. Always fill inputs in neat binary counting order (000 → 111) so no combination is missed!',
      ],
    },
  ],
};
