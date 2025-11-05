import { useState } from "react";
import "./AboutUs.scss";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="aboutus">
      <div className="imageContainer">
        <h1>About Us</h1>
      </div>

      <div className="intro">
        <div className="top">
          <div
            className={`left ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            <span>About Abu Estate</span>
          </div>
          <div
            className={`middle ${activeTab === "philosophy" ? "active" : ""}`}
            onClick={() => setActiveTab("philosophy")}
          >
            <span>Philosophy</span>
          </div>
          <div
            className={`right ${activeTab === "director" ? "active" : ""}`}
            onClick={() => setActiveTab("director")}
          >
            <span>Director</span>
          </div>
        </div>

        <div className="bottom">
          <div className="wrapper">
            {activeTab === "about" && (
              <div className="about fadeIn">
                <span>The Name of Trust, Legacy, and Excellence</span>
                <p>
                  The Abu Estate Group has started its journey with the aim of
                  creating spaces and redefining the experiences of living. In
                  the last two decades, we have constructed more than 50 lakh
                  square feet of residential and commercial spaces. Our
                  creations are the representation of our dedication, strong
                  passion, and commitment towards our customers. We have a
                  diversified presence in the real estate, infrastructure &
                  hospitality sector and our success lies in delivering the best
                  that meets global standards.
                  <br />
                  <br />
                  Since its inception, we have been engaged in building dream
                  homes by combining world-class infrastructure and modern
                  amenities. From ultra-premium to budget homes, we strive to
                  fulfill the dreams of our customers and make our brand stand
                  out in the real estate industry of India.
                </p>
              </div>
            )}

            {activeTab === "philosophy" && (
              <div className="philosophy fadeIn">
                <p>
                  Over the period of more than 30 years, Loharuka Group has
                  gained very high brand value due to a simple philosophy:
                  reliability and excellence of service coupled with the best
                  use of available resources.
                  <br />
                  <br />
                  <strong>Our Vision</strong>
                  <br />
                  We started the journey with an aim to make our brand known
                  globally. Our Commitment is to achieve excellence in real
                  estate development with the best use of available resources.
                  <br />
                  <br />
                  <strong>Our Mission</strong>
                  <br />
                  We aim to be a global standard real estate company providing
                  value-added, innovative and top-notch services, making all
                  stakeholders benefit in some way or other.
                </p>
              </div>
            )}

            {activeTab === "director" && (
              <div className="director fadeIn">
                <div className="image">
                  <img
                    src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80"
                    alt=""
                  />
                </div>
                <div className="detail">
                  <p>
                    Mr. Abu Talha is the chairperson of the Loharuka Group. His
                    leadership and visionary contribution make the brand globally
                    renowned. His innovative thinking, dedication, and extensive
                    experience accelerate the organization’s growth and inspire
                    excellence.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
