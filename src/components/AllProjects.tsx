import { projects } from '../data'
import { Footer } from './Footer'
import { Header } from './Header'
import { ProjectGrid } from './Projects'

export function AllProjects() {
  return (
    <>
      <Header />
      <main>
        <section className="section">
          <div className="shell">
            <p className="overline accent">Projects</p>
            <h1>Civil construction projects</h1>
            <p className="section-copy">
              Roads, drainage, subdivisions and utility infrastructure delivered for councils
              and developers across the Murray and central Victoria.
            </p>
            <ProjectGrid items={projects} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
