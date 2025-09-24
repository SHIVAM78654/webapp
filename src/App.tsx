import React from 'react'
// import { CustomCursor } from './components/CustomCursor'
import { LeadPopup } from './components/LeadPopup'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { FundingSolutions } from './components/FundingSolutions'
import { FundingOpportunities } from './components/FundingOpportunities'
import { Partners } from './components/Partners'
import { SuccessStories } from './components/SuccessStories'
import { AboutUs } from './components/AboutUs'
import { Services } from './components/Services'
import { TrackRecord } from './components/TrackRecord'
import { ConsultationForm } from './components/ConsultationForm'
import { Footer } from './components/Footer'
import { WhatsAppBot } from './components/WhatsAppBot'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* <CustomCursor /> */}
      <LeadPopup />
      <Header />
      <div id="home">
        <Hero />
      </div>
      <FundingSolutions />
      <FundingOpportunities />
      <Partners />
      <SuccessStories />
      <AboutUs />
      <Services />
      <TrackRecord />
      <div id="contact">
        <ConsultationForm />
      </div>
      <Footer />
      <WhatsAppBot />
    </div>
  )
}

export default App