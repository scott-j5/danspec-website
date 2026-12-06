import { principles, steps } from '../data'
import { ClipboardIcon, HelmetIcon, LeafIcon } from './Icons'
import { SectionKicker } from './Capabilities'

const icons = [HelmetIcon, ClipboardIcon, LeafIcon]

export function Method() {
  return (
    <section className="section section-muted" id="method">
      <div className="shell method-layout">
        <div className="method-sticky">
          <SectionKicker index="03" label="How we work" />
          <h2>
            A method you
            <br />
            can hold us to.
          </h2>
          <p className="section-copy">
            Your full service civil construction partner.
            Our team is fully equipped to deliver even the most challenging project scopes.
            Drawing on decades of experience, and utilising our extensive fleet of plant and equipment to deliver projects on time and on budget.
            <br/>With Danspec Civil, Quality & Reliability are built in from day one.
          </p>
        </div>
        <div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="principle-grid">
            {principles.map((item, index) => {
              const Icon = icons[index]
              return (
                <article key={item.title}>
                  <Icon />
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
