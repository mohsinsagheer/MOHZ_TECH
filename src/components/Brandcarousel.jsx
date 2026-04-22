import "./Brandcarousel.css";

import google from "../assets/brands/google.png";
import microsoft from "../assets/brands/microsoft.png";
import aws from "../assets/brands/aws.png";
import apple from "../assets/brands/apple.png";
import netflix from "../assets/brands/netflix.png";
import spotify from "../assets/brands/spotify.png";
import adobe from "../assets/brands/adobe.png";
import ibm from "../assets/brands/ibm.png";

const brands = [
  google, microsoft, aws, apple,
  netflix, spotify, adobe, ibm
];

function BrandCarousel() {
  return (
    <section className="brand-section">

      {/* TOP DECORATION */}
      <div className="brand-deco">
        <span className="line"></span>
        <span className="stars">★ ★ ★ ★ ★</span>
        <span className="line"></span>
      </div>

      <h2 className="brand-title">
        Trusted by industry leaders
      </h2>

      <div className="brand-marquee">
        <div className="brand-track">

          {brands.map((logo, index) => (
            <div className="brand-card" key={index}>
              <img src={logo} alt="brand" />
            </div>
          ))}

          {brands.map((logo, index) => (
            <div className="brand-card" key={"dup-" + index}>
              <img src={logo} alt="brand" />
            </div>
          ))}

        </div>
      </div>

      {/* BOTTOM DECORATION */}
      <div className="brand-deco">
        <span className="line"></span>
        <span className="stars">★ ★ ★ ★ ★</span>
        <span className="line"></span>
      </div>
    </section>
  );
}

export default BrandCarousel;