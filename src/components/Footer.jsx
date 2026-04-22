import "./Footer.css";
import videoFile from "../assets/footer1.mp4";

import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      {/* VIDEO BACKGROUND */}
      <video
        className="footer-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoFile} type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="footer-overlay"></div>

      {/* CONTENT */}
      <div className="footer-content">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <h2 className="footer-logo">MOHZ_TECH</h2>
          <p>F7 Market, ISB, PAK</p>
          <p>mohz_tech@businees.com</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="footer-right">

          {/* SOCIAL ICONS */}
          <div className="social-icons">
            <FaInstagram />
            <FaLinkedin />
            <FaTwitter />
          </div>

          {/* MAP */}
          <div className="map-container">
            <iframe
              src="https://maps.google.com/maps?q=F7%20Market%20Islamabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="location"
            ></iframe>
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © 2026 MOHZ_TECH. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;