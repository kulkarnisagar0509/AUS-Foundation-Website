import { Link } from 'react-router'

import LegalLayout from '../components/page/LegalLayout.jsx'
import usePage from '../lib/usePage.js'

// Describes how this website actually handles information. It must be kept in
// step with the site's behaviour (contact form, analytics, browser storage) and
// should be reviewed by a qualified advisor before launch.
const SECTIONS = [
  {
    id: 'about',
    heading: 'About this policy',
    body: (
      <>
        <p>
          This policy explains how AUS Foundation (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects
          information when you use this website. We handle personal information in accordance with applicable Canadian
          privacy laws.
        </p>
      </>
    ),
  },
  {
    id: 'information-you-give',
    heading: 'Information you give us',
    body: (
      <>
        <p>When you send a message through our contact form, we ask for:</p>
        <ul>
          <li>your name and email address;</li>
          <li>optionally, how you describe yourself (for example, a family member or a volunteer);</li>
          <li>your message.</li>
        </ul>
        <p>
          We use this information only to read and respond to your message. Please do not include sensitive personal or
          health information about yourself or a child in the form.
        </p>
      </>
    ),
  },
  {
    id: 'automatic',
    heading: 'Information collected automatically',
    body: (
      <>
        <p>
          Like most websites, our hosting provider may automatically record basic technical information, such as your IP
          address, browser type, and the pages you visit, to operate and secure the website.
        </p>
        <p>
          If we use website analytics, it is only with your permission. When enabled, a banner asks whether you agree
          to analytics cookies (Google Analytics). Analytics does not load unless you accept, and we do not use
          advertising cookies.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies and browser storage',
    body: (
      <>
        <p>This website does not set cookies of its own. It stores two small items in your browser:</p>
        <ul>
          <li>your analytics choice (accept or decline), so we do not ask again on every visit;</li>
          <li>
            a note that you have seen our donation message, so it is not shown again during the same browser session.
          </li>
        </ul>
        <p>You can clear these at any time through your browser settings.</p>
      </>
    ),
  },
  {
    id: 'use',
    heading: 'How we use information',
    body: (
      <>
        <p>We use information to:</p>
        <ul>
          <li>respond to your questions and requests;</li>
          <li>keep the website working and secure;</li>
          <li>understand how the website is used and improve it, if you have agreed to analytics.</li>
        </ul>
        <p>We do not sell or rent your personal information.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    heading: 'Sharing information',
    body: (
      <p>
        We share information only with service providers who help us run this website, such as our hosting, contact form,
        and (if you agree) analytics providers, and only as needed for them to provide that service. We may also disclose
        information where required by law.
      </p>
    ),
  },
  {
    id: 'retention',
    heading: 'Keeping and protecting information',
    body: (
      <p>
        We keep personal information only for as long as we need it for the purpose it was collected, and we take
        reasonable steps to protect it from loss, misuse, and unauthorized access.
      </p>
    ),
  },
  {
    id: 'choices',
    heading: 'Your choices',
    body: (
      <>
        <p>You can:</p>
        <ul>
          <li>ask to see the personal information we hold about you, or ask us to correct it;</li>
          <li>ask us to delete your information, where we are not required to keep it;</li>
          <li>change your analytics choice at any time using &ldquo;Cookie Settings&rdquo; in the footer, when shown.</li>
        </ul>
        <p>
          To make a request, please <Link to="/contact">contact us</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    heading: 'Children’s privacy',
    body: (
      <p>
        This website is intended for parents, caregivers, educators, supporters, and partners. We do not knowingly collect
        personal information from children through this website. If you believe a child has sent us personal information,
        please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top of this page shows when
        it was last changed.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact us',
    body: (
      <p>
        If you have questions about this policy or how we handle information, please{' '}
        <Link to="/contact">contact us</Link>.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  const scope = usePage('/privacy-policy')

  return (
    <div ref={scope}>
      <LegalLayout
        label="Privacy Policy"
        title="Privacy Policy"
        intro="How this website collects, uses, and protects information."
        updated="October 24, 2026"
        sections={SECTIONS}
      />
    </div>
  )
}
