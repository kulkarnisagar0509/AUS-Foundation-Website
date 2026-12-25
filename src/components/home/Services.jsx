import ServicesGrid from '../page/ServicesGrid.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">What we provide</p>
          <h2 id="services-title" className="section-title">
            Our Services.
          </h2>
          <p className="section-intro">
            Practical, everyday support for people in need, from a warm meal and warm clothes to a ride, a caring
            psychotherapist, and help with healthy eating.
          </p>
        </div>

        <ServicesGrid />

        <div className="focus__cta" data-reveal>
          <ButtonLink to="/contact">Ask About Our Services</ButtonLink>
        </div>
      </div>
    </section>
  )
}
