import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Header from './Header.jsx'
import Section1 from './Section1.jsx'
import TopCourses from './TopCourses.jsx'
import Alumni from './Alumni.jsx'
import Campus from './Campus.jsx'
import Testimonial from './Testimonial.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar />
    <Header />
    <Section1 />
    <TopCourses />
    <Alumni />
    <Campus />
    <Testimonial />
  </StrictMode>,
)
