import "./Hero.css";
import { FaSearch } from "react-icons/fa";
import videoFile from "../assets/hero1.mp4";
import { useEffect, useState } from "react";

function Hero() {

  const texts = [
    "Find Your Perfect Tech Partner",
    "Build Scalable Digital Solutions",
    "Empower Your Business with AI",
    "Transform Ideas into Reality",
    "Innovate. Optimize. Grow."
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const currentText = texts[textIndex];

    if (!isDeleting && displayText.length < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, 70);
    } 
    else if (!isDeleting && displayText.length === currentText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } 
    else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length - 1));
      }, 40);
    } 
    else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts]);

  return (
    <section className="hero">

      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoFile} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">

        {/* Animated Heading */}
        <h1>
          {displayText}
          <span className="cursor">|</span>
        </h1>

        <p>
          Whether scaling your business, adopting new technologies, or optimizing existing systems, the right tech partner helps you feel empowered, innovative, and future-ready.
        </p>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input placeholder="Search for a tech solution..." />
        </div>

        <div className="hero-buttons">
          <button className="btn primary">Find Your Solution</button>
          <button className="btn secondary">Featured Projects</button>
        </div>

      </div>
    </section>
  );
}

export default Hero;