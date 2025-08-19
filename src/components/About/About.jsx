import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/Mern.jpg"
import C from "../../assets/C++.png"
import dsa from "../../assets/DSA.jpg"
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger);

function About() {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })
    gsap.from(".line", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroll: "body",
        scrub: 2,
        
        start: "top 60%",
        end: "top 30%"

      }
    })
    gsap.from(".aboutdetails h1", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scroll: "body",
        scrub: 2,
       
        start: "top 60%",
        end: "top 30%"

      }
    })
    gsap.from(".aboutdetails ul", {
      y:100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scroll: "body",
        scrub: 2,
      
        start: "top 60%",
        end: "top 20%"

      }
    })
    gsap.from(".rightabout", {
      x:100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroll: "body",
        scrub: 2,
       
        start: "top 60%",
        end: "top 30%"

      }
    })


  })

  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>

        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li><span>NAME</span>:SHAHBAJ AHAMD</li>
              <li><span>AGE</span>:21</li>
              <li><span>GENDER</span>:MALE</li>
              <li><span>LANGUAGE KNOWN</span>:HINDI,ENGLISH</li>
            </ul>

          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE</span>:B-TECH</li>
              <li><span>BRANCH</span>:COMPUTER SCIENCE ENGINEERING</li>
              <li><span>CGPA</span>:8.6</li>

            </ul>

          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>C++</li>
              <li>MERN STACK </li>
              <li>SQL/NoSQL</li>
              <li>DSA</li>

            </ul>

          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="MERN STACK" image={mern} />
        <Card title="C++" image={C} />
        <Card title="DSA" image={dsa} />

      </div>
    </div>
  )
}

export default About