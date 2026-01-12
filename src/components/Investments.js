// src/components/Investments.js
import React from 'react';
import { Link } from 'react-router-dom';

function Investments() {
  const thesisPoints = [
    { icon: "fas fa-users", title: "Founder-First", description: "We back visionary entrepreneurs with deep domain expertise and relentless execution capabilities." },
    { icon: "fas fa-globe", title: "Cross-Border Synergies", description: "Leveraging our global network to create value across North America, Asia, and African markets." },
    { icon: "fas fa-rocket", title: "Early-Stage Focus", description: "Investing at Pre-Seed to Series A stages where our hands-on support creates maximum impact." },
    { icon: "fas fa-handshake", title: "Long-Term Partnership", description: "Building enduring relationships that extend beyond capital to strategic guidance and network access." }
  ];

  const investmentVerticals = [
    { icon: "fas fa-mobile-alt", title: "Enterprise SaaS", description: "Cloud-based solutions transforming business operations and productivity.", stats: ["15 Investments", "M++ Deployed"] },
    { icon: "fas fa-heartbeat", title: "HealthTech", description: "Innovations improving healthcare accessibility, diagnostics, and patient outcomes.", stats: ["12 Investments", "M++ Deployed"] },
    { icon: "fas fa-graduation-cap", title: "EdTech", description: "Technology revolutionizing learning, upskilling, and educational accessibility.", stats: ["8 Investments", "M++ Deployed"] },
    { icon: "fas fa-leaf", title: "Climate Tech", description: "Sustainable solutions addressing environmental challenges and clean energy.", stats: ["10 Investments", "$20M+ Deployed"] },
    { icon: "fas fa-shopping-cart", title: "Commerce & FinTech", description: "Next-generation platforms for commerce, payments, and financial inclusion.", stats: ["18 Investments", "M++ Deployed"] },
    { icon: "fas fa-robot", title: "AI & Machine Learning", description: "Transformative applications of artificial intelligence across industries.", stats: ["14 Investments", "M++ Deployed"] }
  ];

  const portfolioStats = [
    { icon: "fas fa-building", number: "85", label: "Portfolio Companies" },
    { icon: "fas fa-globe-americas", number: "15", label: "Countries" },
    { icon: "fas fa-chart-line", number: "M+", label: "Capital Deployed" },
    { icon: "fas fa-trophy", number: "12", label: "Exits & Acquisitions" }
  ];

  const valueAdds = [
    { 
      icon: "fas fa-network-wired", 
      title: "Global Network Access", 
      description: "Connect with investors, partners, and talent across our international ecosystem.",
      features: ["Investor Introductions", "Strategic Partnerships", "Talent Acquisition"]
    },
    { 
      icon: "fas fa-user-tie", 
      title: "Operational Support", 
      description: "Hands-on assistance with scaling operations, finance, and go-to-market strategy.",
      features: ["Go-to-Market Strategy", "Financial Planning", "Operational Scaling"]
    },
    { 
      icon: "fas fa-chart-bar", 
      title: "Growth Acceleration", 
      description: "Data-driven insights and resources to optimize growth metrics and scale efficiently.",
      features: ["Growth Analytics", "Marketing Support", "Scale Optimization"]
    }
  ];

  const portfolioCompanies = [
    { icon: "fas fa-brain", name: "NeuroTech AI", sector: "HealthTech • Series A", description: "AI-powered neurological diagnostics platform improving early detection accuracy by 40%.", stats: [{ value: "8x", label: "Revenue Growth" }, { value: "M+", label: "Raised" }] },
    { icon: "fas fa-solar-panel", name: "SolarGrid AI", sector: "Climate Tech • Seed", description: "AI-optimized renewable energy management platform reducing costs by 30%.", stats: [{ value: "12x", label: "Customer Growth" }, { value: "M+", label: "Raised" }] },
    { icon: "fas fa-graduation-cap", name: "LearnSphere", sector: "EdTech • Series A", description: "Personalized learning platform serving 500K+ students across Africa.", stats: [{ value: "6x", label: "User Growth" }, { value: "M+", label: "Raised" }] }
  ];

  const ctaFeatures = [
    { icon: "fas fa-clock", title: "48-Hour Response", description: "Initial review within two business days" },
    { icon: "fas fa-comments", title: "Founder-Friendly Terms", description: "Transparent, founder-aligned investment structures" },
    { icon: "fas fa-handshake", title: "Strategic Partnership", description: "Beyond capital to comprehensive support" }
  ];

  return (
    <div className="investments-page">
      {/* Hero Section */}
      <section className="investments-hero">
        <div className="investments-container">
          <div className="investments-hero-content">
            <span className="investments-hero-badge">Strategic Capital</span>
            <h1 className="investments-hero-title">Invest in the Future of Innovation</h1>
            <p className="investments-hero-subtitle">
              We partner with visionary founders building transformative companies across North America, Asia, and Africa. Join us in shaping tomorrow's industry leaders.
            </p>
            <div className="investments-hero-btns">
              <a href="#thesis" className="investments-btn-primary">
                <span>Our Investment Thesis</span>
                <i className="fas fa-chart-line"></i>
              </a>
              <Link to="/contact" className="investments-btn-secondary">
                <span>Apply for Funding</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Thesis */}
      <section id="thesis" className="investments-thesis">
        <div className="investments-container">
          <div className="investments-section-header">
            <span className="investments-section-subtitle">Our Philosophy</span>
            <h2 className="investments-section-title">Investment Thesis</h2>
            <p className="investments-section-description">
              We invest in exceptional founders solving meaningful problems through technology and innovation.
            </p>
          </div>
          
          <div className="investments-grid">
            {thesisPoints.map((point, index) => (
              <div className="investments-card" key={index}>
                <div className="investments-card-icon">
                  <i className={point.icon}></i>
                </div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Focus */}
      <section className="investments-focus">
        <div className="investments-container">
          <div className="investments-section-header">
            <span className="investments-section-subtitle">Areas of Expertise</span>
            <h2 className="investments-section-title">Investment Verticals</h2>
            <p className="investments-section-description">
              We focus on sectors where technology drives meaningful disruption and creates substantial value.
            </p>
          </div>
          
          <div className="investments-focus-grid">
            {investmentVerticals.map((vertical, index) => (
              <div className="investments-vertical-card" key={index}>
                <div className="vertical-icon">
                  <i className={vertical.icon}></i>
                </div>
                <h3>{vertical.title}</h3>
                <p>{vertical.description}</p>
                <div className="vertical-stats">
                  <span>{vertical.stats[0]}</span>
                  <span className="vertical-divider">•</span>
                  <span>{vertical.stats[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Statistics */}
      <section className="investments-stats">
        <div className="investments-container">
          <div className="investments-section-header">
            <span className="investments-section-subtitle">Our Impact</span>
            <h2 className="investments-section-title">Portfolio Highlights</h2>
            <p className="investments-section-description">
              Track record of backing category-defining companies across three continents.
            </p>
          </div>
          
          <div className="stats-grid">
            {portfolioStats.map((stat, index) => (
              <div className="stat-card" key={index}>
                <div className="stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-content">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Add */}
      <section className="investments-value">
        <div className="investments-container">
          <div className="investments-section-header">
            <span className="investments-section-subtitle">Beyond Capital</span>
            <h2 className="investments-section-title">Strategic Value Add</h2>
            <p className="investments-section-description">
              We provide comprehensive support to help founders scale effectively.
            </p>
          </div>
          
          <div className="value-grid">
            {valueAdds.map((value, index) => (
              <div className="value-card" key={index}>
                <div className="value-icon">
                  <i className={value.icon}></i>
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
                <div className="value-features">
                  {value.features.map((feature, featureIndex) => (
                    <span key={featureIndex}>{feature}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="investments-portfolio">
        <div className="investments-container">
          <div className="investments-section-header">
            <span className="investments-section-subtitle">Success Stories</span>
            <h2 className="investments-section-title">Featured Investments</h2>
            <p className="investments-section-description">
              A selection of transformative companies in our portfolio.
            </p>
          </div>
          
          <div className="portfolio-grid">
            {portfolioCompanies.map((company, index) => (
              <div className="portfolio-card" key={index}>
                <div className="portfolio-logo">
                  <i className={company.icon}></i>
                </div>
                <h3>{company.name}</h3>
                <p className="portfolio-sector">{company.sector}</p>
                <p className="portfolio-desc">{company.description}</p>
                <div className="portfolio-stats">
                  {company.stats.map((stat, statIndex) => (
                    <div className="portfolio-stat" key={statIndex}>
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="apply" className="investments-cta">
        <div className="investments-container">
          <div className="cta-content">
            <span className="cta-badge">Ready to Scale?</span>
            <h2>Apply for Funding</h2>
            <p>
              If you're building something extraordinary, we'd love to hear from you. Submit your deck for review by our investment committee.
            </p>
            
            <div className="cta-features">
              {ctaFeatures.map((feature, index) => (
                <div className="cta-feature" key={index}>
                  <i className={feature.icon}></i>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cta-buttons">
              <Link to="/contact" className="investments-btn-primary">
                <span>Apply Now</span>
                <i className="fas fa-rocket"></i>
              </Link>
              <a 
                href="/downloads/investment-criteria.pdf" 
                className="investments-btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Download Investment Criteria</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Investments;