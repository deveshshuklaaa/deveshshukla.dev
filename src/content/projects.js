/**
 * Project content for the home tiles, the case-study pages and the resume.
 * Plain data only: no React, no DOM. Copied from the old src/data files and the repo READMEs.
 * Every figure here is taken from the project's own repository.
 *
 * @typedef {Object} Decision
 * @property {string} title
 * @property {string} problem
 * @property {{ name: string, verdict: string }[]} options
 * @property {string} chosen
 * @property {string} tradeoff
 *
 * @typedef {Object} Project
 * @property {'hemophysio'|'stockbill'|'smartspray'|'cyberlabx'|'pura-air'|'reserve-juggler'|'skillconnect'} slug
 * @property {string} number
 * @property {boolean} featured
 * @property {string} year
 * @property {string[]} resumeBullets
 * @property {string} title
 * @property {string} label
 * @property {string} oneLiner
 * @property {string} role
 * @property {boolean} team
 * @property {string[]} stack
 * @property {string} repoUrl
 * @property {string | null} demoUrl  Live deployment, if one exists.
 * @property {{ label: string, username: string, password: string }[]} demoLogins  Public demo accounts for demoUrl (empty when none).
 * @property {string} status
 * @property {{ headline: string, qualification: string } | null} result
 * @property {{
 *   problem: string,
 *   built: string,
 *   myPart: string[],
 *   flow: { label: string, detail: string }[],
 *   decisions: Decision[],
 *   results: string[],
 *   caveats: string[]
 * }} caseStudy
 */

/** @type {Project[]} */
export const projects = [
  {
    slug: 'hemophysio',
    number: '01',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built a 280-repetition, human-reviewed elbow-flexion dataset from 29 videos with 34 kinematic features.',
      'Benchmarked LSTMs, rule-based and classical models under grouped validation; chose an RBF SVM.',
      'Reached 86.62% balanced accuracy in source-grouped 5-fold CV and 84.26% leave-one-video-out.',
    ],
    title: 'HemoPhysio',
    label: 'COMPUTER VISION + ML',
    oneLiner: 'Scores assisted elbow-flexion repetitions from ordinary video, using pose landmarks and an SVM.',
    role: 'Built the assisted elbow-flexion model',
    team: true,
    stack: ['Python', 'scikit-learn', 'MediaPipe', 'PyTorch', 'NumPy', 'OpenCV'],
    repoUrl: 'https://github.com/dhruvsharma06-web/Haemophilia',
    demoUrl: null,
    demoLogins: [],
    status: 'Research prototype',
    result: {
      headline: '86.62% balanced accuracy (88.21% accuracy) on 280 human-reviewed repetitions, with no video in both training and test.',
      qualification:
        'Source-grouped 5-fold cross-validation; 84.26% when each of the 29 videos is held out in turn. Research prototype, not a medical device, no clinical validation.',
    },
    caseStudy: {
      problem:
        'People with haemophilia who do guided physiotherapy need an objective check of how each exercise is performed, here assisted elbow flexion. A clinician judging by eye is subjective, and wearable sensors can be intrusive or unavailable.',
      built:
        'A model that decides whether an assisted elbow-flexion repetition was done correctly, from ordinary video. Pose landmarks are summarised into 34 kinematic features per repetition (elbow angles and range of motion, speeds, elbow flare, left-right asymmetry, torso lean, phase timing), and a class-balanced RBF support vector machine scores them. A causal segmenter splits a live webcam stream into repetitions.',
      myPart: [
        'Built the dataset: 280 human-reviewed repetitions from 29 videos, after checking folder labels against per-repetition review.',
        'Designed the 34 kinematic features and the scoring pipeline (imputation, scaling, RBF SVM).',
        'Ran the evaluation: subject- and video-grouped validation, LSTM and rule baselines, and a 509-configuration sweep checked with nested cross-validation.',
      ],
      flow: [
        { label: 'Video input', detail: 'An ordinary camera records the patient doing assisted elbow flexion. No depth camera or wearable.' },
        { label: 'Pose landmarks', detail: 'MediaPipe pose gives 3D world landmarks for every frame.' },
        { label: 'Repetition segmentation', detail: 'A causal cycle segmenter finds where each repetition starts and ends in a continuous stream.' },
        { label: 'Kinematic features', detail: '34 numbers per repetition: elbow angles and range of motion, speeds, flare, asymmetry, torso lean and phase timing.' },
        { label: 'Classifier', detail: 'Mean imputation, standard scaling and an RBF SVM with balanced class weights label the repetition correct or incorrect.' },
      ],
      decisions: [
        {
          title: 'An SVM on per-repetition features instead of an LSTM',
          problem:
            'With only a few people recorded, a sequence model can memorise each person instead of learning what a wrong repetition looks like.',
          options: [
            { name: 'LSTM over frame windows', verdict: 'Built and tested two versions. Leave-one-subject-out on 195 repetitions gave 77.42% balanced accuracy at best, below a simple rule set.' },
            { name: 'Hand-tuned biomechanical rules', verdict: 'Transparent and reached 85.24% balanced accuracy across subjects, but every threshold is set by hand.' },
            { name: 'RBF SVM on 34 per-repetition features', verdict: 'Chosen. 86.62% balanced accuracy on the larger 280-repetition dataset with video-grouped folds.' },
          ],
          chosen: 'Summarise each repetition as 34 kinematic features and score it with a class-balanced RBF SVM.',
          tradeoff: 'Gives up frame-by-frame modelling, so a separate segmenter has to find repetition boundaries in a live stream.',
        },
        {
          title: 'Grouped validation instead of random k-fold',
          problem:
            'With random splits, frames from the same person land in both training and test sets. The model learns the person, and the score looks better than it is.',
          options: [
            { name: 'Random frame-level k-fold', verdict: 'Measured above 95%, because frames from the same person leak between training and test. Would not hold on a new patient.' },
            { name: 'Leave-one-subject-out', verdict: 'Used on the first 3-person dataset. Honest, but very noisy with so few people.' },
            { name: 'Source-grouped 5-fold and leave-one-video-out', verdict: 'Chosen for the 280-repetition dataset. No video appears in both training and test.' },
          ],
          chosen: 'StratifiedGroupKFold grouped by source video, plus leave-one-video-out across all 29 videos.',
          tradeoff: 'The reported scores are lower than a leaky benchmark, but they reflect performance on recordings the model has never seen.',
        },
        {
          title: 'Keep the baseline after a 509-configuration sweep',
          problem: 'A wider hyperparameter search found a model that looked 1.03 points better.',
          options: [
            { name: 'Ship the best model from the sweep', verdict: 'Its gain disappeared once hyperparameters were chosen inside nested folds: 85.38%, 1.24 points below the baseline.' },
            { name: 'Keep the untuned baseline', verdict: 'Chosen. It generalises better to new videos.' },
          ],
          chosen: 'Freeze the baseline BalancedSVM as the model the app uses.',
          tradeoff: 'Possible small gains are left on the table in exchange for a number that holds up.',
        },
      ],
      results: [
        '88.21% accuracy and 86.62% balanced accuracy in source-grouped 5-fold cross-validation on 280 repetitions.',
        '84.26% balanced accuracy and 86.07% accuracy when each of the 29 source videos is held out in turn.',
        'On continuous webcam streams, the segmenter completed 88.2% of repetitions and end-to-end classification was 86.3% accurate.',
      ],
      caveats: [
        'Research prototype for assisted physiotherapy evaluation. Not a medical device, and no clinical validation is claimed.',
        'Small dataset: 280 repetitions from 29 videos recorded in 5 sessions.',
        'Team repository: I built the assisted elbow-flexion model; teammates built the app and the other exercises.',
      ],
    },
  },
  {
    slug: 'stockbill',
    number: '02',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built and deployed a GST billing and inventory system for an FMCG distributor in Django and React.',
      'Made invoice posting atomic with row locks and DB triggers so concurrent sales cannot oversell stock.',
      'Added gapless GST invoice numbers, credit notes, a supplier ledger, GSTR-1 export and PDF invoices.',
    ],
    title: 'StockBill',
    label: 'FULL-STACK',
    oneLiner: 'GST billing and inventory for a distributor, where every sale locks the stock row inside one transaction.',
    role: 'Solo project',
    team: false,
    stack: ['Django REST Framework', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    repoUrl: 'https://github.com/deveshshuklaaa/StockBill',
    demoUrl: 'https://demo.stockbill.app',
    demoLogins: [
      { label: 'Admin (full version)', username: 'admin', password: 'Dd-Q5xbuJL9jiDzPK' },
      { label: 'Staff', username: 'demo', password: 'Demo-6EAtIE' },
    ],
    status: 'Deployed: V1 built for one distributor, with public demo accounts',
    result: {
      headline: 'Every balance-changing operation runs in one transaction, locks the stock row and writes a ledger entry.',
      qualification:
        'Posted records are protected by PostgreSQL triggers. The public demo runs on fictional sample data, with an admin and a staff account.',
    },
    caseStudy: {
      problem:
        'An FMCG distributor bills fast-moving goods all day, often from more than one counter. It needs GST-ready invoices, customer credit and supplier balances that reconcile, and stock counts that never drift when two people bill the same item at once.',
      built:
        'A billing and inventory system with a Django REST Framework backend on PostgreSQL and a React and Vite frontend that also installs as a mobile app (PWA). It covers stock across warehouses, purchasing and supplier returns, GST invoices with gapless numbering per financial year, credit notes and amendments, a supplier ledger, PDF invoices, a GSTR-1 HSN report with Excel export, and an insights page (margins, top movers, receivables ageing, dead stock, reorder suggestions).',
      myPart: [
        'Built it alone: all 138 commits in the repository are mine.',
        'The schema, the transactional billing services and the database triggers that make posted records immutable.',
        'The React frontend, the mobile PWA screens and the analytics module.',
        'The production Docker stack (Django, PostgreSQL, nginx and a Cloudflare Tunnel) behind the hosted copies.',
      ],
      flow: [
        { label: 'React app', detail: 'Counter staff search products, enter quantities and post invoices, on desktop or phone.' },
        { label: 'REST API', detail: 'Token-authenticated Django REST Framework endpoints, with admin and staff roles and throttled login.' },
        { label: 'Transaction', detail: 'Posting runs inside transaction.atomic() and locks the stock balance with select_for_update().' },
        { label: 'Stock and ledgers', detail: 'Stock, the stock ledger and the customer or supplier ledger change together, or not at all.' },
        { label: 'Invoice', detail: 'The sale gets the next gapless GST invoice number and a PDF; posted rows are protected by triggers.' },
      ],
      decisions: [
        {
          title: 'Let PostgreSQL enforce consistency',
          problem:
            'Two counters can sell the same last item, or leave stock and the ledger out of step, if deducting stock and creating the invoice are not one atomic step.',
          options: [
            { name: 'Check stock in application code, then write', verdict: 'Two requests can both pass the check before either writes.' },
            { name: 'Transactions with row locks, plus triggers on posted records', verdict: 'Chosen. The database serialises sales of the same item and refuses edits to posted ledgers.' },
          ],
          chosen: 'Every balance-changing operation runs in transaction.atomic(), locks the balance row with select_for_update() and writes a stock ledger row.',
          tradeoff: 'Sales of the same item queue behind each other, so transactions are kept short.',
        },
        {
          title: 'Separate Django apps by business area',
          problem: 'Billing, inventory, customers and accounts change for different reasons and should not share one large module.',
          options: [
            { name: 'One monolithic app', verdict: 'Quicker to start, but permissions and validation spread everywhere.' },
            { name: 'accounts, customers, inventory, billing and analytics apps', verdict: 'Chosen. Each owns its models, serializers and permissions.' },
          ],
          chosen: 'Decoupled apps with explicit serializers and role-based permissions.',
          tradeoff: 'More files and wiring up front.',
        },
        {
          title: 'Docker for both the shop PC and the cloud',
          problem: 'V1 targets a single PC at the distributor, but a public demo needs a hosted copy.',
          options: [
            { name: 'Manual install of each service', verdict: 'Easy to get wrong and hard to repeat.' },
            { name: 'Docker Compose for development and production', verdict: 'Chosen. Django and PostgreSQL locally; production adds nginx and a Cloudflare Tunnel.' },
          ],
          chosen: 'Two Compose stacks from the same images: a local one and a production one behind a Cloudflare Tunnel.',
          tradeoff: 'Two deployment paths to keep in step.',
        },
      ],
      results: [
        'A public demo runs at demo.stockbill.app on fictional data.',
        'Backend test suites cover billing, GST numbering, credit notes, amendments, exports and analytics.',
        'Invoice posting, stock and ledger updates happen in a single locked transaction.',
      ],
      caveats: [
        'V1 does not do e-invoicing (IRN), e-way bills, reverse charge or barcode scanning.',
        'The demo has two accounts: admin sees everything, including profit and loss, reversals and cancellations; staff sees the billing counter view.',
        'The tile on this site simulates two checkouts in the browser; it does not call the backend.',
      ],
    },
  },
  {
    slug: 'smartspray',
    number: '03',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built the FastAPI backend and serial pump bridge for a crop-spraying prototype with an ESP32 pump.',
      'Added AUTO, ASSISTED and MANUAL modes, gated on device status and a physical emergency stop.',
      'Prepared the leaf-disease dataset and webcam YOLO inference that tells the pump where to spray.',
    ],
    title: 'SmartSpray',
    label: 'EDGE AI + HARDWARE',
    oneLiner: 'A camera finds diseased leaves with YOLO, and a FastAPI bridge tells an ESP32 pump when to spray.',
    role: 'Backend, vision pipeline and pump control',
    team: true,
    stack: ['Python', 'FastAPI', 'YOLO', 'PyTorch', 'Flutter', 'ESP32', 'SQLite'],
    repoUrl: 'https://github.com/deveshshuklaaa/SmartSpray',
    demoUrl: null,
    demoLogins: [],
    status: 'Hardware and software prototype',
    result: {
      headline: 'Camera to pump pipeline with three control modes, an emergency stop and a firmware cap of 3000 ms per spray pulse.',
      qualification: 'A team prototype, not a field-ready product. The tile on this site is a simulation; no hardware is connected.',
    },
    caseStudy: {
      problem:
        'Spraying a whole field wastes chemicals, raises costs and contaminates the surroundings. Spraying only the plants that need it takes visual detection and a pump that follows it safely.',
      built:
        'A prototype where a YOLO segmentation model finds diseased leaves in camera frames, a FastAPI backend decides whether to spray according to the current mode, and a serial bridge sends timed spray commands to an ESP32 that switches the pump. A Flutter app shows detections and controls the modes.',
      myPart: [
        'The FastAPI backend: device and spray-event storage, the hardware controller and its three modes.',
        'The serial bridge to the ESP32, with a lock so only one command is on the wire at a time.',
        'The vision groundwork: dataset preparation, a webcam collection protocol and YOLO inference.',
        'Integrating the Flutter app with the backend. Teammates built the app screens and the MOSFET firmware.',
      ],
      flow: [
        { label: 'Camera', detail: 'A webcam or phone camera captures frames of the plants.' },
        { label: 'YOLO model', detail: 'A YOLO11n segmentation baseline trained on leaf-disease images returns detections with confidence scores.' },
        { label: 'Hardware controller', detail: 'Checks the device is online, the mode allows spraying and the emergency stop is not pressed.' },
        { label: 'Serial bridge', detail: 'Sends a timed SPRAY command to the ESP32 at 115200 baud and waits for its acknowledgement.' },
        { label: 'ESP32 firmware', detail: 'Switches the pump and caps every pulse at 3000 ms.' },
      ],
      decisions: [
        {
          title: 'Three modes: AUTO, ASSISTED, MANUAL',
          problem: 'A fully automatic sprayer could spray healthy plants after a false detection.',
          options: [
            { name: 'AUTO only', verdict: 'Fastest, but no human check on odd cases.' },
            { name: 'MANUAL only', verdict: 'Safe, but gives up the benefit of vision.' },
            { name: 'AUTO, ASSISTED and MANUAL', verdict: 'Chosen. ASSISTED waits for the operator to approve each spray; MANUAL hands over direct control.' },
          ],
          chosen: 'Every spray request passes the same gates: device exists, device online, correct mode, emergency stop inactive.',
          tradeoff: 'ASSISTED mode is slower because the operator confirms each spray.',
        },
        {
          title: 'One serial bridge instead of writes from the detection loop',
          problem: 'Writing to the serial port inside the detection loop can block frame capture and interleave commands.',
          options: [
            { name: 'Serial writes from the inference code', verdict: 'Tightly coupled: a stalled port stalls detection.' },
            { name: 'A serial manager with a lock', verdict: 'Chosen. Commands go out one at a time and each waits for an acknowledgement.' },
          ],
          chosen: 'A serial manager owns the port; the hardware controller records every spray as an event and recovers unfinished ones on restart.',
          tradeoff: 'Spray requests queue behind each other.',
        },
        {
          title: 'Limits inside the firmware',
          problem: 'If the link to the computer fails while the pump is on, it could keep spraying.',
          options: [
            { name: 'Rely on the computer to send a stop', verdict: 'Fails exactly when the link fails.' },
            { name: 'Limits on the ESP32 itself', verdict: 'Chosen. A 3000 ms cap per pulse, a 10 s heartbeat timeout and a physical emergency stop button.' },
          ],
          chosen: 'The firmware enforces its own limits, whatever the backend sends.',
          tradeoff: 'Longer sprays need repeated pulses.',
        },
      ],
      results: [
        'Detections, the mode gates and timed pump commands run end to end on the prototype.',
        'In ASSISTED mode no spray happens until the operator approves it.',
      ],
      caveats: [
        'Hardware and software prototype, not a field-ready product.',
        'Team project: teammates built the Flutter screens and the ESP32 MOSFET firmware. A later rewrite by the team lives in dhruvsharma06-web/smart_spray_ai.',
        'The tile on this site simulates the system. No ESP32 or pump is connected to the browser.',
      ],
    },
  },
  {
    slug: 'cyberlabx',
    number: '04',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built a cybersecurity lab that runs each student\'s Kali container on its own internal Docker network.',
      'Used dockerode to cap lab CPU and RAM and remove expired sessions automatically after 45 minutes.',
      'Added a browser terminal with command-graded Nmap and DoS lab tasks, quizzes and PDF reports.',
    ],
    title: 'CyberLabX',
    label: 'SECURITY + CONTAINERS',
    oneLiner: 'Each student gets a throwaway Kali lab on its own Docker network, with CPU and RAM limits.',
    role: 'Primary author: labs, terminal and grading',
    team: true,
    stack: ['TypeScript', 'Express', 'dockerode', 'React', 'MongoDB', 'Docker', 'Socket.IO'],
    repoUrl: 'https://github.com/deveshshuklaaa/CyberLabX',
    demoUrl: null,
    demoLogins: [],
    status: 'Academic project, Nmap lab verified end to end on local Docker',
    result: {
      headline: 'Each lab session gets its own Kali container and target on an internal network, capped at 0.5 vCPU and 512 MB, removed when it ends.',
      qualification:
        'Verified live on local Docker: provisioning, terminal, 4 graded scans (75/75), quiz, PDF report, stop and cleanup. Not deployed publicly.',
    },
    caseStudy: {
      problem:
        'Hands-on security training needs a separate environment for each student, so scans and attacks cannot hurt the host or other learners.',
      built:
        'A browser-based cybersecurity lab. dockerode starts a disposable Kali container and a private target for each attempt, on a new internal Docker network. Students work in a browser terminal, tasks are graded by checking the commands they ran, and progress ends in a PDF report. Faculty and admin dashboards manage enrollment and cohorts.',
      myPart: [
        'The original build: container provisioning, the lab lifecycle and the end-to-end flow.',
        'The Nmap and controlled DoS experiments, the browser terminal and the grading.',
        'Real Kali integration, Google sign-in code and student enrollment.',
        'A teammate built the faculty and admin dashboards and the registration screens.',
      ],
      flow: [
        { label: 'Student portal', detail: 'A React page lists experiments and opens an xterm browser terminal over Socket.IO.' },
        { label: 'Express API', detail: 'Password login with bcrypt and a JWT in an HttpOnly cookie, rate-limited, with MongoDB storage.' },
        { label: 'dockerode', detail: 'Creates the attempt network, the Kali container and the target, and polls the target until it is healthy.' },
        { label: 'Isolated lab', detail: 'Internal-only network, no published ports, 0.5 vCPU and 512 MB by default, 128 processes, all capabilities dropped.' },
        { label: 'Session sweeper', detail: 'Every 15 seconds it removes labs past their 45-minute limit, along with their networks.' },
      ],
      decisions: [
        {
          title: 'dockerode instead of shell commands',
          problem:
            'Running "docker run" through a child process risks command injection, makes output hard to parse, and leaves orphan containers behind.',
          options: [
            { name: 'child_process.exec shell calls', verdict: 'Injection risk and fragile output parsing.' },
            { name: 'Kubernetes', verdict: 'Too heavy for a small institutional lab.' },
            { name: 'dockerode over the Docker socket', verdict: 'Chosen. Typed API calls and resource limits set in code.' },
          ],
          chosen: 'Container specs (CPU, memory, process limit, capabilities, network) are set in code for every attempt.',
          tradeoff: 'The backend host needs the Docker socket, so it must never be exposed to clients.',
        },
        {
          title: 'A new internal network for every attempt',
          problem: 'On a shared Docker network, one student could scan or attack another student\'s container.',
          options: [
            { name: 'Shared default bridge network', verdict: 'No isolation between students.' },
            { name: 'Internal network per attempt', verdict: 'Chosen. No published ports and no route out.' },
          ],
          chosen: 'Each attempt gets its own network; stopping or expiring the lab removes the containers and the network and keeps the records.',
          tradeoff: 'Every lab start creates and later removes a network.',
        },
      ],
      results: [
        'The Nmap lab passed live on Docker: provisioning, terminal, 4 graded scans (75/75), quiz, PDF report, stop and cleanup.',
        'Registration, login and the login rate limit were verified live.',
      ],
      caveats: [
        'Academic project, not deployed. The repository marks it as not approved for public hosting.',
        'Not yet verified: natural 45-minute expiry, the other experiments end to end, and Google sign-in with real credentials.',
        'The newest work is on the codex/complete-local-takeover branch, not main.',
      ],
    },
  },
  {
    slug: 'pura-air',
    number: '05',
    featured: false,
    year: '2026',
    resumeBullets: [
      'Designed the data contract and built the prediction service that tells an air purifier when to start.',
      'Integrated a Python forecast sidecar and the Flutter app; ran shadow and live tests on the real ESP32 unit.',
    ],
    title: 'PURA AIR',
    label: 'IOT + PREDICTIVE AIR QUALITY',
    oneLiner: 'A purifier that forecasts when air will cross a limit and starts the fan before it does.',
    role: 'Co-author: data contract, prediction service and integration',
    team: true,
    stack: ['Node.js', 'Python', 'Firebase', 'Flutter', 'ESP32'],
    repoUrl: 'https://github.com/deveshshuklaaa/pura-air-platform',
    demoUrl: null,
    demoLogins: [],
    status: 'v1.1-integrated: works end to end on the real unit, not a finished product',
    result: {
      headline: 'In SMART mode the real fan followed the service\'s decision within about 5 s, with 99.8% agreement over a test run.',
      qualification:
        'One unit (TEST-001). The unit has not yet been seen reacting to rising pollution, and the forecast exists only while the service runs on a laptop.',
    },
    caseStudy: {
      problem:
        'A normal air purifier reacts after the air is already bad. PURA AIR is a predictive indoor air-quality purifier: it forecasts when readings will cross a limit and acts earlier.',
      built:
        'A two-board ESP32 unit (sensors and cloud on one board; screen, buttons, fan and mist relays on the other) reports PM1, PM2.5, PM10, CO2, temperature and humidity to Firebase. A prediction service forecasts threshold crossings and, in SMART mode, tells the unit to start purifying. A Flutter app shows live air, the Indian AQI, the forecast, history and alerts.',
      myPart: [
        'The Realtime Database data contract that every part follows.',
        'The prediction service and the fan and mist decision policy.',
        'The Firestore history, and the wrapper and client for the forecast sidecar.',
        'The app\'s live data path, and live integration and testing on the real unit.',
      ],
      flow: [
        { label: 'Sensors', detail: 'The first ESP32 board writes sensor readings to Firebase every 5 seconds.' },
        { label: 'Firebase', detail: 'The Realtime Database holds readings, state, mode and the forecast, following the data contract.' },
        { label: 'Prediction service', detail: 'Cleans the readings, runs threshold-proximity forecasting and a Python sidecar, then decides fan and mist.' },
        { label: 'Unit', detail: 'In SMART mode the unit reads the forecast every 5 seconds and switches the fan and mist relays.' },
        { label: 'Flutter app', detail: 'Shows live air, Indian AQI, the forecast, history and alerts, and lets the owner pick the mode.' },
      ],
      decisions: [
        {
          title: 'Leave out PM readings taken while the mist is on',
          problem: 'Mist inflates particle readings, which would make the forecast react to the purifier itself.',
          options: [
            { name: 'Use every PM reading', verdict: 'On 5 Dec PM2.5 went from 42 to 124 µg/m³ during mist, so the forecast would be misled.' },
            { name: 'Exclude PM readings taken during mist', verdict: 'Chosen.' },
          ],
          chosen: 'Mist-time PM readings are excluded from the forecast input.',
          tradeoff: 'Mist is disabled in the live policy until the settle time is measured: PM still read 86 µg/m³ 120 s after mist stopped.',
        },
        {
          title: 'Stop the service with a stop file',
          problem: 'If the service is killed, the unit keeps the last fan and mist command in SMART mode.',
          options: [
            { name: 'Kill the process', verdict: 'Leaves the last command in place.' },
            { name: 'A stop file the service watches', verdict: 'Chosen. The service writes fan:false and mist:false once, then exits.' },
          ],
          chosen: 'A stop file makes the service write fan:false and mist:false before it exits.',
          tradeoff: 'After the service stops, the forecast goes stale and the app shows "Prediction offline".',
        },
      ],
      results: [
        'Live readings reach Firebase and the app.',
        'On 2 Dec the real fan followed the service\'s decision within 5.01 s in SMART mode, with 519 of 520 readings (99.8%) in agreement.',
        'No oscillation, stale data or write errors in a 50-minute shadow run and a 20-minute live run on 5 Dec (no pollution event happened, so the fan stayed off). An earlier fan-relay oscillation is fixed and covered by a regression test.',
        'The Indian AQI in the app matched the unit\'s screen (both showed 85).',
        'Test counts at v1.1-integrated: backend 168/168, sidecar 9/9, root app 88/88, new app 144/144.',
      ],
      caveats: [
        'Not a finished product. A patent application has been filed in India for the target system; its text is private and is not described here.',
        'The prediction service runs on a laptop only. With it off there is no forecast, history or alerts.',
        'The model is unvalidated on the unit\'s PM sensor. On the 2 Dec data it was slightly worse than persistence (weak evidence).',
        'Known open issues on main: phone mode changes are not applied by the unit yet, and the app History tab fails. A firmware fix and a v2 app are on unmerged branches.',
        'Team project: a teammate built the hardware and firmware; Dhruv Sharma built the app UI and the forecast and cause models.',
      ],
    },
  },
  {
    slug: 'reserve-juggler',
    number: '06',
    featured: false,
    year: '2026',
    resumeBullets: [
      'Built the backend and PostgreSQL layer of a 24-hour hackathon treasury engine in a team of 3.',
      'Wrote the hourly simulation runtime and backtesting service; integrated the React frontend with the API.',
    ],
    title: 'Reserve Juggler',
    label: 'FINTECH + FORECASTING',
    oneLiner: 'Forecasts near-term cash needs and decides how much to keep liquid and how much to move to yield.',
    role: 'Backend, database and integration (team of 3)',
    team: true,
    stack: ['FastAPI', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    repoUrl: 'https://github.com/deveshshuklaaa/reserve-juggler',
    demoUrl: null,
    demoLogins: [],
    status: 'Hackathon prototype (HackForge 2026, 24 hours)',
    result: null,
    caseStudy: {
      problem:
        'Digital banks hold idle cash to avoid shortfalls, which loses yield. Putting too much into yield vaults risks overdraft penalties or emergency liquidation fees when transactions spike. The hackathon problem was "The Reserve Juggler: The Idle Cash Problem".',
      built:
        'An uncertainty-aware treasury decision engine. It processes a synthetic transaction stream, forecasts near-term cash drain, estimates forecast uncertainty, computes a recommended liquid reserve and decides whether to sweep cash to a yield vault, withdraw it, hold, or raise a liquidity warning.',
      myPart: [
        'Workstream B: the versioned backend contracts, PostgreSQL persistence for the four-tier treasury, and the organizer dataset import.',
        'The hourly simulation runtime and the backtesting service, with a cutoff so each decision only sees data published before it.',
        'Integration: connected the React frontend to the backend API and fixed the contract mismatches for the final submission.',
      ],
      flow: [
        { label: 'Transaction simulator', detail: 'Generates a synthetic transaction stream; the integrated prototype replays the organizer\'s four-tier dataset at hourly resolution.' },
        { label: 'Aggregation', detail: 'Ingests transactions and aggregates them in real time.' },
        { label: 'Forecast', detail: 'Projects net cash drain over rolling horizons and estimates the uncertainty.' },
        { label: 'Reserve engine', detail: 'Turns the forecast and uncertainty into a required liquid reserve.' },
        { label: 'Treasury decision', detail: 'Chooses HOLD, SWEEP, WITHDRAW or LIQUIDITY_WARNING and simulates the move between checking and the yield vault.' },
        { label: 'Dashboard', detail: 'A React dashboard shows the decision, its explanation and the audit log.' },
      ],
      decisions: [
        {
          title: 'Size the reserve from forecast uncertainty',
          problem: 'A fixed reserve is either too large, which wastes yield, or too small, which risks a shortfall.',
          options: [
            { name: 'Keep all cash in checking', verdict: 'No shortfall risk, but earns no yield.' },
            { name: 'A fixed reserve amount', verdict: 'Ignores how volatile the cash flow currently is.' },
            { name: 'Forecast plus an uncertainty buffer', verdict: 'Chosen. The reserve follows the forecast and how unsure it is.' },
          ],
          chosen: 'Compute a required reserve from the forecast and a safety buffer, then act on the gap between checking balance and that reserve.',
          tradeoff: 'More moving parts than a fixed rule, and the result depends on the quality of the forecast.',
        },
      ],
      results: [
        'The engine runs a full pipeline from transactions to a simulated sweep or withdrawal, with a decision explanation and audit log.',
      ],
      caveats: [
        'Hackathon prototype on synthetic data and simulated balances. It connects to no real accounts or money movement.',
        'The README notes setup and hotfix caveats for the real-backend demo (docs/SUBMISSION_HOTFIX.md).',
      ],
    },
  },
  {
    slug: 'skillconnect',
    number: '07',
    featured: false,
    year: '2025',
    resumeBullets: [
      'Led a team of 4 building a service-booking web app with customer, worker and admin roles in Java and JSP.',
      'Built the service category filter, change-password and delete-account flows over Servlets, JDBC and MySQL.',
    ],
    title: 'SkillConnect',
    label: 'FULL-STACK WEB',
    oneLiner: 'A service-booking web app with customer, worker and admin accounts, built with Java, JSP and MySQL.',
    role: 'Team lead (team of 4)',
    team: true,
    stack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Maven'],
    repoUrl: 'https://github.com/deveshshuklaaa/SkillConnect',
    demoUrl: null,
    demoLogins: [],
    status: 'Academic team project (2025), not currently deployed',
    result: null,
    caseStudy: {
      problem: 'People who need a service and workers who offer one need a simple place to register, log in and book each other.',
      built:
        'A service-booking web application. Customers and workers register and log in; workers list services with prices; customers browse by category, book and rate; an admin dashboard manages users, categories, services and bookings and shows popular services and top-rated workers. It follows MVC with JSP views, servlet controllers and JDBC, and builds as a Maven WAR for Tomcat.',
      myPart: [
        'Led a team of 4, coordinating module development and integration.',
        'Built the service category filter, the change-password and delete-account flows, and the contact and about pages.',
      ],
      flow: [
        { label: 'JSP pages', detail: 'Login, customer and worker registration, and profile pages.' },
        { label: 'Servlets', detail: 'Handle the requests, authentication and session management.' },
        { label: 'JDBC', detail: 'Reads and writes to MySQL for create, read, update and delete operations.' },
        { label: 'MySQL', detail: 'Stores the application data (schema in skillconnect.sql).' },
        { label: 'Tomcat', detail: 'Runs the Maven-built WAR.' },
      ],
      decisions: [
        {
          title: 'MVC with JSP views, servlet controllers and JDBC',
          problem: 'Four people had to build modules in parallel and integrate them on time.',
          options: [
            { name: 'MVC: JSP for views, servlets as controllers, JDBC for data', verdict: 'Chosen. Modules can be built and integrated in parallel.' },
          ],
          chosen: 'Servlets handle requests and sessions, JSP pages render, and JDBC handles MySQL access.',
          tradeoff: 'More classes and wiring than a single-page approach.',
        },
      ],
      results: ['A working service-booking application with customer, worker and admin roles, bookings and ratings.'],
      caveats: [
        'Academic team project from 2025, not currently deployed.',
        'Passwords are stored in plain text in this version; hashing was on the list of open items.',
      ],
    },
  },
]

/** First four projects: large tiles with live demos. */
export const featuredProjects = projects.filter((p) => p.featured)

/** Remaining projects: compact tiles, each with its own case study. */
export const moreProjects = projects.filter((p) => !p.featured)

/**
 * @param {string} slug
 * @returns {Project | undefined}
 */
export const getProject = (slug) => projects.find((p) => p.slug === slug)
