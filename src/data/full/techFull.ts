import type { SyllabusUnit } from '../../types/study';
import { ICT_UNITS as EXPANDED_ICT_BASE } from '../ictUnits';

export const CS_UNITS: SyllabusUnit[] = [
  {
    id: 'cs_u1',
    number: 1,
    title: 'Data Representation & Transmission',
    description: 'Binary, hexadecimal, overflow, text/images/sound, compression, packets, error checking & encryption.',
    topics: [
      {
        id: 'cs_1_1',
        unitId: 'cs_u1',
        code: 'CS1.1',
        title: 'Binary, Hexadecimal & Overflow',
        subtitle: 'Number base conversions, logical shifts, two’s complement & overflow errors',
        estimatedMinutes: 15,
        learningObjectives: [
          'Convert between denary, 8-bit binary, and hexadecimal.',
          'Add two 8-bit binary integers and identify overflow beyond 255.',
          'Apply logical left/right shifts (×2ⁿ / ÷2ⁿ) and represent negative integers using two’s complement.',
        ],
        keyTerms: [
          { term: 'Two’s Complement', definition: 'Invert all bits and add 1 to represent negative binary integers (MSB = −128 in 8-bit).' },
          { term: 'Overflow Error', definition: 'Occurs when a binary addition produces a carry out of the most significant bit that exceeds 8 bits.' },
          { term: 'Hexadecimal', definition: 'Base-16 shorthand (4 bits per hex digit) used for MAC addresses, HTML colours, and memory dumps.' },
        ],
        notes: [
          {
            heading: 'Why Programmers Use Hexadecimal',
            summary: 'Computers execute binary; programmers display hexadecimal because 1 hex digit cleanly encodes 4 binary bits.',
            points: [
              'Shorter and far less error-prone to read/debug than long strings of 1s and 0s.',
              'Used in MAC addresses, IPv6, RGB #FF00AA colour codes, and assembly memory dumps.',
              'To convert Binary → Hex: split into 4-bit nibbles from the RIGHT (pad left with 0s), then map 0–9 and A (10)–F (15).',
              'Logical shifts: shifting LEFT by n bits multiplies by 2ⁿ; shifting RIGHT divides by 2ⁿ (trailing bits lost cause precision loss).',
            ],
            comparison: {
              headers: ['Representation', 'Range / Bit Rule', 'Common Exam Pitfall'],
              rows: [
                ['Unsigned 8-bit Binary', '0 to 255 (128, 64, 32, 16, 8, 4, 2, 1)', 'Carry out of bit 7 = overflow error'],
                ['Two’s Complement 8-bit', '−128 to +127 (MSB is −128)', 'Invert all bits AND add 1 for negatives'],
                ['Hexadecimal (Base-16)', '1 hex digit = 4 binary bits (0–9, A–F)', 'Forgetting A=10, B=11, …, F=15'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/tech_binary_hex_map.svg',
              alt: 'Cartoon diagram splitting an 8-bit binary byte into two 4-bit nibbles with 8-4-2-1 weights to convert to hexadecimal',
              caption: 'Split any 8-bit byte into two 4-bit nibbles (8-4-2-1) to read hexadecimal digits directly (10–15 = A–F).',
            },
            examinerTip: 'For overflow questions, state BOTH: the result requires more than 8 bits (> 255 unsigned) AND the extra carry bit cannot be stored in the 8-bit register.',
          },
        ],
        flashcards: [
          { id: 'fc_cs1_1', topicId: 'cs_1_1', category: 'Application', front: 'Convert hexadecimal 2F to denary.', back: '(2 × 16) + 15 = 47.' },
          { id: 'fc_cs1_1b', topicId: 'cs_1_1', category: 'Application', front: 'Convert −18 to 8-bit two’s complement.', back: '+18 = 00010010 → invert = 11101101 → add 1 = 11101110.' },
        ],
        questions: [
          {
            id: 'q_cs1_1', topicId: 'cs_1_1', unitId: 'cs_u1', difficulty: 'Core',
            question: 'What is the denary value of hexadecimal 3A?',
            options: ['46', '58', '60', '310'], correctIndex: 1,
            explanation: '(3 × 16) + 10 = 58.', marks: 1,
          },
          {
            id: 'q_cs1_1b', topicId: 'cs_1_1', unitId: 'cs_u1', difficulty: 'Extended',
            question: 'What arithmetic effect does a logical shift left by 2 places have on an unsigned binary integer?',
            options: ['Divides by 2', 'Multiplies by 2', 'Multiplies by 4', 'Divides by 4'], correctIndex: 2,
            explanation: 'Each left shift multiplies by 2; 2 shifts multiply by 2² = 4.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_1_2',
        unitId: 'cs_u1',
        code: 'CS1.2',
        title: 'Text, Images, Sound & Compression',
        subtitle: 'ASCII vs Unicode, resolution, colour depth, sample rate & lossy vs lossless compression',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare 7-bit ASCII (128 chars) with Unicode (global scripts & emojis).',
          'Calculate image and sound file sizes from resolution, colour depth, sample rate & bit depth.',
          'Evaluate lossy (MP3, JPEG) vs lossless (PNG, RLE, ZIP) compression.',
        ],
        keyTerms: [
          { term: 'Sampling Rate', definition: 'Number of sound amplitude samples recorded per second, measured in Hertz (Hz).' },
          { term: 'Lossless Compression', definition: 'Reduces file size without removing data so the exact original file can be reconstructed (e.g. RLE).' },
        ],
        notes: [
          {
            heading: 'File Size Calculations',
            summary: '1 KiB = 1024 bytes; remember to divide bits by 8 to obtain bytes.',
            comparison: {
              headers: ['Compression Type', 'How It Works', 'Best Used For'],
              rows: [
                ['Lossy (MP3, JPEG)', 'Permanently removes redundant/less perceptible detail', 'Photos, music, streaming video (much smaller files)'],
                ['Lossless (PNG, RLE, ZIP)', 'Re-encodes repeated patterns; zero data lost', 'Source code, executables, documents, databases'],
                ['RLE (Run-Length Encoding)', 'Replaces consecutive identical pixels/chars with count + value', 'Simple logos and icons with large flat-colour blocks'],
              ],
            },
            formula: {
              label: 'Image & Sound Size',
              expression: 'Image (bits) = Width × Height × Colour Depth  |  Sound (bits) = Sample Rate × Resolution × Duration',
              example: '1000 × 800 px at 24-bit colour = 19,200,000 bits = 2,400,000 bytes (÷ 1024 = 2343.75 KiB).',
            },
            examinerTip: 'Cambridge uses binary prefixes: 1 KiB = 1024 bytes, 1 MiB = 1024 KiB. Always show bits → bytes (÷ 8) → KiB (÷ 1024) step by step.',
          },
        ],
        flashcards: [
          { id: 'fc_cs1_2', topicId: 'cs_1_2', category: 'Evaluation', front: 'Why must executable code use lossless rather than lossy compression?', back: 'Losing even a single bit would corrupt instructions and prevent the program from running.' },
        ],
        questions: [
          {
            id: 'q_cs1_2', topicId: 'cs_1_2', unitId: 'cs_u1', difficulty: 'Extended',
            question: 'Why does Unicode require more bits per character than ASCII?',
            options: [
              'ASCII uses variable-length encoding that cannot represent punctuation marks',
              'Unicode encodes thousands of characters across global scripts and emojis',
              'Unicode always applies lossless compression before saving plain-text files',
              'ASCII reserves all 7 bits exclusively for unsigned integer calculations',
            ], correctIndex: 1,
            explanation: 'ASCII covers 128 English characters; Unicode uses 16–32 bits to encode world scripts and symbols.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_1_3',
        unitId: 'cs_u1',
        code: 'CS1.3',
        title: 'Data Transmission, Error Detection & Encryption',
        subtitle: 'Serial vs parallel, packet switching, parity/checksum/check digit/ARQ & asymmetric encryption',
        estimatedMinutes: 16,
        learningObjectives: [
          'Explain packet structure (header, payload, trailer) and router-based packet switching.',
          'Compare serial vs parallel transmission and simplex, half-duplex, and full-duplex modes.',
          'Explain parity bits, checksums, echo checks, check digits, ARQ, and symmetric vs asymmetric encryption.',
        ],
        keyTerms: [
          { term: 'Data Skew', definition: 'Signal timing drift across multiple parallel wires over long distances.' },
          { term: 'Asymmetric Encryption', definition: 'Uses a public key to encrypt data and a paired private key to decrypt it.' },
        ],
        notes: [
          {
            heading: 'Error Detection Methods',
            summary: 'Parity bits catch single-bit flips (two flipped bits cancel out!); check digits detect human typing errors.',
            comparison: {
              headers: ['Error Check', 'How It Detects Errors', 'Limitation'],
              rows: [
                ['Parity Bit (Even/Odd)', 'Counts 1s in each byte; adds parity bit so total is even/odd', 'Misses an even number of flipped bits (transposition)'],
                ['Checksum', 'Sender sends sum of data block; receiver recalculates & compares', 'Detects corruption but cannot locate which bit flipped'],
                ['ARQ (Auto Repeat Request)', 'Uses ACK/NACK and timeout timer to re-send lost packets', 'Slower over high-latency links'],
                ['Check Digit (ISBN/UPC)', 'Final digit calculated by formula from preceding digits', 'Catches human typing & digit-swap errors at entry'],
              ],
            },
            points: [
              'Packet structure: Header (sender IP, receiver IP, packet number), Payload (chunk of data), Trailer (checksum/EOF marker).',
              'Transmission modes: Simplex (1-way, e.g. keyboard→PC), Half-duplex (both ways, one at a time, e.g. walkie-talkie), Full-duplex (simultaneous, e.g. phone call).',
              'Symmetric encryption shares 1 key (fast, key-intercept risk); Asymmetric uses Public key (encrypt) + Private key (decrypt).',
            ],
            examinerTip: 'When explaining ARQ (Automatic Repeat Request), always mention acknowledgement (ACK/NACK) AND timeout before retransmission.',
          },
        ],
        flashcards: [
          { id: 'fc_cs1_3', topicId: 'cs_1_3', category: 'Definition', front: 'Why is serial USB faster in practice than parallel over long cables?', back: 'Serial avoids crosstalk and skew between parallel wires, allowing much higher clock frequencies.' },
        ],
        questions: [
          {
            id: 'q_cs1_3', topicId: 'cs_1_3', unitId: 'cs_u1', difficulty: 'Extended',
            question: 'In asymmetric encryption, which key must the sender use to encrypt a confidential message for Bob?',
            options: ['Sender’s public key', 'Bob’s public key', 'Bob’s private key', 'Sender’s private key'], correctIndex: 1,
            explanation: 'Anyone can encrypt with Bob’s public key, and only Bob’s private key can decrypt it.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u2',
    number: 2,
    title: 'Hardware & Network Architecture',
    description: 'Von Neumann CPU, Fetch-Decode-Execute, memory, storage, sensors & network hardware.',
    topics: [
      {
        id: 'cs_2_1',
        unitId: 'cs_u2',
        code: 'CS2.1',
        title: 'CPU Architecture & Fetch-Decode-Execute',
        subtitle: 'ALU, CU, PC, MAR, MDR, CIR, ACC, buses, cache, cores & embedded systems',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace the Fetch-Decode-Execute cycle across PC, MAR, MDR, CIR, CU, ALU, and ACC.',
          'Explain address bus (unidirectional), data bus (bidirectional), and control bus roles.',
          'Evaluate how clock speed, cache size, and multi-core processors affect CPU performance.',
        ],
        keyTerms: [
          { term: 'Program Counter (PC)', definition: 'Holds the memory address of the next instruction to be fetched.' },
          { term: 'MAR & MDR', definition: 'MAR holds the address being read/written; MDR holds the data fetched from or written to RAM.' },
          { term: 'Cache Memory', definition: 'Fast SRAM on the CPU storing frequently used instructions to reduce RAM bottlenecks.' },
        ],
        notes: [
          {
            heading: 'Von Neumann Architecture & Fetch–Decode–Execute Cycle',
            summary: 'Both instructions AND data are stored together in Main Memory (RAM) and travel across three system buses during each clock cycle: Fetch → Decode → Execute.',
            points: [
              '1) FETCH: PC copies the next instruction address into MAR → address travels along the unidirectional Address Bus → RAM returns the instruction along the bidirectional Data Bus into MDR → copied to CIR while PC increments (+1).',
              '2) DECODE: The Control Unit (CU) interprets the opcode (action) and operand (data/address) stored inside the CIR.',
              '3) EXECUTE: The ALU performs arithmetic (+ − × ÷) or logic (AND/OR/NOT) and saves the result in the Accumulator (ACC).',
              'Performance boosters: higher clock speed (more cycles/sec), more cores (parallel instructions), and larger CPU cache (faster than RAM!).',
            ],
            comparison: {
              headers: ['System Bus', 'Direction', 'What It Carries'],
              rows: [
                ['Address Bus', 'Unidirectional (CPU → RAM)', 'Memory addresses of data or instructions'],
                ['Data Bus', 'Bidirectional (CPU ⟷ RAM)', 'Actual binary data and instruction codes'],
                ['Control Bus', 'Bidirectional', 'Read/write/clock/interrupt control signals'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/cs_cpu_fde_cycle.svg',
              alt: 'Illustrated Von Neumann CPU showing CU, ALU, registers, buses, RAM, and 3-step Fetch-Decode-Execute bar',
              caption: 'Von Neumann CPU diagram: PC→MAR→MDR→CIR fetch path plus buses to RAM.',
            },
            examinerTip:
              'Classic exam mark: Always specify the direction of each bus ("unidirectional" for Address Bus, "bidirectional" for Data Bus) and state that RAM holds BOTH data and instructions together.',
          },
        ],
        flashcards: [
          { id: 'fc_cs2_1', topicId: 'cs_2_1', category: 'Definition', front: 'Which bus is unidirectional and why?', back: 'The Address Bus—addresses only travel one way from CPU (MAR) to RAM/I-O.' },
        ],
        questions: [
          {
            id: 'q_cs2_1', topicId: 'cs_2_1', unitId: 'cs_u2', difficulty: 'Extended',
            question: 'Which register holds the memory address of the NEXT instruction to be fetched?',
            options: ['CIR', 'ACC', 'PC', 'MDR'], correctIndex: 2,
            explanation: 'The Program Counter (PC) tracks the next instruction address.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_2_2',
        unitId: 'cs_u2',
        code: 'CS2.2',
        title: 'Input, Output, Sensors & Virtual Memory',
        subtitle: 'Actuators, sensors, optical/magnetic/SSD storage, cloud & virtual memory paging',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain how sensors + ADC feed real-time control loops.',
          'Compare primary memory (RAM/ROM) and secondary storage (HDD/SSD/Optical) including virtual memory.',
        ],
        keyTerms: [
          { term: 'Virtual Memory', definition: 'Using part of secondary storage as an extension of RAM by swapping inactive pages when RAM is full.' },
        ],
        notes: [
          {
            heading: 'Storage & Virtual Memory Trade-offs',
            summary: 'Excessive paging between RAM and HDD/SSD causes disk thrashing and slows execution.',
            comparison: {
              headers: ['Storage Type', 'Technology & Moving Parts', 'Pros & Trade-offs'],
              rows: [
                ['Magnetic (HDD)', 'Spinning platters + read/write head', 'Cheap per TiB; slower, fragile if dropped'],
                ['Solid-State (SSD)', 'NAND flash memory, no moving parts', 'Very fast boot/load, silent, shock-resistant; costlier/GB'],
                ['Optical (CD/DVD/Blu-ray)', 'Laser pits & lands on polycarbonate disc', 'Cheap archival/distribution; low speed & capacity'],
              ],
            },
            points: [
              'Primary memory: RAM (volatile, holds active OS/programs/data) vs ROM (non-volatile, holds BIOS/bootstrap startup code).',
              'Cloud storage stores files on remote servers accessible anywhere over the internet (scalable, but relies on connectivity & trust).',
              'Sensors measure physical analogue values; an ADC (Analogue-to-Digital Converter) converts voltage to binary for the microprocessor.',
            ],
            examinerTip: 'Always state that RAM is volatile (loses data when power is off) and ROM is non-volatile (retains instructions without power).',
          },
        ],
        flashcards: [
          { id: 'fc_cs2_2', topicId: 'cs_2_2', category: 'Definition', front: 'Why is virtual memory needed when running many large programs?', back: 'It temporarily moves inactive pages from full RAM onto secondary storage so active programs can keep running.' },
        ],
        questions: [
          {
            id: 'q_cs2_2', topicId: 'cs_2_2', unitId: 'cs_u2', difficulty: 'Core',
            question: 'Why does a computer need an ADC when reading temperature from a thermistor?',
            options: [
              'To amplify weak thermistor current before passing it to an actuator',
              'To convert continuous analogue sensor voltage into binary digital data',
              'To convert stored digital thresholds back into analogue voltage levels',
              'To store sampled temperature readings permanently inside cache memory',
            ], correctIndex: 1,
            explanation: 'CPUs process discrete digital signals, whereas physical sensors output analogue voltages.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_2_3',
        unitId: 'cs_u2',
        code: 'CS2.3',
        title: 'Network Hardware & IP/MAC Addressing',
        subtitle: 'NIC, routers, IPv4 vs IPv6, static vs dynamic IP & MAC addresses',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish permanent hardware MAC addresses from hierarchical, routable IP addresses.',
          'Explain the role of routers in inspecting IP headers and forwarding packets across networks.',
        ],
        keyTerms: [
          { term: 'MAC Address', definition: '48-bit hexadecimal physical address burned into a NIC at manufacture.' },
          { term: 'Router', definition: 'Forwards data packets between different networks using IP routing tables.' },
        ],
        notes: [
          {
            heading: 'IPv4 vs IPv6',
            summary: 'IPv4 uses 32 bits (~4.3 billion addresses); IPv6 uses 128-bit hexadecimal groups to prevent address exhaustion.',
            comparison: {
              headers: ['Address Type', 'Format & Bits', 'Key Feature'],
              rows: [
                ['MAC Address', '48-bit hex (e.g. 00:1A:2B:3C:4D:5E)', 'Permanent hardware ID on NIC; identifies device on LAN'],
                ['IPv4 Address', '32-bit denary (4 × 0–255)', 'Routable across internet; running out of unique addresses'],
                ['IPv6 Address', '128-bit hex (8 × 16-bit groups)', 'Virtually unlimited addresses; faster routing & built-in security'],
              ],
            },
            points: [
              'Static IP never changes (used for web servers, DNS servers, remote hosting); Dynamic IP is assigned temporarily by DHCP/ISP.',
              'A Router connects different networks (e.g. home LAN to internet) by reading destination IP headers and choosing the best route.',
            ],
            examinerTip: 'Remember: MAC addresses are assigned by the MANUFACTURER; IP addresses are assigned by the NETWORK / ISP.',
          },
        ],
        flashcards: [
          { id: 'fc_cs2_3', topicId: 'cs_2_3', category: 'Definition', front: 'Compare MAC and IP addresses.', back: 'MAC is fixed to the NIC hardware on a local LAN; IP is assigned by the network/ISP and changes with location.' },
        ],
        questions: [
          {
            id: 'q_cs2_3', topicId: 'cs_2_3', unitId: 'cs_u2', difficulty: 'Core',
            question: 'How many bits are in an IPv6 address?',
            options: ['32 bits', '48 bits', '64 bits', '128 bits'], correctIndex: 3,
            explanation: 'IPv6 uses 128-bit addresses written as eight 16-bit hex blocks.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u3',
    number: 3,
    title: 'Software, Internet & Cyber Security',
    description: 'OS interrupts, compilers vs interpreters, DNS/HTTP, malware, firewalls & automated/AI systems.',
    topics: [
      {
        id: 'cs_3_1_sys',
        unitId: 'cs_u3',
        code: 'CS3.1',
        title: 'Operating Systems, Interrupts & Translators',
        subtitle: 'OS functions, hardware/software interrupts, compiler vs interpreter & IDEs',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain OS tasks: memory management, multitasking, peripheral drivers, security, and user interface.',
          'Trace how an interrupt pauses execution, pushes registers to the stack, runs an ISR, and resumes.',
          'Compare compilers, interpreters, and assemblers.',
        ],
        keyTerms: [
          { term: 'Interrupt Service Routine (ISR)', definition: 'Special handler code executed when a priority hardware or software interrupt occurs.' },
          { term: 'Compiler vs Interpreter', definition: 'Compiler translates the whole program into an .exe once; interpreter translates and executes line-by-line.' },
        ],
        notes: [
          {
            heading: 'Compiler vs Interpreter',
            summary: 'Use interpreters during development for immediate error feedback; use compilers for final release so users run fast machine code without source code.',
            comparison: {
              headers: ['Translator', 'How It Translates', 'Key Exam Advantage / Disadvantage'],
              rows: [
                ['Compiler', 'Translates entire source code at once into executable', 'Fast runtime & hides source code; reports all errors at end'],
                ['Interpreter', 'Translates & executes one line at a time', 'Stops at first error (great debugging); slower & needs interpreter'],
                ['Assembler', 'Translates low-level assembly into machine code', '1-to-1 with CPU instructions; hardware-specific'],
              ],
            },
            points: [
              'Core OS functions: multitasking, memory management, interrupt handling, peripheral drivers, file management, user accounts & UI.',
              'Interrupt cycle: device/error raises interrupt → CPU finishes current instruction → pushes PC & registers to stack → runs ISR → pops stack and resumes.',
            ],
            examinerTip: 'Never say "a compiler fixes errors" — it only REPORTS syntax errors once translation of the whole file finishes.',
          },
        ],
        flashcards: [
          { id: 'fc_cs3_1s', topicId: 'cs_3_1_sys', category: 'Evaluation', front: 'Give one advantage of compiling a program before distribution.', back: 'Runs faster as machine code, requires no translator on user machines, and hides source code.' },
        ],
        questions: [
          {
            id: 'q_cs3_1s', topicId: 'cs_3_1_sys', unitId: 'cs_u3', difficulty: 'Extended',
            question: 'What happens immediately when the CPU services a higher-priority interrupt?',
            options: [
              'The running process is deleted permanently from main memory (RAM)',
              'Current register and PC values are pushed onto the stack before the ISR',
              'The ALU resets all clock cycles and re-compiles the operating system',
              'The program counter jumps back to address zero to restart BIOS boot',
            ], correctIndex: 1,
            explanation: 'Saving state on the stack lets the CPU resume the original task cleanly after the ISR finishes.', marks: 2,
          },
        ],
      },
      {
        id: 'cs_3_2',
        unitId: 'cs_u3',
        code: 'CS3.2',
        title: 'The Internet, DNS, Cookies & Digital Currency',
        subtitle: 'URLs, HTTP/HTTPS TLS handshake, DNS resolution, session vs persistent cookies & blockchain',
        estimatedMinutes: 15,
        learningObjectives: [
          'Trace how a browser resolves a URL via DNS and requests HTML over HTTP/HTTPS.',
          'Compare session and persistent cookies and explain distributed blockchain ledgers.',
        ],
        keyTerms: [
          { term: 'DNS (Domain Name System)', definition: 'Translates human-readable domain names into IP addresses.' },
          { term: 'Blockchain', definition: 'Decentralised, cryptographically linked ledger where altering a block invalidates subsequent hashes.' },
        ],
        notes: [
          {
            heading: 'HTTP vs HTTPS',
            summary: 'HTTPS uses SSL/TLS digital certificates and encryption to authenticate servers and protect data in transit.',
            points: [
              'URL anatomy: Protocol (https://) + Domain Name (openrevise.ai.studio) + Path (/notes/physics).',
              'DNS lookup: browser checks cache → queries DNS server → receives server IP → opens HTTPS (TLS handshake) → requests HTML/CSS/JS.',
              'Session cookies live in RAM and vanish when the browser closes; Persistent cookies stay on disk until expiry (login prefs, baskets).',
              'Blockchain links timestamped transaction blocks using cryptographic hashes across a decentralised peer-to-peer network (tamper-evident).',
            ],
            examinerTip: 'Mention the SSL/TLS digital certificate sent by the web server AND the public key used to agree a symmetric session key.',
          },
        ],
        flashcards: [
          { id: 'fc_cs3_2', topicId: 'cs_3_2', category: 'Definition', front: 'How do session cookies differ from persistent cookies?', back: 'Session cookies live in RAM and vanish when the browser closes; persistent cookies stay on disk until expiry.' },
        ],
        questions: [
          {
            id: 'q_cs3_2', topicId: 'cs_3_2', unitId: 'cs_u3', difficulty: 'Core',
            question: 'Which system translates www.example.org into an IP address?',
            options: ['HTML', 'DNS', 'SMTP', 'MAC'], correctIndex: 1,
            explanation: 'DNS maps domain names to IP addresses.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_3_3',
        unitId: 'cs_u3',
        code: 'CS3.3',
        title: 'Cyber Security, Firewalls & Automated/AI Tech',
        subtitle: 'Brute force, DDoS, SQL injection, social engineering, TLS, robotics & expert systems',
        estimatedMinutes: 16,
        learningObjectives: [
          'Explain malware types, phishing, pharming, DDoS, and SQL injection attacks.',
          'Evaluate countermeasures: firewalls, proxies, biometrics, access levels, and SSL/TLS.',
          'Describe components of expert systems (knowledge base, rule base, inference engine) and machine learning.',
        ],
        keyTerms: [
          { term: 'DDoS Attack', definition: 'Flooding a server with traffic from a botnet of zombie computers to deny service to genuine users.' },
          { term: 'Proxy Server', definition: 'Intermediary server filtering traffic, caching pages, and masking internal client IPs.' },
        ],
        notes: [
          {
            heading: 'Automated Systems & AI Components',
            summary: 'Expert systems combine a Knowledge Base, Rule Base, Inference Engine, and User Interface.',
            comparison: {
              headers: ['Cyber Threat', 'How It Works', 'Best Countermeasure'],
              rows: [
                ['Phishing / Pharming', 'Fake email links vs poisoned DNS/host redirect', 'Verify URL, check TLS padlock, DNS filtering & staff training'],
                ['DDoS Attack', 'Botnet floods server with requests until crash', 'Firewall, proxy filtering, rate limiting & load balancing'],
                ['SQL Injection', 'Malicious SQL typed into form to dump/alter DB', 'Parameterised queries & strict input validation'],
              ],
            },
            points: [
              'Automated system loop: Sensors (input) → Microprocessor (compares against stored preset range) → Actuators (output action).',
              'Expert system parts: Knowledge Base (facts), Rule Base (IF–THEN rules), Inference Engine (applies rules to facts), User Interface (questions & conclusions).',
            ],
            examinerTip: 'Distinguish automated systems (follow fixed pre-programmed thresholds) from AI/machine learning (adapt and improve from training data).',
          },
        ],
        flashcards: [
          { id: 'fc_cs3_3', topicId: 'cs_3_3', category: 'Definition', front: 'How does pharming differ from phishing?', back: 'Phishing uses fake emails/messages; pharming redirects users via poisoned DNS or malicious host code even when typing the right URL.' },
        ],
        questions: [
          {
            id: 'q_cs3_3', topicId: 'cs_3_3', unitId: 'cs_u3', difficulty: 'Extended',
            question: 'Which component of an AI expert system applies IF-THEN rules from the rule base to the knowledge base?',
            options: ['Compiler', 'Inference engine', 'Packet header', 'Router'], correctIndex: 1,
            explanation: 'The inference engine reasons over the knowledge base and rule base to reach conclusions.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u4',
    number: 4,
    title: 'Algorithm Design & Problem Solving',
    description: 'Program development life cycle, flowcharts, pseudocode, trace tables, searching/sorting & validation.',
    topics: [
      {
        id: 'cs_4_1_pd',
        unitId: 'cs_u4',
        code: 'CS4.1',
        title: 'Program Development Life Cycle & Flowcharts',
        subtitle: 'Analysis, design, coding, testing, structure diagrams & flowchart symbols',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use decomposition and abstraction during analysis and design.',
          'Read and draw standard flowchart symbols (Terminator, Process, Input/Output, Decision).',
        ],
        keyTerms: [
          { term: 'Abstraction', definition: 'Removing unnecessary detail to focus on the essential features of a problem.' },
          { term: 'Decomposition', definition: 'Breaking a complex problem down into smaller, manageable sub-problems.' },
        ],
        notes: [
          {
            heading: 'Standard Algorithms: Totalling, Counting, Max/Min',
            summary: 'Always initialise Total ← 0 and Max ← Array[1] (not 0, in case all inputs are negative!) before looping.',
            points: [
              'PDLC stages: Analysis (abstraction & decomposition) → Design (flowcharts, pseudocode, structure diagrams) → Coding → Testing → Maintenance.',
              'Linear search: loop i from 1 to N, check IF List[i] = Target THEN Found ← TRUE; works on unsorted data.',
              'Flowchart shapes: Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision (Yes/No arrows!).',
            ],
            examinerTip: 'Always label BOTH arrows leaving a Decision diamond (Yes/No or True/False) — examiners deduct 1 mark if either label is missing.',
          },
        ],
        flashcards: [
          { id: 'fc_cs4_1pd', topicId: 'cs_4_1_pd', category: 'Application', front: 'Why should Max be initialised to Array[1] instead of 0?', back: 'If every value in the array is negative, initialising Max to 0 produces a wrong result.' },
        ],
        questions: [
          {
            id: 'q_cs4_1pd', topicId: 'cs_4_1_pd', unitId: 'cs_u4', difficulty: 'Core',
            question: 'Which flowchart symbol represents a condition / selection test?',
            options: ['Rectangle', 'Parallelogram', 'Diamond', 'Oval'], correctIndex: 2,
            explanation: 'Diamonds represent decisions with Yes/No branches.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_3_1',
        unitId: 'cs_u4',
        code: 'CS4.2',
        title: 'Searching, Sorting & Trace Tables',
        subtitle: 'Linear search, bubble sort, dry-run trace tables & debugging logic errors',
        estimatedMinutes: 15,
        learningObjectives: [
          'Trace linear search and bubble sort algorithms in pseudocode.',
          'Complete trace tables accurately column-by-column without skipping variable updates.',
        ],
        keyTerms: [
          { term: 'Bubble Sort', definition: 'Repeatedly compares adjacent items and swaps them if out of order until a full pass has no swaps.' },
          { term: 'Trace Table', definition: 'Dry-run table recording variable and output values at each execution step.' },
        ],
        notes: [
          {
            heading: 'Bubble Sort Early Exit',
            summary: 'Use a Boolean flag Swapped ← FALSE on each pass inside a REPEAT...UNTIL NOT Swapped loop to stop early once sorted.',
            points: [
              'Swap pattern requires 3 steps with a temporary variable: Temp ← A[i]; A[i] ← A[i+1]; A[i+1] ← Temp.',
              'Each full pass bubbles the largest unsorted item to its final position at the end, so inner loop upper bound can shrink by 1.',
              'Trace tables: record a new row whenever a loop cycles or values change; copy outputs in the exact column order printed.',
            ],
            examinerTip: 'Never skip reading conditions on paper — tick off each IF branch manually to avoid careless logic errors in trace tables.',
          },
        ],
        flashcards: [
          { id: 'fc_cs3_1', topicId: 'cs_3_1', category: 'Definition', front: 'When does a bubble sort stop early?', back: 'When a full pass completes with zero swaps (Swapped = FALSE).' },
        ],
        questions: [
          {
            id: 'q_cs3_1', topicId: 'cs_3_1', unitId: 'cs_u4', difficulty: 'Extended',
            question: 'Why must a temporary variable (Temp) be used when swapping A and B in a bubble sort?',
            options: [
              'To reduce the total number of loop passes required across the array',
              'So A’s original value is not overwritten before being copied into B',
              'To force both variables to use identical integer data types in memory',
              'To reverse the comparison direction from ascending to descending order',
            ], correctIndex: 1,
            explanation: 'Temp ← A preserves A before A ← B overwrites it.', marks: 2,
          },
        ],
      },
      {
        id: 'cs_4_3',
        unitId: 'cs_u4',
        code: 'CS4.3',
        title: 'Validation, Verification & Test Data',
        subtitle: 'Range/length/type/format/presence/check-digit validation vs double entry/visual verification',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish automated validation (checks sensibility) from verification (checks accurate copying).',
          'Select normal, abnormal/erroneous, extreme, and boundary test data.',
        ],
        keyTerms: [
          { term: 'Boundary Test Data', definition: 'Pair of values at the edge of acceptance—one valid extreme and one adjacent invalid value (e.g. 100 and 101).' },
        ],
        notes: [
          {
            heading: 'Validation vs Verification',
            summary: 'Validation checks rules (e.g. age 0–120); verification checks data matches source (double entry or visual check).',
            comparison: {
              headers: ['Test Data Type', 'Purpose', 'Example for Age (12–18)'],
              rows: [
                ['Normal', 'Typical valid value inside range', '15'],
                ['Extreme', 'Minimum & maximum valid values', '12 and 18'],
                ['Boundary', 'Valid edge + adjacent invalid value', '11 (reject) & 12 (accept); 18 & 19'],
              ],
            },
            points: [
              'Validation checks (automated): Range, Length, Type, Format, Presence, and Check Digit.',
              'Verification checks (human/copying accuracy): Double entry (e.g. confirming password twice) and Visual check (reading back against source document).',
            ],
            examinerTip: 'Never claim validation guarantees data is "correct" — it only proves data is REASONABLE and follows the rules!',
          },
        ],
        flashcards: [
          { id: 'fc_cs4_3', topicId: 'cs_4_3', category: 'Application', front: 'Valid marks are 0 to 100 inclusive. Give boundary test data at the upper limit.', back: '100 (accepted) and 101 (rejected).' },
        ],
        questions: [
          {
            id: 'q_cs4_3', topicId: 'cs_4_3', unitId: 'cs_u4', difficulty: 'Core',
            question: 'Typing a new password twice during sign-up is an example of:',
            options: ['Presence check', 'Format check', 'Double-entry verification', 'Range check'], correctIndex: 2,
            explanation: 'Entering data twice to compare for typing accuracy is double-entry verification.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u5',
    number: 5,
    title: 'Programming & Data Structures',
    description: 'Selection, iteration loops, string slicing, procedures/functions, 1D/2D arrays & file handling.',
    topics: [
      {
        id: 'cs_5_1',
        unitId: 'cs_u5',
        code: 'CS5.1',
        title: 'Loops, Subroutines & File Handling',
        subtitle: 'FOR/WHILE/REPEAT loops, local vs global scope, functions vs procedures & READ/WRITE files',
        estimatedMinutes: 15,
        learningObjectives: [
          'Choose between count-controlled (FOR), pre-condition (WHILE), and post-condition (REPEAT...UNTIL) loops.',
          'Explain why local variables and parameters make subroutines modular and reusable.',
          'Write pseudocode to OPENFILE, READFILE, WRITEFILE, and CLOSEFILE.',
        ],
        keyTerms: [
          { term: 'Function vs Procedure', definition: 'A function RETURNS a value to the caller; a procedure performs a task without returning a value.' },
        ],
        notes: [
          {
            heading: 'Loop Selection Guide',
            summary: 'REPEAT...UNTIL always runs at least once (ideal for input validation); WHILE checks condition first (0 or more times).',
            comparison: {
              headers: ['Loop Type', 'Iterations', 'Best Use Case'],
              rows: [
                ['FOR ... NEXT', 'Fixed, known count', 'Looping through array 1 TO 30'],
                ['WHILE ... ENDWHILE', '0 or more (pre-condition)', 'Reading a file until EOF(file)'],
                ['REPEAT ... UNTIL', '1 or more (post-condition)', 'Input validation until value is in range'],
              ],
            },
            points: [
              'Local variables exist only inside their subroutine (prevent accidental clashes & save memory); global variables persist across the program.',
              'File handling order: OPENFILE name FOR READ/WRITE → READFILE/WRITEFILE → CLOSEFILE name (always close files!).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_cs5_1', topicId: 'cs_5_1', category: 'Definition', front: 'Which loop always executes at least once before testing its exit condition?', back: 'REPEAT ... UNTIL.' },
        ],
        questions: [
          {
            id: 'q_cs5_1', topicId: 'cs_5_1', unitId: 'cs_u5', difficulty: 'Core',
            question: 'How does a function differ from a procedure in pseudocode?',
            options: ['A function cannot take parameters', 'A function returns a value via RETURN', 'A procedure can only run once', 'Functions cannot contain loops'], correctIndex: 1,
            explanation: 'Functions return a value; procedures do not.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_5_2',
        unitId: 'cs_u5',
        code: 'CS5.2',
        title: '1D/2D Arrays & String Manipulation',
        subtitle: 'Array indexing, nested loops for 2D grids & LENGTH/SUBSTRING/UCASE',
        estimatedMinutes: 15,
        learningObjectives: [
          'Declare and traverse 1D and 2D arrays using nested FOR loops.',
          'Apply LENGTH, SUBSTRING, UCASE, and LCASE string operations.',
        ],
        keyTerms: [
          { term: '2D Array', definition: 'Table-like structure indexed by [Row, Column] traversed with nested loops.' },
        ],
        notes: [
          {
            heading: 'Cambridge Pseudocode String Helpers',
            summary: 'In CAIE pseudocode, strings and arrays are 1-indexed: SUBSTRING("OpenRevise", 1, 4) returns "Open".',
            points: [
              'LENGTH(s) returns number of characters; UCASE(s) / LCASE(s) change letter case.',
              'SUBSTRING(text, startPos, numChars) takes numChars characters starting at 1-indexed startPos.',
              'Always declare 2D arrays cleanly: DECLARE Grid : ARRAY[1:10, 1:5] OF INTEGER and traverse with nested FOR loops.',
            ],
            examinerTip: 'In Cambridge pseudocode, assignment uses ← (arrow), equality uses =, and string concatenation uses &.',
          },
        ],
        flashcards: [
          { id: 'fc_cs5_2', topicId: 'cs_5_2', category: 'Application', front: 'In CAIE pseudocode, what does SUBSTRING("CAMBRIDGE", 4, 6) return?', back: '"BRIDGE" (starts at position 4, takes 6 characters).' },
        ],
        questions: [
          {
            id: 'q_cs5_2', topicId: 'cs_5_2', unitId: 'cs_u5', difficulty: 'Extended',
            question: 'Which control structure is best suited to calculate row totals in a 10×5 2D array?',
            options: [
              'A single selection statement nested inside a REPEAT...UNTIL check',
              'Nested FOR loops (outer loop for rows, inner loop for columns)',
              'A CASE...OF...OTHERWISE block indexing every array cell by name',
              'A single WHILE loop reading only the diagonal elements once',
            ], correctIndex: 1,
            explanation: 'Outer loop iterates rows 1..10; inner loop sums columns 1..5.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u6',
    number: 6,
    title: 'Databases & Boolean Logic',
    description: 'Relational databases, primary keys, SQL SELECT queries, logic gates & truth tables.',
    topics: [
      {
        id: 'cs_4_1',
        unitId: 'cs_u6',
        code: 'CS6.1',
        title: 'Databases & SQL Queries',
        subtitle: 'Tables, records, fields, primary keys & SQL SELECT...FROM...WHERE...ORDER BY',
        estimatedMinutes: 14,
        learningObjectives: [
          'Select suitable field data types and identify unique primary keys.',
          'Write SQL queries using SELECT, FROM, WHERE, AND/OR, SUM, COUNT, and ORDER BY.',
        ],
        keyTerms: [
          { term: 'Primary Key', definition: 'A field that uniquely identifies every record in a table (never duplicated or NULL).' },
        ],
        notes: [
          {
            heading: 'SQL Query Template',
            summary: 'Always finish SQL queries with ORDER BY only when sorting is asked; text literals go in single quotes.',
            formula: {
              label: 'SQL Pattern',
              expression: 'SELECT Field1, Field2 FROM TableName WHERE Condition ORDER BY Field1 ASC;',
              example: "SELECT StudentName, Mark FROM Results WHERE Subject = 'CS' AND Mark >= 80 ORDER BY Mark DESC;",
            },
            points: [
              'Key aggregate functions: COUNT(*) counts matching rows; SUM(Field) totals numeric values.',
              'Choose Text/String for phone numbers, postcodes, and IDs with leading zeros (never Integer!).',
              'Use single quotes around text values and exact field names from the exam table schema.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_cs4_1', topicId: 'cs_4_1', category: 'Application', front: 'Why should a telephone number be stored as Text/String rather than Integer?', back: 'Leading zeros (e.g. 07...) and spaces/+ codes are dropped if stored as an integer.' },
        ],
        questions: [
          {
            id: 'q_cs4_1', topicId: 'cs_4_1', unitId: 'cs_u6', difficulty: 'Core',
            question: 'Which SQL clause filters rows matching a condition?',
            options: ['SORT BY', 'WHERE', 'FROM', 'COUNT'], correctIndex: 1,
            explanation: 'WHERE specifies the row filtering criteria.', marks: 1,
          },
        ],
      },
      {
        id: 'cs_6_2',
        unitId: 'cs_u6',
        code: 'CS6.2',
        title: 'Boolean Logic & Logic Gates',
        subtitle: 'NOT, AND, OR, NAND, NOR, XOR gates, truth tables & logic circuits',
        estimatedMinutes: 15,
        learningObjectives: [
          'Draw and recognise symbols and truth tables for all 6 gates (NOT, AND, OR, NAND, NOR, XOR).',
          'Translate between problem statements, logic expressions, circuits, and 2/3-input truth tables.',
        ],
        keyTerms: [
          { term: 'XOR Gate', definition: 'Outputs 1 ONLY when the two inputs are DIFFERENT (A ≠ B).' },
          { term: 'NAND Gate', definition: 'Inverted AND: outputs 0 ONLY when both inputs are 1.' },
        ],
        notes: [
          {
            heading: 'Truth Table Evaluation Tip',
            summary: 'Write intermediate columns (e.g. P = NOT A, Q = A AND B) to avoid arithmetic slips on 8-row (3-input) truth tables.',
            comparison: {
              headers: ['Logic Gate', 'Boolean Rule', 'Output = 1 When…'],
              rows: [
                ['AND / NAND', 'A·B  /  NOT(A·B)', 'AND: both 1 · NAND: NOT both 1'],
                ['OR / NOR', 'A+B  /  NOT(A+B)', 'OR: at least one 1 · NOR: both 0'],
                ['XOR / NOT', 'A⊕B  /  Ā', 'XOR: inputs differ · NOT: input is 0'],
              ],
            },
            examinerTip: 'For a 3-input truth table (A, B, C), always write rows in strict binary counting order: 000, 001, 010, 011, 100, 101, 110, 111.',
          },
        ],
        flashcards: [
          { id: 'fc_cs6_2', topicId: 'cs_6_2', category: 'Definition', front: 'For inputs A=1, B=1, what does XOR output vs NOR?', back: 'XOR outputs 0 (inputs are equal); NOR outputs 0 (inverted OR).' },
        ],
        questions: [
          {
            id: 'q_cs6_2', topicId: 'cs_6_2', unitId: 'cs_u6', difficulty: 'Extended',
            question: 'Which gate outputs 1 ONLY when its two inputs are different?',
            options: ['AND', 'NAND', 'XOR', 'NOR'], correctIndex: 2,
            explanation: 'XOR (Exclusive OR) outputs 1 when A=1,B=0 or A=0,B=1.', marks: 1,
          },
        ],
      },
    ],
  },
];

// Expand ICT_UNITS from 4 units/10 topics to full 6 units/18 topics covering all 21 chapters of 0417 / 4IT1
export const ICT_UNITS: SyllabusUnit[] = [
  ...EXPANDED_ICT_BASE,
  {
    id: 'ict_u5',
    number: 5,
    title: 'Document Production, Layout & Proofing',
    description: 'File management, images, page layout, house styles, proofing & charts (Ch. 11–17).',
    topics: [
      {
        id: 'ict_5_1',
        unitId: 'ict_u5',
        code: 'I5.1',
        title: 'File Management, Images & Proofing',
        subtitle: 'Generic file formats (.csv, .txt, .rtf), image resizing/cropping & verification vs spellcheck',
        estimatedMinutes: 14,
        learningObjectives: [
          'Choose generic formats (.csv, .txt, .rtf, .pdf) so files open across different software.',
          'Crop, resize maintaining aspect ratio, rotate, and adjust image brightness/contrast.',
          'Combine automated spellchecking with human proofreading to catch homophones (their/there).',
        ],
        keyTerms: [
          { term: 'Aspect Ratio', definition: 'Proportional relationship between image width and height; locking it prevents distortion.' },
          { term: 'CSV (Comma Separated Values)', definition: 'Plain-text tabular format readable by spreadsheets and databases alike.' },
        ],
        notes: [
          {
            heading: 'Proofreading vs Spellchecker',
            summary: 'Spellcheckers flag non-dictionary words but miss correctly spelled wrong words ("from" instead of "form"). Combining automated checks with manual proofreading and generic file formats keeps coursework accurate and portable.',
            comparison: {
              headers: ['Format / Check', 'Best Used For', 'Key Exam Limitation'],
              rows: [
                ['.csv / .txt', 'Plain tabular data / unformatted text', 'Strips fonts, colours, formulas & layout'],
                ['.pdf / .rtf', 'Final read-only sharing / formatted text', 'PDFs are hard to re-edit in word processors'],
                ['Spellcheck vs Proofread', 'Catching typos vs wrong-word homophones', 'Spellcheck misses "their/there" & missing words'],
              ],
            },
            examinerTip: 'When resizing images for Paper 2/3, always lock aspect ratio—stretching a logo horizontally loses layout marks immediately.',
          },
        ],
        flashcards: [
          { id: 'fc_i5_1', topicId: 'ict_5_1', category: 'Application', front: 'Why might a spellchecker fail to catch "their going home"?', back: '"Their" is a valid dictionary word, so only human proofreading catches wrong-word homophones.' },
        ],
        questions: [
          {
            id: 'q_i5_1', topicId: 'ict_5_1', unitId: 'ict_u5', difficulty: 'Core',
            question: 'Which file format stores plain tabular data separated by commas for universal import?',
            options: ['.docx', '.csv', '.png', '.pptx'], correctIndex: 1,
            explanation: 'CSV stands for Comma Separated Values.', marks: 1,
          },
        ],
      },
      {
        id: 'ict_5_2',
        unitId: 'ict_u5',
        code: 'I5.2',
        title: 'Layout, Corporate House Styles & Document Production',
        subtitle: 'Headers/footers, section breaks, margins, widows/orphans, serif/sans-serif & mail merge',
        estimatedMinutes: 15,
        learningObjectives: [
          'Configure margins, columns, section breaks, headers, footers, and automated page numbers.',
          'Apply consistent house styles (serif for body print, sans-serif for screens/headings) and prevent widows/orphans.',
          'Perform mail merge linking a master document to a CSV/database source.',
        ],
        keyTerms: [
          { term: 'Widow & Orphan', definition: 'Widow: last line of a paragraph stranded at the top of a new page; Orphan: first line stranded at the bottom.' },
          { term: 'House Style', definition: 'Consistent corporate rules for fonts, colours, logo placement, and spacing across all documents.' },
        ],
        notes: [
          {
            heading: 'Typography & Layout Rules',
            summary: 'Never leave split tables across pages or inconsistent heading spacing in Paper 2 practical tasks. Apply Paragraph Styles and section breaks cleanly so your corporate house style stays 100% uniform.',
            points: [
              'Serif fonts (e.g. Times New Roman) guide the eye along printed body text; sans-serif fonts (e.g. Arial, Calibri) stay crisp on screens, slides, and headings.',
              'Prevent widows (last line stranded at top of next page) and orphans (first line stranded at bottom) and keep images inline/square-wrapped with consistent margins.',
              'Mail merge links one master letter template to a CSV/database source using merge fields («FirstName», «Address») and automated rules («IF...THEN...ELSE»).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_i5_2', topicId: 'ict_5_2', category: 'Definition', front: 'What is the purpose of a Corporate House Style?', back: 'Ensures brand consistency across documents, saves formatting time, and avoids layout errors.' },
        ],
        questions: [
          {
            id: 'q_i5_2', topicId: 'ict_5_2', unitId: 'ict_u5', difficulty: 'Core',
            question: 'What is a "widow" in word-processed document layout?',
            options: [
              'The opening line of a paragraph stranded alone at the bottom of a page',
              'The final line of a paragraph appearing alone at the top of the next page',
              'An inline graphic pushed outside the right-hand document page margin',
              'A section heading separated from its page header by a double page break',
            ], correctIndex: 1,
            explanation: 'Widow/orphan control keeps at least two lines of a paragraph together across page breaks.', marks: 1,
          },
        ],
      },
      {
        id: 'ict_5_3',
        unitId: 'ict_u5',
        code: 'I5.3',
        title: 'Graphs, Charts & Presentations',
        subtitle: 'Bar vs pie vs line charts, secondary axes, master slides & presenter notes',
        estimatedMinutes: 14,
        learningObjectives: [
          'Select bar charts (categorical), pie charts (proportions), or line graphs (continuous time trends).',
          'Use a Master Slide to maintain consistent fonts, logos, page numbers, and footers across all slides.',
        ],
        keyTerms: [
          { term: 'Master Slide', definition: 'Template slide whose layout, fonts, and logo automatically apply to every linked slide.' },
        ],
        notes: [
          {
            heading: 'Chart Essentials in Paper 2 & 3',
            summary: 'Every chart MUST have a clear descriptive title, labelled X and Y axes with units, and a legend when showing multiple series. Use Master Slides so logos, footers, and font sizes stay identical on every slide.',
            comparison: {
              headers: ['Chart Type', 'Data Type', 'Classic Exam Example'],
              rows: [
                ['Bar / Column chart', 'Discrete categories', 'Sales by branch or product line'],
                ['Pie chart', 'Part-to-whole percentages', 'Market share of 5 competing brands'],
                ['Line / Dual-axis', 'Continuous time trends', 'Monthly rainfall (mm) vs temp (°C)'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_i5_3', topicId: 'ict_5_3', category: 'Application', front: 'When should a secondary vertical axis be added to a chart?', back: 'When plotting two series with very different scales or units (e.g. rainfall in mm vs temperature in °C).' },
        ],
        questions: [
          {
            id: 'q_i5_3', topicId: 'ict_5_3', unitId: 'ict_u5', difficulty: 'Core',
            question: 'Which chart type best compares percentage market share of 5 brands at one point in time?',
            options: ['Scatter graph', 'Pie chart', 'Line graph', 'Histogram'], correctIndex: 1,
            explanation: 'Pie charts clearly show part-to-whole proportions.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'ict_u6',
    number: 6,
    title: 'Audience, Communication & E-Safety',
    description: 'Audience analysis, copyright/software licensing, e-safety, email & online collaboration (Ch. 9–10).',
    topics: [
      {
        id: 'ict_6_1',
        unitId: 'ict_u6',
        code: 'I6.1',
        title: 'Audience, Copyright & Legal Issues',
        subtitle: 'Tailoring ICT solutions by age/accessibility, copyright law & software piracy prevention',
        estimatedMinutes: 13,
        learningObjectives: [
          'Adapt font size, language complexity, and layout for children, adults, or visually impaired users.',
          'Explain software copyright protection (product keys, EULAs, DRM, holograms).',
        ],
        keyTerms: [
          { term: 'Copyright', definition: 'Legal protection stopping unauthorised copying, distribution, or modification of software and media.' },
        ],
        notes: [
          {
            heading: 'Designing for Audience & Protecting Copyright',
            summary: 'Younger audiences benefit from bright visuals, large readable sans-serif fonts, and short simple sentences. Match tone, reading level, colour contrast, and accessibility features to the exact user group named in the question.',
            points: [
              'Accessibility checklist: high colour contrast, alt text for screen readers, resizable sans-serif text, captions on videos, and clear keyboard navigation.',
              'Software copyright protection: unique product activation keys, online licence checks, End User Licence Agreements (EULAs), DRM, and physical dongles/holograms.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_i6_1', topicId: 'ict_6_1', category: 'Application', front: 'Give three technical methods used to prevent illegal software copying.', back: 'Unique product activation keys, online licence verification, and dongles/DRM.' },
        ],
        questions: [
          {
            id: 'q_i6_1', topicId: 'ict_6_1', unitId: 'ict_u6', difficulty: 'Core',
            question: 'Which design choice improves website accessibility for visually impaired users?',
            options: [
              'Soft low-contrast grey text set against a pale patterned background',
              'High-contrast colours, image alt text, and resizable sans-serif fonts',
              'Fixed 10px decorative serif fonts with meaning conveyed by colour alone',
              'Embedded graphics containing scanned paragraphs instead of live HTML text',
            ], correctIndex: 1,
            explanation: 'High contrast and alt text support screen readers and low-vision users.', marks: 1,
          },
        ],
      },
      {
        id: 'ict_6_2',
        unitId: 'ict_u6',
        code: 'I6.2',
        title: 'Communication, Email & Cloud Policing',
        subtitle: 'CC vs BCC, netiquette, email groups, internet vs intranet & evaluating web reliability',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish CC (visible) from BCC (hidden addresses) and explain spam risks.',
          'Evaluate website reliability (domain .edu/.gov, author credentials, bias, last updated date).',
          'Compare internet (global public network) vs intranet (private internal organisational network).',
        ],
        keyTerms: [
          { term: 'BCC (Blind Carbon Copy)', definition: 'Sends a copy without revealing recipients’ email addresses to one another.' },
          { term: 'Intranet', definition: 'Private internal network using web technologies accessible only to authorised staff.' },
        ],
        notes: [
          {
            heading: 'Evaluating Online Information & Safe Email',
            summary: 'Anyone can publish a webpage—always cross-check facts across multiple authoritative domains (.gov, .ac, peer-reviewed). On email, choose CC vs BCC deliberately to protect recipient privacy.',
            comparison: {
              headers: ['Feature / Check', 'What To Look For', 'Why It Matters'],
              rows: [
                ['Authority & Domain', '.gov, .edu/.ac, named expert author', 'Reduces bias and unverified blogs'],
                ['Currency & Bias', 'Recent "last updated" date, neutral tone', 'Spots outdated facts or paid advertising'],
                ['CC vs BCC Email', 'CC = visible list; BCC = hidden list', 'BCC protects privacy & stops reply-all spam'],
              ],
            },
            examinerTip: 'Never forget the difference between internet (global public network of networks) and intranet (private internal network behind a firewall for staff only).',
          },
        ],
        flashcards: [
          { id: 'fc_i6_2', topicId: 'ict_6_2', category: 'Evaluation', front: 'Why use BCC when emailing 200 customers a newsletter?', back: 'Protects customer email privacy (GDPR/data protection) and prevents reply-all spam.' },
        ],
        questions: [
          {
            id: 'q_i6_2', topicId: 'ict_6_2', unitId: 'ict_u6', difficulty: 'Core',
            question: 'How does an intranet differ from the internet?',
            options: [
              'An intranet uses dedicated radio links instead of standard TCP/IP rules',
              'An intranet is private to an organisation and protected behind a firewall',
              'An intranet prevents staff from opening pages with standard web browsers',
              'An intranet is open to the public internet without requiring login credentials',
            ], correctIndex: 1,
            explanation: 'Intranets restrict internal company resources to authenticated employees.', marks: 1,
          },
        ],
      },
    ],
  },
];
