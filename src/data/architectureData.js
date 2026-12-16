export const architectureSystems = [
  {
    id: 'haemophilia-exercise-analysis',
    code: 'SYS-01',
    title: 'HemoPhysio Pipeline',
    subtitle: 'Kinematic Feature Modeling & Subject-Aware Evaluation',
    disclaimer: 'Research prototype for assisted physiotherapy evaluation. Not a medical diagnostic system; no clinical validation claimed.',
    summary: 'Monocular RGB video is transformed into 33 spatial landmarks, engineered into 34 biomechanical features, and modeled by an LSTM under strict Leave-One-Subject-Out validation.',
    nodes: [
      {
        id: 'hp-video',
        label: 'Video Input',
        badge: 'RGB 30 FPS',
        role: 'Monocular camera capture',
        input: 'Raw video stream of patient performing physical therapy exercise (e.g. assisted elbow flexion).',
        output: 'Synchronized RGB frame sequences (1920x1080 / 1280x720).',
        technologies: ['OpenCV', 'Python', 'NumPy'],
        communication: 'Direct frame buffer passed to landmark detection model.',
        decision: 'Supports standard monocular consumer cameras to avoid requiring cumbersome specialized depth cameras or wearable sensors.'
      },
      {
        id: 'hp-pose',
        label: 'Pose Landmarks',
        badge: '33 3D Keypoints',
        role: 'Skeletal landmark extraction',
        input: 'Preprocessed RGB frame tensors.',
        output: '33 normalized body landmark coordinates $(x, y, z)$ plus visibility confidences.',
        technologies: ['MediaPipe Pose', 'OpenCV'],
        communication: 'Coordinates formatted into spatial coordinate matrices for kinematic calculation.',
        decision: 'Uses MediaPipe BlazePose pipeline for real-time inference stability on standard CPU/GPU hardware.'
      },
      {
        id: 'hp-features',
        label: 'Kinematic Features',
        badge: '34 Biomechanical Params',
        role: 'Feature engineering & normalization',
        input: 'Time-series spatial landmark coordinates.',
        output: 'Vector of 34 engineered biomechanical features: joint flexion angles, angular velocities, accelerations, and trajectory curvature.',
        technologies: ['NumPy', 'SciPy', 'Scikit-learn'],
        communication: 'Sequenced into sliding temporal windows for sequence modeling.',
        decision: 'Selected 34 biomechanical features specifically correlated with assisted elbow flexion and compensatory trunk movement to detect cheating or fatigue.'
      },
      {
        id: 'hp-lstm',
        label: 'Temporal LSTM',
        badge: 'Sequence Model',
        role: 'Dynamic repetition modeling',
        input: 'Sliding temporal sequence of 34-dimensional feature vectors over repetition duration.',
        output: 'Hidden state embeddings capturing repetition cadence, velocity transitions, and quality representations.',
        technologies: ['PyTorch', 'LSTM'],
        communication: 'Feeds dense classification and regression evaluation heads.',
        decision: 'Temporal sequence modeling accounts for velocity smooth transitions, range of motion changes, and cadence over time rather than isolated frames.'
      },
      {
        id: 'hp-eval',
        label: 'Exercise Evaluation',
        badge: 'LOSO Benchmark',
        role: 'Performance scoring & feedback',
        input: 'LSTM output states.',
        output: 'Repetition score, flexion range-of-motion metrics, compensatory movement alert, and cadence evaluation.',
        technologies: ['Python', 'Matplotlib', 'Custom Metrics'],
        communication: 'Presented via analytical visual reports to supervising physiotherapist.',
        decision: 'Benchmarked with Leave-One-Subject-Out (LOSO) cross-validation on 195 verified repetitions (~78.97% overall accuracy, 77.42% balanced accuracy) to eliminate inter-subject leakage.'
      }
    ]
  },
  {
    id: 'stockbill',
    code: 'SYS-02',
    title: 'StockBill Architecture',
    subtitle: 'High-Integrity Inventory Management & Billing Engine',
    disclaimer: 'Software architecture designed with Django REST Framework and PostgreSQL. Frontend demonstration in this portfolio simulates backend transactional behavior.',
    summary: 'A normalized relational system where multi-item checkout, inventory depletion, and credit ledger updates occur within atomic PostgreSQL database transactions.',
    nodes: [
      {
        id: 'sb-client',
        label: 'React Interface',
        badge: 'Client Terminal',
        role: 'Warehouse cashier & manager portal',
        input: 'Barcode input, SKU lookup, quantity entry, and invoice generation requests.',
        output: 'Optimistic UI state, validation feedback, and JSON API payloads.',
        technologies: ['React', 'Vite', 'CSS Grid', 'REST Client'],
        communication: 'Communicates with backend over HTTP/REST using Token-based Bearer authentication.',
        decision: 'Designed for fast keyboard-driven data entry necessary in high-volume FMCG wholesale distribution.'
      },
      {
        id: 'sb-api',
        label: 'Django REST API',
        badge: 'Modular DRF Engine',
        role: 'Business logic & validation',
        input: 'Token-authenticated JSON payloads (cart items, customer IDs, tax brackets).',
        output: 'Validated data packets and serialized responses.',
        technologies: ['Django', 'Django REST Framework', 'Python'],
        communication: 'Direct ORM queries with explicit database transaction wrappers.',
        decision: 'Decoupled into modular Django apps (accounts, inventory, billing, customers) with strict serializer validation.'
      },
      {
        id: 'sb-db',
        label: 'PostgreSQL ACID',
        badge: 'Relational DB',
        role: 'Data integrity & row locking',
        input: 'SQL queries wrapped in atomic transaction blocks (`@transaction.atomic`).',
        output: 'ACID-guaranteed persistent records.',
        technologies: ['PostgreSQL', 'SQL', 'ACID Transactions'],
        communication: 'Row-level locking (`SELECT ... FOR UPDATE`) during checkout.',
        decision: 'Relational 3NF design guarantees that stock deduction and ledger entries either all succeed or all roll back cleanly.'
      },
      {
        id: 'sb-ledger',
        label: 'Inventory & Ledger',
        badge: 'Audit Engine',
        role: 'Transactional balance reconciliation',
        input: 'Committed invoice lines and item quantities.',
        output: 'Decremented warehouse stock counts, customer ledger debit/credit balances, and immutable tax invoice records.',
        technologies: ['PostgreSQL Views', 'Django Signals / Services'],
        communication: 'Generates GST-compliant PDF invoice data and updates real-time warehouse threshold alerts.',
        decision: 'Eliminates inventory drift and credit discrepancy across concurrent distributor billing desks.'
      }
    ]
  },
  {
    id: 'smart-spray',
    code: 'SYS-03',
    title: 'SmartSpray Flow',
    subtitle: 'AI-Powered Intelligent Pesticide Sprinkling System',
    disclaimer: 'Hardware and software prototype. Portfolio laboratory uses simulated visual inputs and telemetry; no physical ESP32 or pump is connected to the web browser.',
    summary: 'A tri-modal vision-to-actuation system: YOLO localizes weeds in real-time, an asynchronous FastAPI bridge coordinates actuation, and ESP32 firmware executes PWM spray pulses with hardware safety cutoffs.',
    nodes: [
      {
        id: 'ss-cam',
        label: 'Camera Stream',
        badge: 'Visual Ingestion',
        role: 'Optical capture of agricultural crop rows',
        input: 'Agricultural crop row imagery under fluctuating field illumination.',
        output: 'Uncompressed RGB video frames.',
        technologies: ['OpenCV', 'USB / CSI Camera'],
        communication: 'Stream buffered in memory for real-time inference loop.',
        decision: 'Wide dynamic range processing to manage variable outdoor agricultural lighting.'
      },
      {
        id: 'ss-yolo',
        label: 'YOLO Detector',
        badge: 'Real-Time Edge AI',
        role: 'Target localization & classification',
        input: 'Frame arrays resized to detection tensor dimensions.',
        output: 'Class predictions (Crop vs Weed) with bounding box coordinates and confidence scores.',
        technologies: ['YOLO (v8/v11)', 'PyTorch', 'OpenCV'],
        communication: 'Dispatches target centroid coordinates and bounding box areas to the decision engine.',
        decision: 'Optimized YOLO backbone achieves sub-second inference speeds essential for moving tractor or rig sprayers.'
      },
      {
        id: 'ss-engine',
        label: 'Decision Engine',
        badge: 'Tri-Modal Logic',
        role: 'Mode execution & safety gating',
        input: 'Detections + current operational mode: AUTO, ASSISTED, or MANUAL.',
        output: 'Actuation command packets with target nozzle coordinates and spray duration.',
        technologies: ['Python', 'FastAPI', 'State Machine'],
        communication: 'In ASSISTED mode, halts and waits for operator confirmation before queuing command.',
        decision: 'Tri-modal hierarchy ensures field operators maintain ultimate oversight, preventing accidental chemical release in ambiguous conditions.'
      },
      {
        id: 'ss-bridge',
        label: 'FastAPI Bridge',
        badge: 'Async Command Queue',
        role: 'Hardware interface & decoupling',
        input: 'Approved spray commands.',
        output: 'Serialized command packets formatted with checksums for serial/UART transmission.',
        technologies: ['FastAPI', 'pyserial', 'Asynchronous Queues'],
        communication: 'Decoupled worker transmits binary packets to ESP32 over serial bus.',
        decision: 'Asynchronous command bridge isolates heavy vision processing from hardware I/O so camera stream never drops frames.'
      },
      {
        id: 'ss-esp32',
        label: 'ESP32 Controller',
        badge: 'Microcontroller Firmware',
        role: 'PWM actuation & hardware safety cutoff',
        input: 'Serial command packets from FastAPI bridge.',
        output: 'PWM actuation signals to MOSFET/relay pump driver.',
        technologies: ['ESP32', 'C++ Firmware', 'FreeRTOS / PWM'],
        communication: 'Pins drive MOSFET gate controlling 12V diaphragm micro-pump.',
        decision: 'Embedded hardware watchdog timer enforces automatic cutoff (max 1500ms spray pulse) to prevent chemical flooding if communications stall.'
      }
    ]
  },
  {
    id: 'cyberlabx',
    code: 'SYS-04',
    title: 'CyberLabX Lifecycle',
    subtitle: 'Browser-Based Virtual Cybersecurity Laboratory',
    disclaimer: 'Academic project with core Docker/dockerode container lifecycle verified locally. Third-party integrations (OAuth credentials, production Kali image, admin transactions) are unverified; differentiated in UI.',
    summary: 'A sandboxed platform dynamically managing ephemeral Docker containers via dockerode socket APIs, binding isolated bridge networks, and exposing browser terminals for security labs.',
    nodes: [
      {
        id: 'clx-dashboard',
        label: 'Student Dashboard',
        badge: 'React / Vite UI',
        role: 'Lab catalog & interactive terminal portal',
        input: 'Student lab selection (e.g. Nmap Port Scanning, Web Vulnerability, Linux PrivEsc).',
        output: 'Session requests and browser terminal keystroke events.',
        technologies: ['React', 'Vite', 'xterm.js', 'WebSocket Client'],
        communication: 'Communicates with Express API via REST and WebSocket.',
        decision: 'Lightweight client rendering with integrated browser terminal eliminates need for students to install local virtualization software.'
      },
      {
        id: 'clx-api',
        label: 'Express API Engine',
        badge: 'Node.js Backend',
        role: 'Session validation & workflow orchestration',
        input: 'Authenticated lab launch and command requests.',
        output: 'Session tokens, container metadata, and terminal multiplexing.',
        technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        communication: 'Invokes Docker daemon programmatic APIs via dockerode.',
        decision: 'Centralized backend validates lab access permissions, tracks completed challenges, and manages session timeouts.'
      },
      {
        id: 'clx-dockerode',
        label: 'dockerode Engine',
        badge: 'Docker Daemon API',
        role: 'Programmatic container supervisor',
        input: 'Session configuration: base image, CPU shares (0.5 vCPU), memory limit (256MB), network binding.',
        output: 'Container lifecycle control: create, start, inspect, stream logs, stop, remove.',
        technologies: ['dockerode', 'Docker API Socket'],
        communication: 'Direct communication over `/var/run/docker.sock` without shell child process execution.',
        decision: 'Eliminates shell injection vulnerabilities and provides granular control over resource limits and health events.'
      },
      {
        id: 'clx-container',
        label: 'Isolated Container',
        badge: 'Ephemeral Target',
        role: 'Sandboxed practice environment',
        input: 'Safe terminal commands executed by student.',
        output: 'Command stdout/stderr streamed back to browser terminal.',
        technologies: ['Docker', 'Alpine / Ubuntu Target', 'Isolated Bridge Network'],
        communication: 'Container is assigned a dedicated non-routable bridge network with no access to host loopback.',
        decision: 'Per-session network isolation ensures students cannot target other learners or attack host infrastructure.'
      },
      {
        id: 'clx-cleanup',
        label: 'Session Sweeper',
        badge: 'Automated Garbage Collector',
        role: 'Resource reclamation & teardown',
        input: 'Session expiry timer or user disconnect trigger.',
        output: 'Container stopped, network unlinked, disk volumes purged.',
        technologies: ['Node.js Timers', 'dockerode Cleanup'],
        communication: 'Sends `kill` and `remove` signals to Docker daemon.',
        decision: 'Background garbage collection prevents memory leaks and ensures orphaned containers do not consume host resources.'
      }
    ]
  }
]

