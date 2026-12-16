export const assistantKnowledgeBase = [
  {
    keywords: ['cyberlabx', 'cybersecurity', 'virtual lab', 'dockerode', 'terminal'],
    question: 'What is CyberLabX?',
    answer: 'CyberLabX is a browser-based virtual cybersecurity laboratory built with React, Node.js, Express, MongoDB, and Docker. It uses dockerode to dynamically spin up, network-isolate, and cleanly terminate ephemeral challenge containers on demand, giving students an in-browser web terminal for security experiments like Nmap scanning without endangering the host server.',
    qualifications: 'Core Docker and dockerode container lifecycle has been tested and verified locally. Third-party Google OAuth credentials, admin transactional setup, a prepared real Kali VM image, and lab-expiry acceptance remain unverified academic dependencies.',
    action: { label: 'Explore CyberLabX Architecture', targetId: 'architecture', project: 'cyberlabx' }
  },
  {
    keywords: ['stockbill', 'architecture', 'django', 'postgresql', 'billing', 'inventory', 'acid'],
    question: 'Explain the architecture of StockBill.',
    answer: 'StockBill is a high-integrity FMCG inventory management and billing engine. Its architecture consists of a React/Vite dashboard, a Django REST Framework backend with decoupled apps (accounts, inventory, billing, customers), and a PostgreSQL relational database. Multi-item checkout, stock depletion, and credit ledger mutations are wrapped inside atomic PostgreSQL database transactions with row-level locking (SELECT ... FOR UPDATE) to eliminate inventory drift and negative stock anomalies.',
    qualifications: 'StockBill uses a Django backend (not MERN). The interactive demonstration in this portfolio is a frontend simulation of its PostgreSQL transactional workflow.',
    action: { label: 'Open StockBill Transaction Simulator', targetId: 'laboratory', project: 'stockbill' }
  },
  {
    keywords: ['hemophysio', 'machine learning', 'ml', 'lstm', 'pose', 'mediapipe', 'loso', 'accuracy'],
    question: 'What ML approach did HemoPhysio use?',
    answer: 'HemoPhysio uses computer-vision-based pose estimation (MediaPipe) on monocular RGB video to extract skeletal landmarks across 11 physical therapy exercises. It calculates 34 selected biomechanical kinematic features (joint angles, angular velocities, accelerations, and compensatory symmetry) and models repetition temporal dynamics using a PyTorch LSTM. To prevent inter-subject data leakage, it was evaluated using strict Leave-One-Subject-Out (LOSO) cross-validation across 195 verified repetitions, achieving approximately 78.97% overall accuracy and 77.42% balanced accuracy.',
    qualifications: 'HemoPhysio is a research prototype for assisted physiotherapy evaluation. It is NOT a medical diagnostic system and does not claim clinical validation.',
    action: { label: 'Inspect HemoPhysio ML Pipeline', targetId: 'architecture', project: 'haemophilia-exercise-analysis' }
  },
  {
    keywords: ['smartspray', 'auto', 'assisted', 'modes', 'pesticide', 'yolo', 'esp32'],
    question: 'What is the difference between AUTO and ASSISTED in SmartSpray?',
    answer: 'SmartSpray features a tri-modal operational architecture: 1) AUTO mode detects weeds using real-time YOLO object detection and automatically triggers the micro-pump; 2) ASSISTED mode detects weeds, renders bounding boxes and confidence scores, but pauses and requires an explicit operator confirmation before triggering chemical actuation; 3) MANUAL mode provides direct physical operator override. Both automated modes are protected by an embedded hardware safety timeout on the ESP32 (max 1500ms spray pulse) to avoid chemical pooling.',
    qualifications: 'The portfolio laboratory presents an interactive software and hardware control simulation. It is not connected to a physical ESP32 or pump in real time.',
    action: { label: 'Test SmartSpray Control Modes', targetId: 'laboratory', project: 'smart-spray' }
  },
  {
    keywords: ['docker', 'containers', 'containerization'],
    question: 'What projects involve Docker?',
    answer: 'Two main projects feature Docker: 1) CyberLabX uses dockerode to programmatically orchestrate ephemeral challenge containers, allocate CPU/RAM resource limits, and bind isolated bridge networks; 2) StockBill uses Docker and Docker Compose to containerize the Django REST API, React frontend, and PostgreSQL database into deterministic services for self-hosted distribution warehouses.',
    qualifications: 'CyberLabX interacts directly with the Docker daemon socket API on backend servers.',
    action: { label: 'Launch CyberLabX Container Simulator', targetId: 'laboratory', project: 'cyberlabx' }
  },
  {
    keywords: ['technologies', 'skills', 'stack', 'languages', 'tools'],
    question: 'Which technologies does Devesh use?',
    answer: 'Devesh’s technical stack spans: Languages: Python, Java, C, C++, JavaScript (ES6+), SQL; Backend & Web: Django, Django REST Framework, Node.js, Express.js, React, Vite; Machine Learning & Vision: PyTorch, OpenCV, YOLO (v8/v11), LSTM Networks, MediaPipe, Scikit-Learn, NumPy; Embedded Systems: ESP32 microcontrollers, C++ firmware, PWM pump control, serial communication; Databases & Infrastructure: PostgreSQL, MySQL, MongoDB, Docker, dockerode, Git, Linux/Nginx.',
    qualifications: 'Skills are mapped directly to verified project implementations without artificial proficiency percentages.',
    action: { label: 'View Skills Constellation', targetId: 'skills' }
  },
  {
    keywords: ['resume', 'cv', 'download', 'pdf'],
    question: 'Where can I download Devesh’s résumé?',
    answer: 'Devesh’s verified résumé is accessible with a single click at /devesh-shukla-resume.pdf or directly via the "RECRUITER VIEW" button in the navigation bar. You can also view a clean, printable overview right in this browser.',
    qualifications: 'Contains verified education and internship records; no fabricated CGPA or unverified metrics.',
    action: { label: 'Download Verified Résumé (PDF)', targetUrl: '/devesh-shukla-resume.pdf' }
  },
  {
    keywords: ['education', 'college', 'degree', 'somaiya', 'graduation'],
    question: 'What is Devesh’s educational background?',
    answer: 'Devesh Shukla is pursuing a Bachelor of Technology (BTech) in Information Technology at K. J. Somaiya Institute of Technology in Mumbai, India, with an expected graduation in 2028.',
    qualifications: 'Verified student status. CGPA and education start date are not publicly displayed in accordance with verified source records.',
    action: { label: 'View Education & Foundation', targetId: 'education' }
  },
  {
    keywords: ['experience', 'internship', 'work'],
    question: 'What is Devesh’s verified work experience?',
    answer: 'Devesh completed a 2-month Software Developer Internship at K. J. Somaiya Institute of Technology in Mumbai, contributing to internal institutional web applications across front-end dynamic interfaces, back-end application layers, database normalization, and relational querying.',
    qualifications: 'Verified 2-month internship record.',
    action: { label: 'Inspect Experience Record', targetId: 'education' }
  },
  {
    keywords: ['loso', 'validation', 'leakage', 'leave-one-subject-out'],
    question: 'Why does Leave-One-Subject-Out (LOSO) validation matter in HemoPhysio?',
    answer: 'Standard random k-fold cross-validation randomly splits video frames or repetitions. Since frames from the same person share facial features, clothing, body proportions, and lighting, the model easily memorizes subject identity rather than exercise kinematics, artificially boosting accuracy to 95%+. Leave-One-Subject-Out (LOSO) strictly withholds all data from a subject during training and tests purely on unseen participants, yielding honest generalizability (~78.97% overall accuracy across 195 verified repetitions).',
    qualifications: 'Reported metrics are conservative and empirical; designed to prevent misleading clinical claims.',
    action: { label: 'Read Engineering Decision on LOSO', targetId: 'decisions', decisionId: 'hemophysio-loso-validation' }
  }
]

