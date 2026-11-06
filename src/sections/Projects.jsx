import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { projectPresentation } from '../data/presentation'

export default function Projects({
  filter,
  onFilterChange,
  onOpenArchitecture,
  onOpenSimulator
}) {
  const options = [
    { id: 'all', label: 'All Systems' },
    { id: 'cv-ml', label: 'Vision & Applied ML' },
    { id: 'fullstack', label: 'Distributed Backends & Sandboxes' }
  ]
    .map((item) => ({
      ...item,
      count: projects.filter((p) => item.id === 'all' || p.filterTag === item.id).length
    }))
    .filter((item) => item.count > 0)

  const visible = projects.filter((project) => filter === 'all' || project.filterTag === filter)

  return (
    <section className="projects-showcase-section" id="projects" aria-labelledby="work-title">
      <div className="section work-heading">
        <div className="shell section-inner">
          <div className="projects-header-row">
            <div>
              <p className="eyebrow">PORTFOLIO SERIES // 04 VERIFIED SYSTEMS</p>
              <h2 id="work-title" className="section-heading">Featured Engineering Projects</h2>
              <p className="section-description">
                Four production-grade architectures spanning distributed transactional backends, biomechanical temporal ML, edge hardware actuation, and container sandboxing.
              </p>
            </div>

            <div className="filters-strip" role="group" aria-label="Project category filters">
              {options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`filter-button ${filter === option.id ? 'active' : ''}`}
                  aria-pressed={filter === option.id}
                  onClick={() => onFilterChange(option.id)}
                >
                  {option.label} &bull; {String(option.count).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">
            Showing {visible.length} engineering projects
          </p>
        </div>
      </div>

      <div className="case-studies-container">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            presentation={projectPresentation.find((p) => p.id === project.id)}
            hidden={!visible.includes(project)}
            onOpenArchitecture={onOpenArchitecture}
            onOpenSimulator={onOpenSimulator}
          />
        ))}
      </div>
    </section>
  )
}
