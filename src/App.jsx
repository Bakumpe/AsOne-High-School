import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import AboutUs from './pages/about/AboutUs'
import Services from './pages/Services/Services'
import Testimonials from './pages/Testimonials/Testimonials'
import Contact from './pages/contact/Contact'
import Gallery from './pages/Gallery/Gallery'
import FAQs from './pages/FAQs/FAQs'

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/testimonials' element={<Testimonials/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/faqs' element={<FAQs/>}/>

        <Route path='*' element={<HomePage/>}/>

      </Routes>
    </>
  )
}

export default App
