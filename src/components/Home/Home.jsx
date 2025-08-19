import React from 'react'
import "./Home.css"
import man from "../../assets/Photo.jpg"
import { Typewriter } from 'react-simple-typewriter'
import {useGSAP } from "@gsap/react"
import gsap from 'gsap'

function Home() {
  useGSAP(()=>{
    let t1=gsap.timeline()
    t1.from(".line1",{
      y:80,
      duration:1,
      opacity:0


    })
    t1.from(".line2",{
      y:80,
      duration:1,
      opacity:0


    })
    t1.from(".line3",{
      y:80,
      duration:1,
      opacity:0


    })
    gsap.from(".righthome img",{
      x:200,
      duration:1,
      opacity:0
    })
    
  })
  return (
    <>
      <div id="home">
        <div className="lefthome">
          <div className="details">
            <div className="line1">Hey,I'M</div>
            <div className="line2">Shahbaj Ahmad</div>
            <div className="line3">
              <Typewriter
                words={['SOFTWARE ENGINER', 'WEB DEVELOPER']}
                loop={false}
                cursor
                cursorStyle='|'
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </div>
            <button>HIRE ME</button>
          </div>
        </div>
        <div className="righthome">
          <img src={man} alt="" />


        </div>
      </div>
    </>
  )
}

export default Home