export const hemophysioExercises = [
  { id: 'ex-01', name: 'Assisted Elbow Flexion', focus: 'Primary Research Cohort Exercise', joints: 'Right / Left Elbow, Shoulder, Wrist', repetitionsAnalyzed: 195, primaryFeature: 'Elbow angle $\\theta_e$ & angular velocity $\\omega_e$' },
  { id: 'ex-02', name: 'Shoulder Abduction', focus: 'Upper Limb Range of Motion', joints: 'Glenohumeral joint, Scapula, Torso', repetitionsAnalyzed: 65, primaryFeature: 'Coronal plane arm elevation angle' },
  { id: 'ex-03', name: 'Knee Extension', focus: 'Lower Limb Quadriceps Rehabilitation', joints: 'Femur, Patella, Tibia', repetitionsAnalyzed: 80, primaryFeature: 'Sagittal knee angle & extension lock' },
  { id: 'ex-04', name: 'Ankle Dorsiflexion', focus: 'Joint Mobility & Gait Stabilization', joints: 'Talocrural joint, Tibia, Metatarsals', repetitionsAnalyzed: 70, primaryFeature: 'Ankle dorsiflexion deflection' },
  { id: 'ex-05', name: 'Bicep Curl', focus: 'Isolated Elbow Flexion Strength', joints: 'Biceps brachii, Forearm axis', repetitionsAnalyzed: 95, primaryFeature: 'Smooth velocity profile & peak flexion' },
  { id: 'ex-06', name: 'Shoulder Flexion', focus: 'Forward Upper Limb Elevation', joints: 'Anterior Deltoid, Humeral head', repetitionsAnalyzed: 60, primaryFeature: 'Sagittal elevation trajectory' },
  { id: 'ex-07', name: 'Hip Abduction', focus: 'Pelvic & Lateral Leg Stabilization', joints: 'Pelvic girdle, Greater trochanter', repetitionsAnalyzed: 50, primaryFeature: 'Lateral hip displacement angle' },
  { id: 'ex-08', name: 'Knee Flexion', focus: 'Hamstring & Knee Articulation', joints: 'Posterior Knee joint, Fibula', repetitionsAnalyzed: 75, primaryFeature: 'Heel-to-glute flexion angle' },
  { id: 'ex-09', name: 'Wrist Pronation / Supination', focus: 'Distal Forearm Articulation', joints: 'Radioulnar joints, Palm plane', repetitionsAnalyzed: 85, primaryFeature: 'Axial rotational velocity' },
  { id: 'ex-10', name: 'Seated Leg Lift', focus: 'Core & Hip Flexor Dynamics', joints: 'Lumbar spine, Hip, Knee', repetitionsAnalyzed: 55, primaryFeature: 'Thigh elevation angle from baseline' },
  { id: 'ex-11', name: 'Lateral Arm Raise', focus: 'Deltoid Kinematics & Symmetry', joints: 'Bilateral shoulders, Clavicle', repetitionsAnalyzed: 65, primaryFeature: 'Bilateral arm elevation delta' }
]

export const hemophysioFeatureCategories = [
  { name: 'Joint Angles (12)', description: 'Instantaneous 3D angles between adjacent limb vectors (elbow, shoulder, knee, ankle, hip, wrist).' },
  { name: 'Angular Velocities (8)', description: 'First temporal derivatives of joint angles $(d\\theta/dt)$ capturing speed and movement jerkiness.' },
  { name: 'Angular Accelerations (6)', description: 'Second temporal derivatives $(d^2\\theta/dt^2)$ identifying sudden tremors, hesitation, and fatigue.' },
  { name: 'Spatial Trajectories (4)', description: 'Displacement paths of key distal endpoints (wrist, ankle) relative to anatomical origin.' },
  { name: 'Compensatory Symmetry (4)', description: 'Trunk tilt, lateral shoulder drop, and pelvic skew measuring compensatory movement cheating.' }
]

export const stockbillProducts = [
  { id: 'sku-101', name: 'Aashirvaad Superior MP Atta 10kg', category: 'Grains & Staples', unitPrice: 420, stock: 45, gstRate: 0.05 },
  { id: 'sku-102', name: 'Fortune Sunlite Refined Oil 1L', category: 'Edible Oils', unitPrice: 135, stock: 120, gstRate: 0.05 },
  { id: 'sku-103', name: 'India Gate Basmati Rice Feast 5kg', category: 'Rice & Cereals', unitPrice: 580, stock: 60, gstRate: 0.05 },
  { id: 'sku-104', name: 'Tata Salt Vacuum Evaporated 1kg', category: 'Spices & Seasoning', unitPrice: 28, stock: 240, gstRate: 0.05 },
  { id: 'sku-105', name: 'Madhur Pure & Hygienic Sugar 5kg', category: 'Sweeteners', unitPrice: 245, stock: 80, gstRate: 0.05 },
  { id: 'sku-106', name: 'Dettol Original Liquid Handwash 750ml', category: 'Personal Care', unitPrice: 199, stock: 90, gstRate: 0.18 }
]

export const smartSpraySamples = [
  {
    id: 'frame-1',
    label: 'Crop Row Segment A (Weed Cluster)',
    imageDescription: 'Field row with young maize crops and invasive Amaranthus weed cluster.',
    detections: [
      { id: 'd-1', type: 'weed', label: 'Amaranthus retroflexus', confidence: 0.94, bbox: { x: 38, y: 45, w: 24, h: 28 }, targetX: 'Nozzle #2', needsSpray: true },
      { id: 'd-2', type: 'crop', label: 'Zea mays (Maize seedling)', confidence: 0.96, bbox: { x: 12, y: 30, w: 22, h: 42 }, targetX: 'Pass', needsSpray: false },
      { id: 'd-3', type: 'crop', label: 'Zea mays (Maize seedling)', confidence: 0.92, bbox: { x: 68, y: 25, w: 25, h: 46 }, targetX: 'Pass', needsSpray: false }
    ]
  },
  {
    id: 'frame-2',
    label: 'Crop Row Segment B (Isolated Weed)',
    imageDescription: 'Healthy soybean canopy with single Chenopodium album weed.',
    detections: [
      { id: 'd-4', type: 'crop', label: 'Glycine max (Soybean)', confidence: 0.95, bbox: { x: 18, y: 32, w: 32, h: 38 }, targetX: 'Pass', needsSpray: false },
      { id: 'd-5', type: 'weed', label: 'Chenopodium album', confidence: 0.89, bbox: { x: 55, y: 52, w: 20, h: 22 }, targetX: 'Nozzle #3', needsSpray: true },
      { id: 'd-6', type: 'crop', label: 'Glycine max (Soybean)', confidence: 0.93, bbox: { x: 74, y: 38, w: 22, h: 35 }, targetX: 'Pass', needsSpray: false }
    ]
  },
  {
    id: 'frame-3',
    label: 'Crop Row Segment C (Clean Canopy)',
    imageDescription: 'Dense crop row with zero weed infestation. Sprayer remains inactive.',
    detections: [
      { id: 'd-7', type: 'crop', label: 'Zea mays (Healthy)', confidence: 0.98, bbox: { x: 15, y: 22, w: 34, h: 58 }, targetX: 'Pass', needsSpray: false },
      { id: 'd-8', type: 'crop', label: 'Zea mays (Healthy)', confidence: 0.97, bbox: { x: 52, y: 20, w: 36, h: 60 }, targetX: 'Pass', needsSpray: false }
    ]
  }
]

export const cyberLabXCommands = [
  {
    cmd: 'help',
    desc: 'List available simulated commands',
    response: `CyberLabX Terminal v2.4 (Simulated Lab Session)
Available commands:
  help                   - Display this guide
  nmap -sV 10.0.4.15     - Perform service version scan on target container
  whoami                 - Print current user identity & privilege
  cat /etc/issue         - Inspect container distribution info
  ps aux                 - List running processes in container
  cat /flag.txt          - Inspect challenge flag in root directory
  docker-info            - Inspect container isolation parameters
  clear                  - Clear terminal output`
  },
  {
    cmd: 'nmap -sV 10.0.4.15',
    desc: 'Scan isolated target container services',
    response: `Starting Nmap 7.94 ( https://nmap.org ) at 2026-11-07 01:25 UTC
Nmap scan report for target.internal.lab (10.0.4.15)
Host is up (0.00042s latency).
Not shown: 997 closed tcp ports (reset)
PORT     STATE SERVICE VERSION
22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu 3ubuntu0.6 (Ubuntu Linux)
80/tcp   open  http    Apache httpd 2.4.52 ((Ubuntu))
3306/tcp open  mysql   MySQL 8.0.36-0ubuntu0.22.04.1
MAC Address: 02:42:0A:00:04:0F (Bridge isolate vlan42)
Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 1.48 seconds`
  },
  {
    cmd: 'whoami',
    desc: 'Check current terminal user',
    response: `student_lab_user (UID: 1001, GID: 1001, Groups: student,lab_sandbox)`
  },
  {
    cmd: 'cat /etc/issue',
    desc: 'Container release distribution',
    response: `CyberLabX Ephemeral Target OS (Ubuntu 22.04 LTS jammy) \\n \\l
[Sandboxed Container - Non-privileged namespace]`
  },
  {
    cmd: 'ps aux',
    desc: 'Container process hierarchy',
    response: `USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root           1  0.0  0.1   2892  1024 ?        Ss   01:20   0:00 /bin/init --sandbox
www-data      24  0.1  1.2  18400  4820 ?        S    01:20   0:00 apache2 -k start
mysql         52  0.4  4.8 420800 24100 ?        Sl   01:20   0:01 mysqld --user=mysql
student       98  0.0  0.2   4120  2100 pts/0    Ss   01:21   0:00 /bin/bash
student      142  0.0  0.1   6100  1200 pts/0    R+   01:25   0:00 ps aux`
  },
  {
    cmd: 'cat /flag.txt',
    desc: 'Inspect challenge flag',
    response: `FLAG{CYBERLABX_CONTAINER_ISOLATION_VERIFIED_7749}`
  },
  {
    cmd: 'docker-info',
    desc: 'Container quotas & network boundary',
    response: `--- CYBERLABX CONTAINER RUNTIME TELEMETRY ---
Driver: dockerode v4.0.2 / Native Docker Socket Engine
Container ID: clx-ephemeral-8f92b7c
Network Bridge: bridge-isolate-vlan42 (Egress to host loopback: DISABLED)
CPU Quota: 50,000 / 100,000 (0.5 vCPU clamp)
Memory Quota: 268,435,456 bytes (256 MB Hard Clamp)
Swap Limit: 0 MB
Security Options: no-new-privileges:true, seccomp=docker-default
Session TTL Remaining: 14m 32s (Sweeper garbage-collection active)`
  }
]

