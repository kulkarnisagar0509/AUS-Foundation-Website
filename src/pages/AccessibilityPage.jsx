import { Link } from 'react-router'

import LegalLayout from '../components/page/LegalLayout.jsx'
import usePage from '../lib/usePage.js'

// Every feature listed here is implemented and covered by the project's QA
// suite (scripts/qa.mjs). Keep this list in step with the site.
const SECTIONS = [
  {
    id: 'commitment',
    heading: 'Our commitment',
    body: (
      <p>
        Accessibility is central to AUS Foundation&rsquo;s mission. We want everyone, including people with disabilities,
        to be able to use this website, find information, and get in touch with us.
      </p>
    ),
  },
  {
    id: 'standard',
    heading: 'Our standard',
    body: (
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. These international guidelines
        explain how to make web content more accessible for people with a wide range of disabilities.
      </p>
    ),
  },
  {
    id: 'features',
    heading: 'Accessibility features',
    body: (
      <>
        <p>This website includes:</p>
        <ul>
          <li>full keyboard navigation, with a &ldquo;Skip to main content&rdquo; link and clearly visible focus indicators;</li>
          <li>text and background colours checked to meet WCAG contrast requirements;</li>
          <li>text alternatives (alt text) for meaningful images;</li>
          <li>a clear heading structure and labelled regions for screen-reader navigation;</li>
          <li>form fields with visible labels, and error messages that are announced to assistive technology;</li>
          <li>reduced animation when your device is set to reduce motion;</li>
          <li>layouts that adapt to phones, tablets, and zoomed text without horizontal scrolling;</li>
          <li>a mobile menu and dialogs that can be closed with the Escape key and keep keyboard focus in place.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'testing',
    heading: 'How we test',
    body: (
      <p>
        We test this website with automated accessibility checks (axe-core) against WCAG 2.2 AA, manual keyboard testing,
        and checks at phone, tablet, and desktop sizes.
      </p>
    ),
  },
  {
    id: 'limitations',
    heading: 'Known limitations',
    body: (
      <p>
        We are not aware of any accessibility barriers on this website at the moment. Automated tests cannot catch every
        issue, so if something does not work for you, please let us know.
      </p>
    ),
  },
  {
    id: 'feedback',
    heading: 'Feedback and alternative formats',
    body: (
      <>
        <p>
          If you have difficulty using any part of this website, or you would like information in a different format,
          please <Link to="/contact">contact us</Link>. Tell us the page, what you were trying to do, and the format or
          help you need. We will do our best to help.
        </p>
      </>
    ),
  },
]

export default function AccessibilityPage() {
  const scope = usePage('/accessibility')

  return (
    <div ref={scope}>
      <LegalLayout
        label="Accessibility Statement"
        title="Accessibility Statement"
        intro="Our commitment to a website that everyone can use."
        updated="October 24, 2026"
        sections={SECTIONS}
      />
    </div>
  )
}
