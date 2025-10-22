import React from 'react'
import IntroSection from '../componets/About/Intro'
import TopReasons from '../componets/About/TopReasons'
import Gallery from '../componets/Gallery'
import MissionVisionValues from '../componets/About/Vision'
import LeadershipPage from '../componets/About/LeadershipPage'
import Testimonials from '../componets/Testimonials'
import HistoryPage from '../componets/About/HistoryPage'

const About = () => {
  return (
    <div>
        <IntroSection/>
        <HistoryPage/>
        <TopReasons/>
        <MissionVisionValues />
        <LeadershipPage />
        <Gallery />
        <Testimonials />
    </div>
  )
}

export default About