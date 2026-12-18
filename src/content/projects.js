/**
 * Project content for the home tiles, the case-study pages and the resume.
 * Plain data only: no React, no DOM. Copied from the old src/data files and the repo READMEs.
 * Strings that contain 'TODO-CONFIRM:' wait for an answer from Devesh.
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
      'Built a pipeline turning video into 33 pose landmarks and 34 joint-angle and velocity features.',
      'Trained a PyTorch LSTM on sliding windows of those features to model each elbow-flexion repetition.',
      'Evaluated with Leave-One-Subject-Out on 195 verified repetitions: ~78.97% accuracy, 77.42% balanced.',
    ],
    title: 'HemoPhysio',
    label: 'COMPUTER VISION + TEMPORAL ML',
    oneLiner: 'Video to pose landmarks to joint angles to an LSTM that scores elbow-flexion repetitions.',
    role: 'Co-author: ML and kinematic-feature pipeline',
    team: true,
    stack: ['Python', 'PyTorch', 'LSTM', 'OpenCV', 'MediaPipe', 'NumPy', 'scikit-learn'],
    repoUrl: 'https://github.com/dhruvsharma06-web/Haemophilia',
    status: 'Research prototype',
    result: {
      headline: 'Leave-One-Subject-Out on 195 verified repetitions: ~78.97% accuracy, 77.42% balanced accuracy.',
      qualification:
        'Result on the study cohort with the full 34-feature model. Research prototype, not a medical diagnostic claim and no clinical validation.',
    },
    caseStudy: {
      problem:
        'People with haemophilia who do guided physiotherapy need an objective measure of joint movement, here assisted elbow flexion. A clinician judging by eye is subjective, and wearable goniometers can be intrusive or unavailable.',
      built:
        'A pipeline that extracts pose landmarks from ordinary video, computes 34 biomechanical features (joint angles, angular velocities, accelerations, trajectories) and models how each repetition unfolds over time with a PyTorch LSTM.',
      myPart: [
        'The machine-learning pipeline: pose landmarks to the 34 kinematic features.',
        'The temporal model over sliding repetition windows.',
        'The subject-aware evaluation (Leave-One-Subject-Out).',
      ],
      flow: [
        { label: 'Video input', detail: 'A single ordinary camera records the patient doing assisted elbow flexion. No depth camera or wearable.' },
        { label: 'Pose landmarks', detail: 'MediaPipe pose extracts 33 body landmarks per frame, with visibility confidences.' },
        { label: 'Kinematic features', detail: '34 features per frame: joint flexion angles, angular velocities, accelerations and trajectory curvature.' },
        { label: 'Sliding windows', detail: 'Feature vectors are grouped into windows that cover a repetition.' },
        { label: 'LSTM', detail: 'A PyTorch LSTM reads each window to capture cadence, velocity changes and range of motion over time.' },
        { label: 'Evaluation', detail: 'Leave-One-Subject-Out scoring on unseen participants gives repetition scores and range-of-motion metrics.' },
      ],
      decisions: [
        {
          title: 'A temporal model instead of a single-frame classifier',
          problem:
            'A single frame shows where the joints are at one instant. It cannot show speed, cadence, slowing down or tremor across a repetition.',
          options: [
            { name: 'Single-frame classifier (SVM or dense network)', verdict: 'Fast, but blind to cadence and velocity reversals, so it cannot spot an incomplete repetition.' },
            { name: 'ST-GCN (spatio-temporal graph network)', verdict: 'Richer structure, but heavier to run and more likely to overfit a small cohort.' },
            // TODO-CONFIRM: plain LSTM or bidirectional? (old decisions.js said bidirectional; everything else says LSTM)
            { name: 'Sliding-window LSTM on kinematic features', verdict: 'Chosen. Keeps time context and stays light enough for real-time feedback.' },
          ],
          chosen: '34 hand-built kinematic features fed to a multi-layer LSTM over sliding repetition windows.',
          tradeoff: 'Needs careful frame-rate sync and window tuning, but it captures the phases of a repetition.',
        },
        {
          title: 'Leave-One-Subject-Out validation instead of random k-fold',
          problem:
            'With random splits, frames or repetitions from the same person land in both training and test sets. The model learns the person, and the score looks better than it is.',
          options: [
            // TODO-CONFIRM: old copy claimed ">95%" for this option; dropped until Devesh confirms it was measured.
            { name: 'Random frame-level k-fold', verdict: 'Scores are inflated because frames from the same person leak between training and test. Would not hold on a new patient.' },
            { name: 'Random repetition-level k-fold', verdict: 'Better, but still leaks a person\'s limb proportions and baseline range of motion.' },
            { name: 'Leave-One-Subject-Out (LOSO)', verdict: 'Chosen. Trains on all other subjects and tests only on the one held out.' },
          ],
          chosen: 'Train on N-1 subjects, test on the held-out subject, repeat for every participant.',
          tradeoff: 'The reported number (~78.97%) is lower than a leaky benchmark, but it reflects how the model does on new people.',
        },
      ],
      results: [
        '~78.97% overall accuracy and 77.42% balanced accuracy under Leave-One-Subject-Out.',
        'Measured with the full 34-feature model on 195 manually verified repetitions.',
      ],
      caveats: [
        'Research prototype for assisted physiotherapy evaluation. Not a medical diagnostic system.',
        'No clinical validation is claimed.',
        'Small cohort: the 195 repetitions come from the study participants only.',
        'The repository is co-authored; the ML and kinematic-feature pipeline is my part.',
      ],
    },
  },
  {
    slug: 'stockbill',
    number: '02',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built an inventory and billing system for FMCG distributors with Django REST Framework and PostgreSQL.',
      'Made checkout atomic with @transaction.atomic and row locks so concurrent sales cannot oversell stock.',
      'Split the backend into accounts, billing and customers apps; packaged the stack with Docker Compose.',
    ],
    title: 'StockBill',
    label: 'FULL-STACK',
    oneLiner: 'Billing that never oversells: every sale locks the stock row inside one transaction.',
    role: 'Lead author',
    team: false,
    stack: ['Django REST Framework', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    repoUrl: 'https://github.com/deveshshuklaaa/StockBill',
    status: 'Working software, not yet deployed',
    result: {
      headline: 'Atomic stock and ledger updates, token auth with role-based permissions, one-command Docker setup.',
      qualification: 'Tested against multi-item billing workflows and audit logging. Not yet deployed.',
    },
    caseStudy: {
      problem:
        'FMCG distributors sell fast-moving goods across product tiers. They need an audit trail, customer credit ledgers that reconcile, and tax-ready invoices, without stock counts drifting when several people bill at once.',
      built:
        'A full-stack billing platform: a Django REST Framework backend on a normalized PostgreSQL schema, a React and Vite dashboard, and a Docker Compose setup for a self-hosted warehouse.',
      myPart: [
        'Everything: lead author of the repository.',
        'The relational schema and the transactional checkout.',
        'The modular DRF backend with token auth and role-based permissions.',
        'The React and Vite dashboard and the Docker packaging.',
      ],
      flow: [
        { label: 'Dashboard', detail: 'A React interface for cashiers and managers: SKU lookup, quantity entry and invoice requests.' },
        { label: 'REST API', detail: 'Token-authenticated Django REST Framework endpoints validate every request with explicit serializers.' },
        { label: 'Transaction', detail: 'Checkout runs inside @transaction.atomic and locks the stock rows with SELECT ... FOR UPDATE.' },
        { label: 'Stock and ledger', detail: 'Stock counts and the customer credit ledger change together, or not at all.' },
        { label: 'Invoice', detail: 'The committed sale becomes an invoice record and can trigger a low-stock alert.' },
      ],
      decisions: [
        {
          title: 'PostgreSQL transactions instead of locks in application code',
          problem:
            'Two billing sessions can sell the same last item, or leave stock and the ledger out of step, if deducting stock and creating the invoice are not one atomic step.',
          options: [
            { name: 'MongoDB document store', verdict: 'Flexible schema, but multi-collection consistency is harder and raises the risk of ledger mismatches.' },
            { name: 'Application-level locks (Redis)', verdict: 'Adds extra infrastructure and can fail on network timeouts.' },
            { name: 'PostgreSQL with explicit transactions and row locks', verdict: 'Chosen. The database itself enforces the integrity.' },
          ],
          chosen: 'A normalized schema with foreign keys, plus @transaction.atomic blocks and row-level locking at checkout.',
          tradeoff: 'Transactions must be scoped carefully to keep lock contention low at busy billing times.',
        },
        {
          title: 'A modular DRF backend with token auth',
          problem: 'Billing, customers and accounts change for different reasons and should not share one large module.',
          options: [
            { name: 'One monolithic app', verdict: 'Quicker to start, but permissions and validation spread everywhere.' },
            { name: 'Separate Django apps (accounts, billing, customers)', verdict: 'Chosen. Each app has its own serializers and permissions.' },
          ],
          chosen: 'Decoupled apps with explicit serializers, role-based permissions and strict input validation.',
          tradeoff: 'More files and wiring up front.',
        },
        {
          title: 'Docker Compose packaging',
          problem: 'A warehouse needs to run the whole system on its own machine without manual setup.',
          options: [
            { name: 'Manual install of each service', verdict: 'Easy to get wrong and hard to repeat.' },
            { name: 'Docker Compose with backend, frontend and PostgreSQL', verdict: 'Chosen. Same containers every time, isolated network, persistent volume.' },
          ],
          chosen: 'Three containers on a bridge network, with a volume for the database.',
          tradeoff: 'The warehouse needs Docker installed.',
        },
      ],
      results: [
        'Checkout updates stock and the credit ledger in a single transaction.',
        'Tested against multi-item billing workflows and audit logging.',
      ],
      caveats: [
        'Working software, not yet deployed.',
        'The live tile on this site simulates the transaction; it does not call a backend.',
      ],
    },
  },
  {
    slug: 'smartspray',
    number: '03',
    featured: true,
    year: '2026',
    resumeBullets: [
      'Built an agricultural spraying prototype combining YOLO weed detection and ESP32 PWM pump control.',
      'Coordinated vision inference and serial commands through an asynchronous FastAPI service.',
      'Implemented AUTO, ASSISTED and MANUAL modes, plus a firmware timeout that closes the pump.',
    ],
    title: 'SmartSpray',
    label: 'EDGE AI + HARDWARE',
    oneLiner: 'YOLO finds weeds, a FastAPI bridge tells an ESP32 pump when to spray.',
    role: 'Co-author: vision and ESP32 control',
    team: true,
    stack: ['YOLO', 'PyTorch', 'OpenCV', 'FastAPI', 'Flutter', 'ESP32', 'Python'],
    repoUrl: 'https://github.com/dhruvsharma06-web/smart_spray_ai',
    status: 'Hardware and software prototype',
    result: {
      headline: 'Vision to pump pipeline with three control modes and a firmware cutoff of 1500 ms per spray pulse.',
      qualification: 'Prototype tested on a hardware rig with live camera feeds. The tile on this site is a simulation; no hardware is connected.',
    },
    caseStudy: {
      problem:
        'Spraying a whole field with chemicals wastes product, raises costs and contaminates the surroundings. Spraying only where weeds are needs fast visual detection and an actuator that follows it reliably.',
      built:
        'A prototype that detects weeds and crops with YOLO, passes approved spray commands through an asynchronous FastAPI service, and drives a pump from ESP32 firmware using PWM.',
      myPart: [
        'The vision side: YOLO detection of weeds and crops.',
        'The ESP32 control side: firmware, PWM pump control and the serial command link.',
        'The AUTO, ASSISTED and MANUAL mode logic with the hardware safety timeout.',
      ],
      flow: [
        { label: 'Camera', detail: 'OpenCV captures frames of the crop row.' },
        { label: 'YOLO detector', detail: 'Classifies crop versus weed and returns bounding boxes with confidence scores.' },
        { label: 'Decision engine', detail: 'Applies the current mode. In ASSISTED mode it waits for the operator to approve a spray.' },
        { label: 'FastAPI bridge', detail: 'A queue and a dedicated serial worker send command packets with checksums to the ESP32.' },
        { label: 'ESP32 firmware', detail: 'Drives the pump with PWM and enforces a maximum spray pulse of 1500 ms.' },
      ],
      decisions: [
        {
          title: 'Three modes: AUTO, ASSISTED, MANUAL',
          problem:
            'A fully automatic sprayer in a real field could spray over water, animals or healthy crops after a false detection.',
          options: [
            { name: 'AUTO only', verdict: 'Fastest, but no human check on odd cases or unfamiliar weeds.' },
            { name: 'MANUAL only', verdict: 'Safe, but gives up the benefit of vision.' },
            { name: 'AUTO, ASSISTED and MANUAL with a handshake between them', verdict: 'Chosen. ASSISTED shows the detection boxes and waits for approval; MANUAL is a physical override.' },
          ],
          chosen: 'A state machine across the Flutter app, the FastAPI bridge and the ESP32 firmware.',
          tradeoff: 'ASSISTED mode is slower because the operator has to confirm each spray.',
        },
        {
          title: 'An asynchronous bridge between vision and the pump',
          problem: 'Writing to the serial port inside the detection loop blocks frame capture, which causes stutter and late shut-offs.',
          options: [
            { name: 'Serial writes from the inference thread', verdict: 'Tightly coupled: a blocked serial port stalls video capture.' },
            { name: 'MQTT broker over local Wi-Fi', verdict: 'Flexible, but adds Wi-Fi latency and a failure point in fields with no stable router.' },
            { name: 'Async FastAPI service with a serial worker', verdict: 'Chosen. A queue buffers requests while detection keeps running.' },
          ],
          chosen: 'FastAPI queues spray requests; a worker sends them to the ESP32 as packets with checksums.',
          tradeoff: 'Packets need checksum validation to survive noisy wiring.',
        },
        {
          title: 'A safety timeout inside the firmware',
          problem: 'If communication stalls while the pump is on, it could keep spraying.',
          options: [
            { name: 'Rely on the computer to send a stop', verdict: 'Fails exactly when the link fails.' },
            { name: 'Hardware timer on the ESP32', verdict: 'Chosen. The firmware closes the valve itself.' },
          ],
          chosen: 'An independent timer closes the valve after a fixed pulse of 1500 ms.',
          tradeoff: 'Longer sprays need repeated pulses.',
        },
      ],
      results: [
        'Detection to pump pipeline works on the prototype rig with live camera feeds.',
        'The operator can inspect detection boxes before any chemical is released in ASSISTED mode.',
        'Video inference kept running while pump commands were sent.',
      ],
      caveats: [
        'Hardware and software prototype, not a field-ready product.',
        'The repository is co-authored; vision and ESP32 control are my part.',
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
      'Built a MERN cybersecurity lab that starts and removes ephemeral Docker challenge containers on demand.',
      'Used dockerode to set CPU and RAM limits and a separate network for each student session.',
      'Added timers that remove abandoned containers, and a web terminal with flag submission tracking.',
    ],
    title: 'CyberLabX',
    label: 'SECURITY + CONTAINERS',
    oneLiner: 'Each student gets a throwaway Docker lab on its own network, with CPU and RAM limits.',
    role: 'Lead author',
    team: false,
    stack: ['Node.js', 'Express', 'dockerode', 'React', 'MongoDB', 'Docker'],
    repoUrl: 'https://github.com/deveshshuklaaa/CyberLabX',
    status: 'Academic project, core container lifecycle verified locally',
    result: {
      headline: 'Each challenge session launches, isolates, limits and removes its own container.',
      qualification:
        'Built and verified on local multi-container lab exercises. Third-party integrations (OAuth credentials, Kali image, admin transactions) are unverified.',
    },
    caseStudy: {
      problem:
        'Hands-on security training needs a separate environment for each student, so exploits and scans cannot hurt the host server or other learners.',
      built:
        'A MERN-stack virtual cybersecurity lab. It uses dockerode to start, network-isolate and remove short-lived challenge containers on demand, with a web terminal and flag tracking.',
      myPart: [
        'Everything: lead author of the repository.',
        'The container lifecycle code on top of dockerode.',
        'Per-session networks, resource limits and the automatic cleanup.',
        'The React dashboard with the browser terminal.',
      ],
      flow: [
        { label: 'Student dashboard', detail: 'A React and Vite page lists labs and opens a browser terminal.' },
        { label: 'Express API', detail: 'Checks access, tracks completed challenges and manages session timeouts, with MongoDB and JWT.' },
        { label: 'dockerode', detail: 'Talks to the Docker daemon socket to create, start, inspect, stop and remove containers.' },
        { label: 'Isolated container', detail: 'Runs on its own bridge network with limits of 0.5 vCPU and 256 MB of memory.' },
        { label: 'Session sweeper', detail: 'A timer stops and removes containers and networks when a session expires or the student leaves.' },
      ],
      decisions: [
        {
          title: 'dockerode instead of shell commands',
          problem:
            'Running "docker run" through a child process risks command injection, is hard to monitor, and leaves orphan containers when a user closes the browser.',
          options: [
            { name: 'child_process.exec shell calls', verdict: 'Command injection risk, fragile output parsing, weak control over the container lifecycle.' },
            { name: 'Kubernetes', verdict: 'Too heavy for a small institutional lab.' },
            { name: 'dockerode over the Docker socket', verdict: 'Chosen. Typed API calls, event streams and resource quotas.' },
          ],
          chosen: 'Container specs (CPU, RAM, network) are set in code, and the backend subscribes to container health events.',
          tradeoff: 'The backend host needs access to the Docker socket, so it must stay away from frontend clients.',
        },
        {
          title: 'One isolated network per session, with automatic cleanup',
          problem:
            'On a shared Docker network, one student could scan or attack another student\'s container or probe the host.',
          options: [
            { name: 'Shared default bridge network', verdict: 'No isolation between students.' },
            { name: 'Isolated bridge network per session', verdict: 'Chosen. No access to the host loopback.' },
          ],
          chosen: 'A new network per active session, and timers that remove abandoned containers after inactivity.',
          tradeoff: 'Starting a lab takes a little longer (about 1.2 to 2 seconds) while the network is created.',
        },
      ],
      results: [
        'Containers start, run and are removed automatically for each challenge session.',
        'Students cannot reach each other\'s containers or the host network.',
      ],
      caveats: [
        'Academic project. The Docker and dockerode lifecycle was verified locally.',
        'OAuth credentials, the Kali image and admin transactions are unverified.',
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
      'Integrated Firebase, a Python forecast sidecar and the Flutter app; ran live tests on the real ESP32 unit.',
    ],
    title: 'PURA AIR',
    label: 'IOT + PREDICTIVE AIR QUALITY',
    oneLiner: 'A purifier that forecasts when air will cross a limit and starts the fan before it does.',
    role: 'Co-author: data contract, prediction service and integration',
    team: true,
    stack: ['Node.js', 'Python', 'Firebase', 'Flutter', 'ESP32'],
    repoUrl: 'https://github.com/deveshshuklaaa/pura-air-platform',
    status: 'v1.1-integrated: works end to end on the real unit, not a finished product',
    result: {
      headline: 'In SMART mode the fan followed the service\'s decision on the real unit, with 100% agreement over 20 minutes live.',
      qualification:
        'One unit (TEST-001), one 20-minute live run. The forecast exists only while the prediction service runs on a laptop.',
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
        'The service\'s forecast/fan decision switched the real fan in SMART mode, followed within about 5 s, with 100% agreement over 20 minutes live.',
        'No oscillation, stale data or write errors in a 50-minute shadow run and a 20-minute live run. An earlier fan-relay oscillation is fixed and covered by a regression test.',
        'The Indian AQI in the app matched the unit\'s screen (both showed 85).',
        'Test counts at v1.1-integrated: backend 168/168, sidecar 9/9, root app 88/88, new app 144/144.',
      ],
      caveats: [
        'Not a finished product. A patent application (India 202621141761) covers the target system; its text is private and is not described here.',
        'The prediction service runs on a laptop only. With it off there is no forecast, history or alerts.',
        'The model is unvalidated on the unit\'s PM sensor. On the 2 Dec data it was slightly worse than persistence (weak evidence).',
        'Known open issues: phone mode changes are not applied by the unit yet, and the app History tab fails.',
        'Team project: hardware and firmware are dev1\'s; the app UI and the forecast and cause models are Dhruv Sharma\'s.',
      ],
    },
  },
  {
    slug: 'reserve-juggler',
    number: '06',
    featured: false,
    year: '2026',
    resumeBullets: [
      'Built part of a 24-hour hackathon treasury engine that forecasts cash needs and sets a liquid reserve.',
      'Worked in a three-workstream team across FastAPI, PostgreSQL and a React dashboard.',
    ],
    title: 'Reserve Juggler',
    label: 'FINTECH + FORECASTING',
    oneLiner: 'Forecasts near-term cash needs and decides how much to keep liquid and how much to move to yield.',
    // TODO-CONFIRM: which workstream (A simulation + forecasting, B database + treasury/risk, C frontend + integration)
    role: 'Team member (team of 3)',
    team: true,
    stack: ['FastAPI', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    repoUrl: 'https://github.com/deveshshuklaaa/reserve-juggler',
    status: 'Hackathon prototype (HackForge 2026, 24 hours)',
    result: null,
    caseStudy: {
      problem:
        'Digital banks hold idle cash to avoid shortfalls, which loses yield. Putting too much into yield vaults risks overdraft penalties or emergency liquidation fees when transactions spike. The hackathon problem was "The Reserve Juggler: The Idle Cash Problem".',
      built:
        'An uncertainty-aware treasury decision engine. It processes a synthetic transaction stream, forecasts near-term cash drain, estimates forecast uncertainty, computes a recommended liquid reserve and decides whether to sweep cash to a yield vault, withdraw it, hold, or raise a liquidity warning.',
      // TODO-CONFIRM: replace with Devesh's own workstream once he confirms it.
      myPart: [
        'One of three developers on the 24-hour build, which was split into simulation and forecasting, database and treasury engine, and frontend workstreams.',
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
      'Led a team of 4 building a service-booking web app in Java, JSP, Servlets, JDBC and MySQL.',
      'Built login and session handling, dynamic JSP pages and MySQL CRUD; deployed on Apache Tomcat using MVC.',
    ],
    title: 'SkillConnect',
    label: 'FULL-STACK WEB',
    oneLiner: 'A service-booking web app with customer and worker accounts, built with Java, JSP and MySQL.',
    role: 'Team lead (team of 4)',
    team: true,
    stack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Apache Tomcat'],
    repoUrl: 'https://github.com/deveshshuklaaa/SkillConnect',
    status: 'Team project, delivered',
    result: null,
    caseStudy: {
      problem: 'People who need a service and workers who offer one need a simple place to register, log in and book each other.',
      built:
        'A full-stack service-booking web application with separate customer and worker registration, login and session management, dynamic JSP pages, and MySQL storage through JDBC. It is deployed on Apache Tomcat and follows the MVC pattern.',
      myPart: [
        'Led a team of 4, coordinating module development and integration.',
        'Took part in the full-stack work across JSP pages, servlets and the database.',
      ],
      flow: [
        { label: 'JSP pages', detail: 'Login, customer and worker registration, and profile pages.' },
        { label: 'Servlets', detail: 'Handle the requests, authentication and session management.' },
        { label: 'JDBC', detail: 'Reads and writes to MySQL for create, read, update and delete operations.' },
        { label: 'MySQL', detail: 'Stores the application data (schema in skillconnect.sql).' },
        { label: 'Apache Tomcat', detail: 'Hosts the application.' },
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
      results: ['A working service-booking application with authentication and sessions, delivered by a team of 4.'],
      caveats: ['Academic team project from 2025.'],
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
