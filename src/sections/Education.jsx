import { educationData, experienceData } from '../data/education'

export default function Education() {
  const education = educationData[0]

  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="shell section-inner">
        <div className="section-head-block">
          <p className="eyebrow">ACADEMIC &amp; INDUSTRIAL FOUNDATION // VERIFIED</p>
          <h2 id="education-title" className="section-heading">Education &amp; Experience</h2>
          <p className="section-description">
            Rigorous systems-level computer science foundations and production engineering contributions at K. J. Somaiya Institute of Technology.
          </p>
        </div>

        <div className="education-composition">
          {/* Degree Record */}
          <div className="foundation-card">
            <div className="card-top-meta">
              <span className="badge-tag">DEGREE CANDIDACY</span>
              <span className="time-tag">{education.period}</span>
            </div>
            <h3 className="institution-title">{education.institution}</h3>
            <p className="degree-title">{education.degree} &mdash; {education.fieldOfStudy}</p>
            <p className="location-meta">{education.location}</p>
            <div className="coursework-box">
              <span className="meta-label">CORE SYSTEMS COURSEWORK:</span>
              <p>Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), Operating Systems, Computer Networks, and System Architecture.</p>
            </div>
            <div className="status-footer">
              <span className="status-dot green" />
              <span>{education.status}</span>
            </div>
          </div>

          {/* Internship Record */}
          {experienceData.map((exp) => (
            <div key={exp.role} className="foundation-card">
              <div className="card-top-meta">
                <span className="badge-tag">VERIFIED WORK EXPERIENCE</span>
                <span className="time-tag">{exp.period}</span>
              </div>
              <h3 className="institution-title">{exp.role}</h3>
              <p className="degree-title">{exp.organization}</p>
              <p className="location-meta">{exp.location} &bull; {exp.type}</p>
              <ul className="highlights-list">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div className="status-footer">
                <span className="status-dot green" />
                <span>Production Application Contribution Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
