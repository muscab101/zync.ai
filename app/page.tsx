import React from 'react'
import Navbar from './_components/Navbar'
import { ModeToggle } from '@/components/mode-toggle'
import Hero from './_components/Hero'
import HeroSection from './_components/HeroSection'
import { IntegrationSection } from '@/components/integration-section'
import { DeveloperExperience } from './_components/DeveloperExperience'
import { WebsitePreviewDesign } from "./_components/WebsitePreviewDesign";
import { WebFeaturesGrid } from "./_components/WebFeaturesGrid";
import { WebsiteControlSection } from "./_components/WebsiteControlSection";

import EmailSlider  from "./_components/EmailSlider";
import ReachHumans from './_components/ReachHumans'
import Footer from './_components/Footer'


const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <HeroSection/>
      <IntegrationSection />
      <DeveloperExperience />
      <WebsitePreviewDesign/>
      <WebFeaturesGrid/>
      <WebsiteControlSection/>
      <EmailSlider/>
      <ReachHumans />
      <Footer/>
    </div>
  )
}

export default page
