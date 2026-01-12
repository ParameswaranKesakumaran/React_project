// src/components/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
//import './Home.css'; // CSS file create செய்ய வேண்டும்

function Home() {
  return (
    <div className="home-page">
      {/* Announcement Bar */}
      <div className="announcement-bar text-center py-2">
        MEET CUSTOMERS AND MENTORS AT MOSAIC VENTURES 
      </div>

      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <div className="hero-slide" style={{ backgroundImage: "url('/images/1.jpeg')" }}>
              <div className="overlay"></div>
              <div className="hero-content">
                <h1 className="animate-title">MOSAIC VENTURES</h1>
                <p className="animate-text">
                  Your path to North American success.<br/>Global. Bold. Unstoppable.
                </p>
                <Link to="/about" className="btn-learn animate-btn">Learn More</Link>
              </div>
              <div className="hero-person animate-person">
                <img src="/images/sub1.jpeg" alt="Nora West" />
                <div className="person-info">
                  <h5>Nora West</h5>
                  <p>@Nora<br/>Mosaic 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <div className="hero-slide" style={{ backgroundImage: "url('/images/2.jpeg')" }}>
              <div className="overlay"></div>
              <div className="hero-content">
                <h1 className="animate-title">Empower Your Startup</h1>
                <p className="animate-text">Connect, Learn, and Grow with Global Mentors.</p>
                <Link to="/programs" className="btn-learn animate-btn">Explore</Link>
              </div>
              <div className="hero-person animate-person">
                <img src="/images/sub2.jpeg" alt="Adalee Ortega" />
                <div className="person-info">
                  <h5>Adalee Ortega</h5>
                  <p>@Adalee<br/>Mosaic 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <div className="hero-slide" style={{ backgroundImage: "url('/images/3.jpeg')" }}>
              <div className="overlay"></div>
              <div className="hero-content">
                <h1 className="animate-title">Building the Workforce of the Future</h1>
                <p className="animate-text">The trades are calling. Are you ready to answer?</p>
                <Link to="/programs" className="btn-learn animate-btn">Explore</Link>
              </div>
              <div className="hero-person animate-person">
                <img src="/images/sub3.jpeg" alt="Briella Alvarez" />
                <div className="person-info">
                  <h5>Briella Alvarez</h5>
                  <p>@Briella<br/>Mosaic 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button className="carousel-control custom-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="arrow-icon">‹</span>
        </button>
        <button className="carousel-control custom-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="arrow-icon">›</span>
        </button>
      </div>

      {/* Homekumaran Section */}
      <section className="homekumaran-section">
        <div className="hk-row top">
          <div className="hk-col-left">
            <div className="hk-img big-img">
              <img src="/images/homea.jpeg" alt="Experience" />
              <div className="hk-badge">Many<br/><span>Years of experience</span></div>
            </div>
          </div>
          <div className="hk-col-right">
            <h1>Your Path to North American Success</h1>
            <p>
              At Mosaic Ventures, we empower emerging founders to scale beyond borders. From market entry to investor readiness, we bring clarity, structure, and strategy to your expansion journey. Our mission is to help you launch, grow, and thrive in the dynamic North American ecosystem with confidence and momentum.
            </p>
            <p>
              Mosaic Ventures provides a refined pathway for businesses seeking world-class expansion. Through expert mentorship, strategic planning, and powerful industry connections, we help you navigate North America's competitive landscape. Your vision deserves a global stage—and we equip you with everything you need to succeed.
            </p>
          </div>
        </div>

        <div className="hk-row bottom">
          <div className="hk-left-text">
            <p>
              Mosaic Ventures supports ambitious founders ready to scale beyond borders. We simplify your North American journey with tailored strategies, industry insights, and hands-on guidance. Whether you're entering new markets, refining your business model, or preparing for investors, we equip you with the tools and confidence to grow globally and sustainably.
            </p>
            <p>
              Every successful journey starts with the right guidance. At Mosaic Ventures, we combine mentorship, strategy, and market intelligence to help you unlock your full potential in North America. Our programs are built to elevate leadership, strengthen execution, and create long-term, sustainable impact for founders aiming to grow beyond their home markets.
            </p>
          </div>
          <div className="hk-right-images">
            <div className="hk-img tower-img">
              <img src="/images/homeb.jpeg" alt="Sectors" />
              <div className="hk-badge">Many<br/><span>Sectors represented</span></div>
              <div className="hk-badge hk-badge-bottom">So Many<br/><span>Founders</span></div>
            </div>
            <div className="hk-img small-img">
              <img src="/images/homec.jpeg" alt="Founders" />
            </div>
          </div>
        </div>
      </section>

      {/* Homekumaran2 Section */}
      <section className="homekumaran2">
        <div className="hk2-grid">
          {/* Row 1 */}
          <div className="hk2-card">
            <div className="hk2-img">
              <img src="/images/homed.jpeg" alt="HERA Sri Lanka" />
            </div>
            <div className="hk2-text hk2-peach">
              <h2>HERA Sri Lanka Accelerator</h2>
              <p className="sub">International Program</p>
              <p>
                HERA SRI LANKA is more than an accelerator — it's a reclamation ritual. Designed for women and women-identifying founders in Sri Lanka, it creates a powerful space for healing, rebuilding, and rising into leadership. HERA nurtures entrepreneurial confidence, creative expression, and business clarity through a cycle-aware, trauma-informed approach that honors the lived experiences of Sri Lankan women.
              </p>
              <Link to="/programs/sri-lanka" className="hk2-btn">View Program</Link>
            </div>
          </div>

          {/* Row 2 */}
          <div className="hk2-card">
            <div className="hk2-text hk2-purple">
              <h2>HERA Nigeria Accelerator</h2>
              <p className="sub">International Program</p>
              <p>
                HERA Nigeria is a 3-week intensive, trauma-informed, cycle-aware accelerator designed specifically for Nigerian women and women-identifying founders aiming to scale their ventures to North America. This immersive experience blends emotional resilience, business strategy, and leadership development to support founders on both a personal and entrepreneurial level.
              </p>
              <Link to="/programs/nigeria" className="hk2-btn">View Program</Link>
            </div>
            <div className="hk2-img">
              <img src="/images/homee.jpeg" alt="HERA Nigeria" />
            </div>
          </div>

          {/* Row 3 */}
          <div className="hk2-card">
            <div className="hk2-img">
              <img src="/images/homef.jpeg" alt="Student Accelerator" />
            </div>
            <div className="hk2-text hk2-blue">
              <h2>Accelerator for Students</h2>
              <br/>
              <p>
                The Accelerator for Students provides early-stage founders with the guidance, resources, and real-world experience needed to turn ideas into impactful ventures. Through expert mentorship, structured learning modules, and hands-on project development, students gain a deep understanding of how to validate concepts, build prototypes, and test solutions in real environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Homekumaran3 Section */}
      <section className="homekumaran3">
        <div className="photo-strip">
          <img src="/images/home1.jpg" className="tilt-left" alt="Team 1" />
          <img src="/images/home2.jpg" alt="Team 2" />
          <img src="/images/home5.jpg" alt="Team 3" />
          <img src="/images/home4.jpg" alt="Team 4" />
          <img src="/images/home3.jpg" className="tilt-right" alt="Team 5" />
        </div>

        <div className="sectors-top">
          <div>
            <h3>Meet the <br/>Mosaic Ventures Team</h3>
          </div>
          <p className="sector-desc">
            Meet the Mosaic Ventures team—strategic thinkers, global mentors, and industry experts committed to empowering founders.<br/>
            Together, we bring deep experience across innovation, leadership, and North American markets to guide your journey with clarity, confidence, and unwavering support.
          </p>
        </div>

        <div className="sector-slider">
          <div className="sector-grid">
            {['HERA Sri Lanka Accelerator', 'HERA Nigeria Accelerator', 'Accelerator for Students', 'Incubate Lanka', 'Scale beyond borders'].map((title, index) => (
              <div className="sector-card" key={index}>
                <img src={`/images/home${index + 6}.jpg`} alt={title} />
                <span>{title}</span>
              </div>
            ))}
            {/* Duplicate for infinite scroll effect */}
            {['HERA Sri Lanka Accelerator', 'HERA Nigeria Accelerator', 'Accelerator for Students', 'Incubate Lanka', 'Scale beyond borders'].map((title, index) => (
              <div className="sector-card" key={index + 5}>
                <img src={`/images/home${index + 6}.jpg`} alt={title} />
                <span>{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Homekumaran4 Section */}
      <div className="homekumaran4">
        <div className="hk4-hero">
          <div className="hk4-left">
            <div className="hk4-eyebrow">Why Mosaic Ventures</div>
            <div className="hk4-sub">At the Heart of it All</div>
            <p className="hk4-paragraph">
              Mosaic Ventures is the bridge between global ambition and North American opportunity. We provide founders with clear strategy, expert mentorship, and market-ready tools that accelerate growth.
            </p>
            <p className="hk4-paragraph">
              Choosing Mosaic Ventures means choosing a partner invested in your long-term success.
            </p>
          </div>

          <div className="hk4-right">
            <div className="hk4-main-img">
              <img src="/images/home11.jpeg" alt="Tall building / hero image" />
            </div>
            <div className="hk4-overlay-icon">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="#2c6a60" strokeWidth="1.2" fill="transparent"></circle>
                <circle cx="12" cy="12" r="4" fill="#2c6a60"></circle>
              </svg>
            </div>
            <div className="hk4-tile">
              <img src="/images/home12.jpeg" alt="tile 1" />
            </div>
            <div className="hk4-small">
              <img src="/images/home14.jpeg" alt="portrait small" />
            </div>
            <div className="hk4-right-copy">
              <p>
                At Mosaic Ventures, we focus on real outcomes—market clarity, investor readiness, and business growth. Our structured programs give you step-by-step guidance, actionable insights, and access to North American experts who understand what it takes to succeed.
              </p>
            </div>
          </div>
        </div>

        <div className="hk4-bottom-title">
          Industry–Leading Partners
          <span className="hk4-bottom-sub">to Fuel Your Startup Growth</span>
        </div>
      </div>
    </div>
  );
}

export default Home;