import React from 'react';
import cont from "../../assets/contact.png";
import "./Contact.css";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useGSAP(() => {
    gsap.from(".leftcontact img", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroller: "body",   // Correct key is 'scroller', not 'scroll'
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    });

    gsap.from("form", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 20%"
      }
    });
  });

  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={cont} alt="Contact" />
      </div>
      <div className="rightcontact">
        <form action="https://formspree.io/f/meozaagr" method='POST'>
          <input name="Username" type="text" placeholder='Enter name here' />
          <input name="Email" type='email' placeholder='Enter your Email' />
          <textarea name='message' id="textarea" placeholder='Write your message here'></textarea>
          <input type="submit" id="btn" value="Submit" />
        </form>
      </div>
    </div>
  );
}

export default Contact;
