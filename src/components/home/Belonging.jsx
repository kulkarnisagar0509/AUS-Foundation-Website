import Photo from '../ui/Photo.jsx'
import './belonging.css'

const MOMENTS = [
  {
    tone: 'blue',
    title: 'Feeling welcomed',
    text: 'Being greeted, expected, and included from the very first moment.',
  },
  {
    tone: 'teal',
    title: 'Taking part',
    text: 'Joining in the game, the lesson, or the outing alongside friends.',
  },
  {
    tone: 'green',
    title: 'Building confidence',
    text: 'Trying something new, being encouraged, and seeing what is possible.',
  },
  {
    tone: 'orange',
    title: 'Exploring what is next',
    text: 'Discovering interests and making choices about the future.',
  },
]

export default function Belonging() {
  return (
    <section className="section belonging" aria-labelledby="belonging-title">
      <div className="container">
        <div className="belonging__stage">
          <div className="belonging__photo" data-reveal-media data-parallax="6">
            <Photo
              name="belonging-play"
              sizes="(min-width: 1100px) 66vw, (min-width: 761px) 70vw, 94vw"
              alt="Children leap and play with a ball together in a misty, tree-lined park."
            />
          </div>

          <div className="belonging__panel" data-reveal>
            <h2 id="belonging-title" className="section-title">
              Belonging Can Change a Child&rsquo;s World.
            </h2>
            <div className="prose belonging__prose">
              <p className="lead">
                Inclusion means more than providing access. It means making sure children are welcomed, respected,
                heard, and given meaningful opportunities to participate.
              </p>
              <p>
                When communities remove barriers and recognize different abilities, children can build confidence,
                discover their interests, form friendships, and develop a stronger sense of belonging.
              </p>
              <p>
                At AUS Foundation, we believe progress begins with listening to children and families, understanding
                their needs, and working together to create more supportive environments.
              </p>
            </div>
          </div>
        </div>

        <ul role="list" className="belonging__moments" data-reveal-stagger>
          {MOMENTS.map(({ tone, title, text }) => (
            <li key={title} className={`moment moment--${tone}`}>
              <h3 className="moment__title">{title}</h3>
              <p className="moment__text">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
