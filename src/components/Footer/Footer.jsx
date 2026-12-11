import React from "react";
import style from "./Footer.module.css"
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
  return (<section>
    <footer className={style.footer}>
   
      <div className={style.social}>
        <a href="https://www.linkedin.com/in/arfa-khan1" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <FaLinkedinIn />
        </a>
        <a href="https://github.com/Ak11-khan" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FaGithub />
        </a>
      </div>

      <ul className={style.list}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/projects">Projects</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <a href="/ArfaKhan_Software_Developer_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </li>
        {/* Testimonial hidden until I collect real reviews
        <li>
          <a href="#">Testimonial</a>
        </li> */}
      </ul>
      <p className={style.copyright}>
      Copyright © Arfa Khan | All Rights Reserved {new Date().getFullYear()} 
      </p>
  
    </footer>
    </section>
  )
};

   

export default Footer;
