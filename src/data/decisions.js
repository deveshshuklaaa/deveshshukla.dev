export const engineeringDecisions = [
  {
    id: 'hemophysio-temporal-lstm',
    projectId: 'haemophilia-exercise-analysis',
    projectTitle: 'HemoPhysio',
    title: 'Temporal Sequence Modelling (LSTM) vs Single-Frame Classification',
    category: 'Applied Machine Learning',
    context: 'Physical rehabilitation for haemophilia patients requires monitoring range of motion, repetition pacing, and tremor across dynamic exercises (e.g., assisted elbow flexion).',
    problem: 'Static 2D/3D single-frame pose estimation captures spatial joint positions at an instant, but fails to evaluate movement velocity, cadence, deceleration, or tremor over the repetition cycle.',
    alternatives: [
      {
        name: 'Static Frame Classifier (SVM / Dense MLP)',
        evaluation: 'High throughput, but completely blind to temporal cadence and velocity reversals; cannot identify incomplete repetitions.'
      },
      {
        name: '3D Spatio-Temporal Graph Convolutional Networks (ST-GCN)',
        evaluation: 'Rich topology, but significantly higher computational overhead and prone to overfitting on smaller clinical cohorts.'
      },
      {
        name: 'Sliding-Window Bidirectional LSTM on Kinematic Features',
        evaluation: 'Chosen: Balances temporal context tracking with lightweight inference suitable for real-time video feedback.'
      }
    ],
    chosenApproach: 'Feature-engineered 34 kinematic variables (joint angles, angular velocities, accelerations) fed into a multi-layer LSTM over sliding repetition windows.',
    tradeOffs: 'Requires rigorous frame-rate synchronization and temporal window calibration, but captures dynamic repetition phases with high fidelity.',
    validation: 'Achieved ~78.97% overall accuracy and 77.42% balanced accuracy across 195 verified repetitions under strict LOSO validation.'
  },
  {
    id: 'hemophysio-loso-validation',
    projectId: 'haemophilia-exercise-analysis',
    projectTitle: 'HemoPhysio',
    title: 'Strict Leave-One-Subject-Out (LOSO) Cross-Validation Protocol',
    category: 'Validation Methodology',
    context: 'Machine learning models trained on biomechanical movement data often suffer from dramatic performance degradation when deployed on new individuals.',
    problem: 'Standard random k-fold cross-validation randomly partitions video frames or repetitions. Because frames from the same subject share anatomical morphology and clothing, frames from subject A appear in both training and test sets, causing massive inter-subject data leakage and inflated benchmark scores.',
    alternatives: [
      {
        name: 'Random Frame-Level K-Fold',
        evaluation: 'Yields artificially high accuracy (>95%) due to direct frame correlation leakage, but fails completely on new patients.'
      },
      {
        name: 'Random Repetition-Level K-Fold',
        evaluation: 'Slightly better, but still leaks participant-specific limb proportions and baseline range-of-motion into training.'
      },
      {
        name: 'Leave-One-Subject-Out (LOSO)',
        evaluation: 'Chosen: Withholds an entire subject’s data during training and evaluates exclusively on unseen participants.'
      }
    ],
    chosenApproach: 'Evaluated the full 34-feature model by iteratively training on $N-1$ subjects and testing strictly on the held-out subject across all participants.',
    tradeOffs: 'Reported metrics are more conservative (~78.97% overall accuracy) than leaked benchmarks, but reflect honest generalization.',
    validation: 'Prevents biometric leakage; ensures predictions are driven by kinematic exercise form rather than individual anatomical memorization.'
  },
  {
    id: 'stockbill-acid-transactions',
    projectId: 'stockbill',
    projectTitle: 'StockBill',
    title: 'PostgreSQL Relational Schema with DB-Level ACID Transactions',
    category: 'Database & Systems Architecture',
    context: 'High-velocity FMCG distribution involves multi-line invoices, batch lot tracking, customer credit ledgers, and live warehouse inventory.',
    problem: 'Concurrent billing sessions can lead to race conditions (negative inventory, overselling) or ledger desynchronization if inventory deduction and invoice creation are not atomic.',
    alternatives: [
      {
        name: 'NoSQL Document Store (MongoDB)',
        evaluation: 'Flexible schema, but eventual consistency and complex distributed multi-collection transaction handling increase risks of ledger discrepancy.'
      },
      {
        name: 'Application-Level Locking (Redis locks)',
        evaluation: 'Adds external infrastructure complexity and is vulnerable to network partition timeouts.'
      },
      {
        name: 'PostgreSQL Relational Model with Explicit DB Transactions',
        evaluation: 'Chosen: Row-level locking (SELECT ... FOR UPDATE) inside atomic Django transaction blocks guarantees database-enforced integrity.'
      }
    ],
    chosenApproach: 'Enforced normalized 3NF schemas with foreign key constraints, combined with `@transaction.atomic` blocks and row-level locking during checkout.',
    tradeOffs: 'Requires careful transaction scoping to minimize lock contention during peak warehouse billing.',
    validation: 'Zero phantom inventory anomalies or ledger balance mismatches during concurrent multi-terminal stress tests.'
  },
  {
    id: 'smartspray-trimodal-safety',
    projectId: 'smart-spray',
    projectTitle: 'SmartSpray',
    title: 'Tri-Modal Operational Architecture (AUTO, ASSISTED, MANUAL)',
    category: 'Embedded Systems & Safety',
    context: 'Targeted agricultural spraying uses computer vision to detect weeds and actuate micro-pumps to spray chemical herbicide selectively.',
    problem: 'Fully autonomous actuation in unstructured field environments poses ecological and safety hazards if false positives trigger spraying over water sources, livestock, or healthy crops.',
    alternatives: [
      {
        name: 'Pure Autonomous Mode (AUTO only)',
        evaluation: 'High throughput, but zero human oversight for edge cases or unfamiliar weed morphology.'
      },
      {
        name: 'Manual Only',
        evaluation: 'Safe, but eliminates the efficiency and chemical reduction benefits of computer vision.'
      },
      {
        name: 'Tri-Modal State Machine with Dynamic Handshake',
        evaluation: 'Chosen: Enables AUTO for clear fields, ASSISTED (operator confirmation required before actuation), and MANUAL physical override.'
      }
    ],
    chosenApproach: 'Engineered a state machine across Flutter UI, FastAPI bridge, and ESP32 firmware with strict transition handshakes and hardware watchdog cutoffs.',
    tradeOffs: 'ASSISTED mode reduces spraying speed because of operator acknowledgement, but provides essential safety during prototype validation.',
    validation: 'Operators can audit detection bounding boxes before chemical release; firmware hardware timer auto-closes valves if pulse exceeds 1500ms.'
  },
  {
    id: 'smartspray-async-command-bridge',
    projectId: 'smart-spray',
    projectTitle: 'SmartSpray',
    title: 'Decoupled Asynchronous FastAPI Bridge & Hardware Safety Cutoffs',
    category: 'Distributed Systems & IoT',
    context: 'Vision inference on high-resolution camera frames must coordinate with serial actuator commands sent to the ESP32 microcontroller.',
    problem: 'Synchronous serial write calls in the computer vision loop block frame ingestion, causing video stutter, latency spikes, and delayed pump shut-off.',
    alternatives: [
      {
        name: 'Direct Serial Writes from Inference Thread',
        evaluation: 'Tightly coupled; any serial bus blocking halts OpenCV video capture and causes camera buffer overflow.'
      },
      {
        name: 'MQTT Broker on Local Wi-Fi',
        evaluation: 'Flexible, but introduces Wi-Fi latency and single point of failure in remote fields without stable local network routers.'
      },
      {
        name: 'Async FastAPI Service with Dedicated Serial Worker & Watchdog',
        evaluation: 'Chosen: Asynchronous queue buffers actuation requests, while ESP32 firmware maintains a local hardware safety timeout.'
      }
    ],
    chosenApproach: 'FastAPI receives inference triggers asynchronously and dispatches packetized serial payloads. ESP32 firmware executes PWM spray pulses with an independent hardware timer that forces valve closure after a fixed duration.',
    tradeOffs: 'Requires serial packet checksum validation to avoid corrupted commands over noisy agricultural wiring.',
    validation: 'Maintained smooth real-time video inference rates while eliminating runaway pump activation risks.'
  },
  {
    id: 'cyberlabx-dockerode-management',
    projectId: 'cyberlabx',
    projectTitle: 'CyberLabX',
    title: 'Programmatic Container Management via dockerode vs Shell Execution',
    category: 'Security & Cloud Infrastructure',
    context: 'Cybersecurity training platforms must spin up dynamic ephemeral target instances (e.g., vulnerable web apps, Nmap target services) per student session.',
    problem: 'Spawning child processes to invoke `docker run` or `docker-compose` via shell execution is vulnerable to command injection, hard to monitor asynchronously, and prone to zombie container leaks when users close their browsers.',
    alternatives: [
      {
        name: 'System Shell Calls (`child_process.exec`)',
        evaluation: 'Severe command injection risk, brittle stdout string parsing, and weak process lifecycle supervision.'
      },
      {
        name: 'Kubernetes Cluster (k8s)',
        evaluation: 'Overkill for a lightweight institutional sandbox; requires heavy infrastructure and high operational overhead.'
      },
      {
        name: 'Direct Docker Socket Management via `dockerode`',
        evaluation: 'Chosen: Programmatically controls the Docker daemon over local unix/named pipe socket with typed event streams and resource quotas.'
      }
    ],
    chosenApproach: 'Utilized `dockerode` to programmatically configure container specs (CPU quotas, RAM limits, isolated bridge networks) and subscribe to container health events.',
    tradeOffs: 'Requires local daemon socket access on the backend host; strictly sandboxed from frontend clients.',
    validation: 'Clean automated provisioning, deterministic startup times, and reliable container teardown upon session timeout.'
  },
  {
    id: 'cyberlabx-network-isolation',
    projectId: 'cyberlabx',
    projectTitle: 'CyberLabX',
    title: 'Per-Session Isolated Bridge Networks & Automated Garbage Collection',
    category: 'Security & Container Hardening',
    context: 'Students in a shared cybersecurity lab practice port scanning and exploit payloads simultaneously.',
    problem: 'If student containers share the default Docker bridge, one student can scan or compromise another student’s challenge container, or probe the internal host infrastructure.',
    alternatives: [
      {
        name: 'Shared Default Bridge Network',
        evaluation: 'Zero isolation; permits inter-container lateral traversal and ARP spoofing between students.'
      },
      {
        name: 'Per-Session Isolated Docker Networks with Non-Internal Routing',
        evaluation: 'Chosen: Creates an isolated Docker bridge network per active session with strict internal routing rules and no egress to host loopback.'
      }
    ],
    chosenApproach: 'Dynamic creation of ephemeral user-scoped networks with automated TTL garbage collectors that sweep and purge abandoned containers after inactivity.',
    tradeOffs: 'Slightly higher container startup delay (1.2–2s) to provision unique network bridges.',
    validation: 'Prevented cross-student lateral movement; guaranteed host network protection during Nmap scan experiments.'
  }
]

