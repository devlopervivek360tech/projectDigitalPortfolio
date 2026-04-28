import { Navbar, BackToTop } from './components/Navigation'
import { Hero } from './sections/Hero'
import { 
  Introduction, 
  ProblemStatement, 
  Objectives, 
  Methodology, 
  ProjectPresentation, 
  Outcomes, 
  Achievements,
  FutureScope, 
  Team, 
  SEOSuccess, 
  References, 
  Contact 
} from './sections/Sections'

import { Helmet, HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <div className="relative min-h-screen">
        <Helmet>
          <title>Krushnakant Raut | Rectenna for Energy Harvesting</title>
          <meta name="description" content="Research on Pentagonal Swastika-Shaped Dual-Band Antennas for RF Energy Harvesting by Krushnakant Raut." />
          <meta property="og:title" content="Krushnakant Raut - RF Energy Harvesting Research" />
          <meta property="og:description" content="Strategic innovation in self-powered IoT and Dual-Band Rectenna systems." />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
        
        <Navbar />
        
        <main>
        <Hero />
        <Introduction />
        <ProblemStatement />
        <Objectives />
        <Methodology />
        <ProjectPresentation />
        <Outcomes />
        <Achievements />
        <FutureScope />
        <Team />
        <SEOSuccess />
        <References />
        <Contact />
      </main>

      <BackToTop />
    </div>
    </HelmetProvider>
  )
}

export default App
