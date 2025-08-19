import React, { useRef } from 'react'
import "./Navbar.css"
import { Link } from 'react-scroll'
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'

function Navbar() {
  useGSAP(() => {
    let t1 = gsap.timeline()
    t1.from("nav h1", {
      y: -100,
      duration: 0.5,
      opacity: 0
    })
    t1.from(".desktopmenu li", {
      y: -100,
      duration: 0.5,
      opacity: 0,
      stagger: 0.1
    })
  })

  let menu = useRef();
  let mobile = useRef();
  
  const closeMobileMenu = () => {
    mobile.current.classList.remove("activemobile");
    menu.current.classList.remove("activeham");
  }

  const toggleMobileMenu = () => {
    mobile.current.classList.toggle("activemobile");
    menu.current.classList.toggle("activeham");
  }
  
  return (
    <nav>
      <h1>PORTFOLIO</h1>
      
      <ul className='desktopmenu'>
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={500}>
          <li>Home</li>
        </Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={500}>
          <li>About</li>
        </Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500}>
          <li>Projects</li>
        </Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}>
          <li>Contact</li>
        </Link>
      </ul>
      
      <div className="hamburger" ref={menu} onClick={toggleMobileMenu}>
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>
      
      <ul className='mobilemenu' ref={mobile}>
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={500} onClick={closeMobileMenu}>
          <li>Home</li>
        </Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={500} onClick={closeMobileMenu}>
          <li>About</li>
        </Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500} onClick={closeMobileMenu}>
          <li>Projects</li>
        </Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500} onClick={closeMobileMenu}>
          <li>Contact</li>
        </Link>
      </ul>
    </nav>
  )
}

export default Navbar
