import { NOT_FOUND_META } from '../data/site.js'
import usePageMeta from '../lib/usePageMeta.js'
import StatusPage from './StatusPage.jsx'

export default function NotFoundPage() {
  usePageMeta(NOT_FOUND_META)

  return (
    <StatusPage eyebrow="Page not found" title="Looks Like This Page Took a Different Path.">
      <p>
        The page you&rsquo;re looking for may have moved or may not exist. Return to the AUS Foundation homepage to
        continue exploring our mission.
      </p>
    </StatusPage>
  )
}
