import React from 'react'
import Navbar from '../components/layoutUI/Navbar'
import Home from '../Pages/Home'
import About from '../Pages/About'
import SkillsSection from '../Pages/SkillsSection'
import Contact from '../Pages/Contact'
import Practicess from '../Pages/Practicess'
import Footer from '../Pages/Footer'
import Project from '../Pages/Project'

const Host = () => {
  return (
    <div>
      <Navbar/>
      <Home />
      <About/>
      <Project/>
      {/* <SkillsSection /> */}
      <Contact />
      <Footer />
    </div>
  )
}

export default Host
