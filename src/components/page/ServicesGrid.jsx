import { Brain, Bus, Salad, Shirt, Utensils } from 'lucide-react'

import './services-grid.css'

// Services the client has confirmed AUS Foundation provides. Shared by the
// homepage and the Programs page so both always list the same services.
const SERVICES = [
  {
    key: 'food',
    icon: Utensils,
    tone: 'orange',
    title: 'Free Food for People in Need',
    text: 'Free meals and food support for individuals and families who need it, so no one has to go hungry.',
  },
  {
    key: 'clothing',
    icon: Shirt,
    tone: 'blue',
    title: 'Clothes, Blankets and Socks',
    text: 'Warm clothing, blankets, and socks for people in need, helping them stay safe and comfortable through every season.',
  },
  {
    key: 'transport',
    icon: Bus,
    tone: 'teal',
    title: 'Transportation Services',
    text: 'Help getting to appointments, services, and community activities for people who would otherwise struggle to get there.',
  },
  {
    key: 'mental-health',
    icon: Brain,
    tone: 'navy',
    title: 'Psychotherapist for Mental Health',
    text: 'A psychotherapist is available to support people facing mental health challenges, in a safe and caring space.',
  },
  {
    key: 'dietary',
    icon: Salad,
    tone: 'green',
    title: 'Dietary Aide Available',
    text: 'A dietary aide is available to help with healthy meals, nutrition, and dietary needs.',
  },
]

export default function ServicesGrid() {
  return (
    <ul role="list" className="services-grid" data-reveal-stagger>
      {SERVICES.map(({ key, icon: Icon, tone, title, text }) => (
        <li key={key} className={`service-card service-card--${tone}`}>
          <span className="service-card__icon" aria-hidden="true">
            <Icon size={26} strokeWidth={1.9} />
          </span>
          <h3 className="service-card__title">{title}</h3>
          <p className="service-card__text">{text}</p>
        </li>
      ))}
    </ul>
  )
}
