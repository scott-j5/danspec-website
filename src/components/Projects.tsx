import { projects } from '../data'
import { ArrowIcon } from './Icons'
import { SectionKicker } from './Capabilities'

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="shell">
        <div className="section-head">
          <SectionKicker index="02" label="Projects" />
          <h2>Work you can drive on.</h2>
          <p className="section-copy">
            A sample of projects recently delivered across Northern Victoria & Southern NSW — Local council,
            Government and private sector works to keep our region running.
          </p>
        </div>

        <ProjectGrid items={projects.filter((project) => project.headline)} />

        <div className="tender-bar">
          <div>
            <h3>Want to see more?</h3>
            <p>
              View more projects, or reach out for our current capability statement
            </p>
          </div>
          <a className="btn btn-primary clip" href="/projects">
            View Projects <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

export function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <div className="project-grid">
      {items.map((project) => (
        <article key={project.title}>
          <div className="project-media">
            <img src={project.image} alt={project.alt} />
            <span>{project.tag}</span>
          </div>
          <p className="client">{project.client}</p>
          <h3>{project.title}</h3>
          <p>{project.body}</p>
          <dl>
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  )
}
