import "./Team.css";
import Footer from "./Footer";

import { FaLinkedin, FaInstagram } from "react-icons/fa";

import aboutVideo from "../assets/videos/team2.mp4";
import aboutImg from "../assets/brands/dhl.png";

/* TEAM IMAGES */
import ceo from "../assets/team/ceo.jpg";
import cofounder from "../assets/team/cofounder.jpg";
import hr from "../assets/team/hr.jpg";
import dev from "../assets/team/dev.jpg";
import ai from "../assets/team/ai.jpg";

export default function Teams() {
  return (
    <>

      <div className="teams-page">

        {/* 🔥 HERO VIDEO */}
        <section className="about-video">
          <video autoPlay muted loop playsInline>
            <source src={aboutVideo} type="video/mp4" />
          </video>

          <div className="video-overlay">
            <h1>About MOHZ_TECH</h1>
          </div>
        </section>

        {/* 🔥 ABOUT TEXT + MEDIA */}
        <section className="about-content">

          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              MOHZ_TECH is a next-generation technology solutions provider focused
              on delivering innovative, scalable, and secure digital systems.
              From AI-powered solutions to enterprise-grade web platforms, we
              help businesses transform and grow in the digital era.
            </p>
          </div>

          <div className="about-media">
            <img src={aboutImg} alt="about" />
          </div>

        </section>

        {/* 🔥 TEAM SECTION */}
        <section className="team-section">

          <h2>Meet Our Team</h2>

          {/* ROW 1 (CEO + CO-FOUNDER) */}
          <div className="team-row two">
            <div className="team-card">
              <img src={ceo} alt="CEO" />
              <h3>Mohsin Sagheer</h3>
              <p>CEO & Founder</p>

              <div className="socials">
                <FaLinkedin />
                <FaInstagram />
              </div>
            </div>

            <div className="team-card">
              <img src={cofounder} alt="Co Founder" />
              <h3>Ali Khan</h3>
              <p>Co-Founder</p>

              <div className="socials">
                <FaLinkedin />
                <FaInstagram />
              </div>
            </div>
          </div>

          {/* ROW 2 (3 MEMBERS) */}
          <div className="team-row three">
            <div className="team-card">
              <img src={hr} alt="HR" />
              <h3>Ayesha Khan</h3>
              <p>HR Manager</p>

              <div className="socials">
                <FaLinkedin />
                <FaInstagram />
              </div>
            </div>

            <div className="team-card">
              <img src={dev} alt="Developer" />
              <h3>Usman Tariq</h3>
              <p>Full Stack Developer</p>

              <div className="socials">
                <FaLinkedin />
                <FaInstagram />
              </div>
            </div>

            <div className="team-card">
              <img src={ai} alt="AI Engineer" />
              <h3>Sara Ahmed</h3>
              <p>AI Engineer</p>

              <div className="socials">
                <FaLinkedin />
                <FaInstagram />
              </div>
            </div>
          </div>

        </section>

      </div>

    </>
  );
}