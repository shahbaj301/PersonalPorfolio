import React from 'react'
import ProjectCard from '../ProjectCard/ProjectCard'
import "./Project.css"
import {useGSAP } from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger);

function Project() {
  useGSAP(()=>{
    gsap.from("#Va", {
      y:100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#Va",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    })
    gsap.from(".slider", {
      y:100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 20%"
      }
    })
  })

  return (
    <div id="projects">
      <h1 id="Va">Building AI-Powered Projects</h1>
      <div className="slider">
        <ProjectCard 
          title="AI-VIRTUAL ASSISTANT" 
          description="An intelligent virtual assistant powered by AI that can understand natural language, perform tasks, and provide helpful responses using machine learning algorithms."
          githubLink="https://github.com/shahbaj301/AI-virtualAssistant"
        />
        <ProjectCard 
          title="Blood Donation Website" 
          description="A comprehensive web platform connecting blood donors with recipients, featuring real-time inventory management, donor registration, and emergency blood request system."
          githubLink="https://github.com/yourusername/blood-donation-website"
        />
        <ProjectCard 
          title="WunderLust" 
          description="A travel planning and booking platform that helps users discover destinations, plan itineraries, and book accommodations with personalized recommendations."
          githubLink="https://github.com/yourusername/wonderlust"
        />
      </div>
    </div>
  )
}

export default Project
