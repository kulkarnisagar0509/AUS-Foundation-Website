import { Link } from 'react-router'

import LegalLayout from '../components/page/LegalLayout.jsx'
import usePage from '../lib/usePage.js'

// Standard website terms. They should be reviewed by a qualified advisor
// before launch, including the governing-law wording.
const SECTIONS = [
  {
    id: 'acceptance',
    heading: 'Using this website',
    body: (
      <p>
        These terms apply when you use the AUS Foundation website. By using the website, you agree to them. If you do not
        agree, please do not use the website.
      </p>
    ),
  },
  {
    id: 'information',
    heading: 'Information on this website',
    body: (
      <>
        <p>
          The content on this website is provided for general information about AUS Foundation and its work. It is not
          medical, legal, educational, or other professional advice. Please speak with a qualified professional about
          decisions that affect you or your child.
        </p>
        <p>
          We work to keep information accurate and up to date, but we cannot guarantee that everything on the website is
          complete or current at all times.
        </p>
      </>
    ),
  },
  {
    id: 'ownership',
    heading: 'Content and trademarks',
    body: (
      <>
        <p>
          The AUS Foundation name and logo belong to AUS Foundation. Please do not use them without our permission.
        </p>
        <p>
          Photographs on this website are licensed from Unsplash and Pexels under their respective licences and remain the
          work of their photographers. You may share links to our pages freely.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    body: (
      <>
        <p>When using this website, please do not:</p>
        <ul>
          <li>try to disrupt, damage, or gain unauthorized access to the website or its systems;</li>
          <li>send spam, harmful code, or misleading information through our forms;</li>
          <li>use the website in a way that breaks any law.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'donations',
    heading: 'Donations',
    body: (
      <p>
        Online donations are not currently processed on this website. When online giving becomes available, any terms
        that apply to donations will be shown clearly at the time you give.
      </p>
    ),
  },
  {
    id: 'links',
    heading: 'Links to other websites',
    body: (
      <p>
        This website may link to websites run by others. We are not responsible for their content or their privacy
        practices, and a link does not mean we endorse them.
      </p>
    ),
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    body: (
      <p>
        To the extent permitted by law, AUS Foundation is not liable for any loss or damage arising from your use of this
        website or from relying on its content.
      </p>
    ),
  },
  {
    id: 'privacy',
    heading: 'Privacy',
    body: (
      <p>
        Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle information collected through this
        website.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to these terms',
    body: (
      <p>
        We may update these terms from time to time. The &ldquo;last updated&rdquo; date at the top of this page shows when
        they were last changed.
      </p>
    ),
  },
  {
    id: 'law',
    heading: 'Governing law',
    body: <p>These terms are governed by the laws applicable in Canada.</p>,
  },
  {
    id: 'contact',
    heading: 'Contact us',
    body: (
      <p>
        Questions about these terms? Please <Link to="/contact">contact us</Link>.
      </p>
    ),
  },
]

export default function TermsPage() {
  const scope = usePage('/terms')

  return (
    <div ref={scope}>
      <LegalLayout
        label="Terms of Use"
        title="Terms of Use"
        intro="The terms that apply when you use the AUS Foundation website."
        updated="October 24, 2026"
        sections={SECTIONS}
      />
    </div>
  )
}
