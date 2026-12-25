import { Route, Routes } from 'react-router'

import SiteLayout from './components/layout/SiteLayout.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AccessibilityPage from './pages/AccessibilityPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import DonatePage from './pages/DonatePage.jsx'
import GetInvolvedPage from './pages/GetInvolvedPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ImpactPage from './pages/ImpactPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import ProgramsPage from './pages/ProgramsPage.jsx'
import TermsPage from './pages/TermsPage.jsx'

/** Route table shared by the browser router and the build-time prerenderer. */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="impact" element={<ImpactPage />} />
        <Route path="get-involved" element={<GetInvolvedPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="donate" element={<DonatePage />} />
        <Route path="privacy-policy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="accessibility" element={<AccessibilityPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
