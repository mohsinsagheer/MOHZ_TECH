import "./Services.css";
import { useRef, useState, useEffect } from "react";

import v1 from "../assets/videos/robots1.mp4";
import v2 from "../assets/videos/cyber1.mp4";
import v3 from "../assets/videos/database2.mp4";
import v4 from "../assets/videos/database1.mp4";
import v5 from "../assets/videos/data2.mp4";
import v6 from "../assets/videos/robot2.mp4";  
import v7 from "../assets/videos/coding2.mp4";
import v8 from "../assets/videos/data1.mp4";    
import v9 from "../assets/videos/ai1.mp4";
import v10 from "../assets/videos/typing1.mp4";
import v11 from "../assets/videos/coding1.mp4";

/* ICONS */
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaWordpress,
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiOpenai,
  SiTensorflow,
  SiGithub,
  SiDropbox,
} from "react-icons/si";

import Footer from "./Footer";

/* SCROLL */
function scroll(container, dir) {
  if (container.current) {
    container.current.scrollBy({
      left: dir === "left" ? -400 : 400,
      behavior: "smooth",
    });
  }
}

export default function Services() {
  const ref = useRef(null);
  const techGridRef = useRef(null);
  const [visibleTechItems, setVisibleTechItems] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
            setVisibleTechItems((prev) => {
              const newSet = new Set(prev);
              newSet.add(entry.target.dataset.index);
              return newSet;
            });
          }
        });
      },
      { threshold: 0.7 }
    );

    if (techGridRef.current) {
      const items = techGridRef.current.querySelectorAll(".tech-item");
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  const videos = [v1, v4, v2, v3, v5, v6, v7, v8, v9, v10, v11, v1, v4, v2, v3];

  const techStack = [
    { icon: <FaReact />, color: "#61DBFB", name: "React" },
    { icon: <FaNodeJs />, color: "#12920d", name: "Node.js" },
    { icon: <SiMysql />, color: "#00758F", name: "MySQL" },
    { icon: <FaPython />, color: "#e7d40d", name: "Python" },
    { icon: <FaDocker />, color: "#2496ED", name: "Docker" },
    { icon: <SiMongodb />, color: "#30ba1a", name: "MongoDB" },
    { icon: <FaWordpress />, color: "#21759B", name: "WordPress" },
    { icon: <SiOpenai />, color: "#ebf0f0", name: "AI" },
    { icon: <SiTensorflow />, color: "#FF6F00", name: "TensorFlow" },
    { icon: <SiGithub />, color: "#f4ecec", name: "GitHub" },
    { icon: <SiDropbox />, color: "#0061FF", name: "Dropbox" },
  ];

  return (
    <div className="services-page">

      {/* 🔥 SINGLE UNIFIED SECTION */}
      <section className="services-hero">

        <h1 className="services-title">Our Services</h1>

        <div className="service-block">
          <h2>Technology Solutions</h2>

          <div className="scroll-controls">
            <button onClick={() => scroll(ref, "left")}>◀</button>
            <button onClick={() => scroll(ref, "right")}>▶</button>
          </div>

          <div className="video-row" ref={ref}>
            {videos.map((vid, i) => (
              <video
                key={i}
                src={vid}
                autoPlay
                muted
                loop
                playsInline
                className="service-video"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

      </section>

      {/* TECH STACK (WHITE SECTION) */}
      <section className="tech-stack">

        <h2>Technologies We Use</h2>

        <div className="tech-grid" ref={techGridRef}>
          {techStack.map((t, i) => (
            <div
              key={i}
              className={`tech-item ${visibleTechItems.has(String(i)) ? "visible" : ""}`}
              data-index={i}
              style={{ "--tech-color": t.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="tech-icon">{t.icon}</div>
              <span>{t.name}</span>
            </div>
          ))}
        </div>

      </section>

      
    </div>
  );
}
