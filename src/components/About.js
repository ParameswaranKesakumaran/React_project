// src/components/About.js
import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-page">
      {/* SECTION 1 – Full-Width Hero Image + Text */}
      <section className="aboutsection">
        <div className="about-hero">
          <img src="/images/about1.jpeg" alt="About MOSAIC Ventures" />
          <div className="about-hero-text">
            <h1>Empowering Innovation. Connecting Opportunities.</h1>
            <p>MOSAIC Ventures supports founders, startups, and investors by creating powerful pathways for growth through collaboration, resources, and innovation.</p>
          </div>
        </div>
      </section>

      {/* SECTION 2 – Two Images + Center Text */}
      <section className="aboutsection2">
        <div className="about2-container">
          <img src="/images/about2.jpeg" className="about2-img left-img" alt="Mission visual" />
          <div className="about2-text">
            <h2>Our Mission</h2>
            <p>
              We are committed to fostering a thriving, future-focused ecosystem where innovators can confidently build, grow, and succeed. At MOSAIC Ventures, our mission goes beyond simple support—we actively empower entrepreneurs by connecting them with strategic partners, global mentors, and investment opportunities that accelerate their journey. Through our extensive international network, founders gain access to industry expertise, market insights, and collaborative pathways that strengthen their competitive edge. We work closely with startups to refine their vision, enhance their capabilities, and unlock new possibilities across diverse sectors. By bridging the gap between ideas and impactful execution, we ensure that innovators receive the right guidance, resources, and exposure at every stage of their growth. MOSAIC Ventures serves as a catalyst for transformation, helping ambitious entrepreneurs turn groundbreaking concepts into scalable, sustainable ventures that create long-lasting value in today’s evolving global landscape.
            </p>
          </div>
          <img src="/images/about3.jpeg" className="about2-img right-img" alt="Vision visual" />
        </div>
      </section>

      {/* SECTION 3 – Centered Text + Icons */}
      <section className="aboutsection3">
        <h2>What We Stand For !!!!</h2>
        <div className="about3-grid">
          <div className="about3-card">
            <h3>Innovation</h3>
            <p>We champion bold ideas that push industries forward.</p>
          </div>
          <div className="about3-card">
            <h3>Collaboration</h3>
            <p>We build networks that create lasting impact.</p>
          </div>
          <div className="about3-card">
            <h3>Growth</h3>
            <p>We open doors to funding, markets, and opportunity.</p>
          </div>
        </div>
      </section>

      {/* SECTION 4 – Two-Column Image + Text */}
      <section className="aboutsection4">
        <div className="about4-wrapper">
          <div className="about4-img-box">
            <img src="/images/about4.jpeg" alt="Partnering with visionaries" />
          </div>
          <div className="about4-text">
            <h2>Partnering With Visionaries</h2>
            <p>We support founders from early-stage concepts to global expansion. With industry expertise and strategic insights, MOSAIC Ventures empowers leaders to build meaningful, scalable companies.</p>
            <br />
            <a
              className="apply-btn-right"
              href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5 – Our Journey Timeline */}
      <section className="aboutsection5">
        <h2>🫆 Our Journey 🫆</h2>
        <div className="timeline">
          <div className="timeline-item fade-up">
            <div className="timeline-year">2018</div>
            <p>MOSAIC Ventures was formed with a mission to support early-stage founders.</p>
          </div>
          <div className="timeline-item fade-up">
            <div className="timeline-year">2020</div>
            <p>Expanded our global investor network and strategic partnerships.</p>
          </div>
          <div className="timeline-item fade-up">
            <div className="timeline-year">2022</div>
            <p>Launched accelerator programs and sector-specific venture support.</p>
          </div>
          <div className="timeline-item fade-up">
            <div className="timeline-year">2024</div>
            <p>Reached 1,000+ founders supported across multiple sectors.</p>
          </div>
        </div>
      </section>

      {/* SECTION 6 – Leadership Team */}
      <section className="aboutsection6">
        <h2>👈 Leadership Team 👉</h2>
        <div className="team-grid">
          <div className="team-card fade-up">
            <img src="/images/about5.jpeg" alt="Sarah Thompson" />
            <h3>Sarah Thompson</h3>
            <p>CEO & Venture Lead</p>
          </div>
          <div className="team-card fade-up">
            <img src="/images/about6.jpeg" alt="David Miller" />
            <h3>David Miller</h3>
            <p>Head of Global Partnerships</p>
          </div>
          <div className="team-card fade-up">
            <img src="/images/about7.jpeg" alt="Emily Carter" />
            <h3>Emily Carter</h3>
            <p>Innovation Strategist</p>
          </div>
        </div>
      </section>

      {/* SECTION 7 – Global Partners */}
      <section className="aboutsection7">
        <h2>😀Our Global Partners😀</h2>
        <div className="partners-slider">
          <div className="partners-track">
            {[
              'about10.jpeg',
              'about9.jpeg', 
              'about8.jpeg',
              'about11.jpeg',
              'about12.jpeg',
              'about13.jpeg'
            ].map((img, index) => (
              <img key={index} src={`/images/${img}`} alt={`Partner ${index + 1}`} />
            ))}
            {/* Duplicate for infinite loop */}
            {[
              'about10.jpeg',
              'about9.jpeg', 
              'about8.jpeg',
              'about11.jpeg',
              'about12.jpeg',
              'about13.jpeg'
            ].map((img, index) => (
              <img key={`dup-${index}`} src={`/images/${img}`} alt={`Partner ${index + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 – Mission & Vision Banner */}
      <section className="aboutsection8">
        <div className="mv-wrapper fade-up">
          <div className="mv-block">
            <h3>Our Mission</h3>
            <p>To accelerate the growth of innovators by providing capital, resources, and collaborative opportunity.</p>
          </div>
          <div className="mv-block">
            <h3>Our Vision</h3>
            <p>To be a global force in nurturing breakthrough ventures and shaping the future of industries.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;