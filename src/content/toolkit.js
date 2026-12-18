/**
 * Skill groups for the toolkit tile and the resume.
 * @type {{ group: string, items: string[] }[]}
 */
export const toolkit = [
  { group: 'Backend', items: ['Django REST', 'FastAPI', 'Node.js', 'Java Servlets & JSP'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'] },
  { group: 'ML & vision', items: ['PyTorch', 'MediaPipe', 'YOLO', 'OpenCV', 'scikit-learn'] },
  { group: 'Embedded', items: ['ESP32', 'C++', 'serial control', 'relay and MOSFET switching'] },
  { group: 'Infra', items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Git', 'Apache Tomcat'] },
]

/**
 * Extra export (not part of the toolkit shape): languages line for the resume.
 * From the current resume (C, C++, Java, Python, JavaScript) plus SQL from the old skills data.
 * @type {string[]}
 */
export const languages = ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL']
