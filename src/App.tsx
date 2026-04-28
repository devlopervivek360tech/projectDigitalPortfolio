import { Navbar, BackToTop } from './components/Navigation'
import { Hero } from './sections/Hero'
import { 
  Introduction, 
  ProblemStatement, 
  Objectives, 
  Methodology, 
  ProjectPresentation, 
  Outcomes, 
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
          <title>Krushnakant Raut | Antenna Systems Portfolio</title>
          <meta name="description" content="Research on Smart Antenna Systems for Next-Gen Digital Business Infrastructure by Krushnakant Raut." />
          <meta property="og:title" content="Krushnakant Raut - Antenna Systems Research" />
          <meta property="og:description" content="Strategic innovation and technical design of advanced antenna arrays." />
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
