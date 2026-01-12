// src/components/Partners.js
import React, { useState } from 'react';

function Partners() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    interest: '',
    message: '',
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your partnership application! We will review it within 5 business days.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      organization: '',
      interest: '',
      message: '',
      agree: false
    });
  };

  const partnerLogos = [
    { name: "TechCorp Global", location: "Technology · San Francisco", year: "2019", img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "NorthAm Ventures", location: "Venture Capital · Toronto", year: "2020", img: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Innovate Finance", location: "Fintech · London", year: "2021", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Global Impact Fund", location: "Impact Investing · Singapore", year: "2018", img: "https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
  ];

  const academicPartners = [
    { name: "University of Colombo", location: "Higher Education · Sri Lanka", year: "2020", img: "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Lagos Innovation Hub", location: "Government Initiative · Nigeria", year: "2019", img: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "MIT Innovation Center", location: "Research · Boston", year: "2017", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Canadian Trade Commission", location: "Government · Ottawa", year: "2018", img: "https://images.unsplash.com/photo-1568607689150-17e625bb1df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
  ];

  return (
    <div className="partners-page">
      {/* Hero Section */}
      <section className="partners-hero" id="home">
        <div className="partners-container">
          <div className="partners-hero-content">
            <span className="partners-hero-badge">Global Ecosystem</span>
            <h1 className="partners-hero-title">Partner with Visionaries Building the Future</h1>
            <p className="partners-hero-subtitle">
              Join Mosaic Venture Network's exclusive global partnership program. Together we empower founders across North America, Asia, and Africa to scale beyond borders.
            </p>
            <div className="partners-hero-btns">
              <a href="#partner-form" className="partners-btn-primary">
                <span>Become a Partner</span>
                <i className="fas fa-arrow-right"></i>
              </a>
              <a href="#partners" className="partners-btn-secondary">
                <span>Explore Benefits</span>
              </a>
            </div>
          </div>
          <div className="partners-hero-stats">
            <div className="partners-stat-card">
              <div className="stat-icon">
                <i className="fas fa-globe-americas"></i>
              </div>
              <h4>++</h4>
              <p>Global Partners</p>
            </div>
            <div className="partners-stat-card">
              <div className="stat-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <h4>++</h4>
              <p>Startups Accelerated</p>
            </div>
            <div className="partners-stat-card">
              <div className="stat-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h4>++</h4>
              <p>Value Created</p>
            </div>
          </div>
        </div>
        <div className="partners-hero-scroll">
          <a href="#about"><i className="fas fa-chevron-down"></i></a>
        </div>
      </section>

      {/* Partnership Models Section */}
      <section className="partners-models" id="about">
        <div className="partners-container">
          <div className="partners-section-header">
            <span className="partners-section-subtitle">Strategic Collaboration</span>
            <h2 className="partners-section-title">Partnership Models</h2>
            <p className="partners-section-description">
              We offer tailored partnership opportunities designed to align with your organizational goals and maximize impact.
            </p>
          </div>
          
          <div className="partners-models-grid">
            <div className="partners-model-card">
              <div className="model-card-header">
                <div className="model-icon corporate">
                  <i className="fas fa-building"></i>
                </div>
                <h3>Corporate Partner</h3>
              </div>
              <div className="model-card-body">
                <p>For established companies seeking innovation pipelines and talent access.</p>
                <ul className="model-features">
                  <li><i className="fas fa-check-circle"></i> Access to startup deal flow</li>
                  <li><i className="fas fa-check-circle"></i> Co-branded events & workshops</li>
                  <li><i className="fas fa-check-circle"></i> Executive roundtables</li>
                  <li><i className="fas fa-check-circle"></i> Dedicated relationship manager</li>
                </ul>
              </div>
            </div>
            
            <div className="partners-model-card highlight">
              <div className="model-card-header">
                <div className="model-icon vc">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3>Venture Partner</h3>
              </div>
              <div className="model-card-body">
                <p>For VC firms and angel networks seeking co-investment opportunities.</p>
                <ul className="model-features">
                  <li><i className="fas fa-check-circle"></i> First look at investment opportunities</li>
                  <li><i className="fas fa-check-circle"></i> Due diligence support</li>
                  <li><i className="fas fa-check-circle"></i> Portfolio company mentorship</li>
                  <li><i className="fas fa-check-circle"></i> Access to proprietary market data</li>
                </ul>
              </div>
            </div>
            
            <div className="partners-model-card">
              <div className="model-card-header">
                <div className="model-icon academic">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3>Academic Partner</h3>
              </div>
              <div className="model-card-body">
                <p>For universities and research institutions fostering innovation ecosystems.</p>
                <ul className="model-features">
                  <li><i className="fas fa-check-circle"></i> Student talent pipeline</li>
                  <li><i className="fas fa-check-circle"></i> Joint research initiatives</li>
                  <li><i className="fas fa-check-circle"></i> Campus innovation programs</li>
                  <li><i className="fas fa-check-circle"></i> Faculty exchange opportunities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Showcase */}
      <section className="partners-showcase" id="partners">
        <div className="partners-container">
          <div className="partners-section-header">
            <span className="partners-section-subtitle">Trusted Network</span>
            <h2 className="partners-section-title">Our Global Partners</h2>
            <p className="partners-section-description">
              We collaborate with industry leaders, innovative corporations, and forward-thinking institutions worldwide.
            </p>
          </div>
          
          <div className="partners-category">
            <h3 className="partners-category-title">Corporate Partners</h3>
            <div className="partners-logo-grid">
              {partnerLogos.map((partner, index) => (
                <div className="partners-logo-item" key={index}>
                  <img src={partner.img} alt={partner.name} />
                  <div className="partners-logo-overlay">
                    <h4>{partner.name}</h4>
                    <p>{partner.location}</p>
                    <span className="partnership-year">Partner since {partner.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="partners-category">
            <h3 className="partners-category-title">Academic & Government Partners</h3>
            <div className="partners-logo-grid">
              {academicPartners.map((partner, index) => (
                <div className="partners-logo-item" key={index}>
                  <img src={partner.img} alt={partner.name} />
                  <div className="partners-logo-overlay">
                    <h4>{partner.name}</h4>
                    <p>{partner.location}</p>
                    <span className="partnership-year">Partner since {partner.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="partners-benefits">
        <div className="partners-container">
          <div className="partners-section-header">
            <span className="partners-section-subtitle">Exclusive Advantages</span>
            <h2 className="partners-section-title">Partnership Benefits</h2>
            <p className="partners-section-description">
              Our partners gain strategic advantages that drive growth, innovation, and market expansion.
            </p>
          </div>
          
          <div className="partners-benefits-grid">
            <div className="partners-benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-network-wired"></i>
              </div>
              <h3>Global Network Access</h3>
              <p>Connect with our curated network of 500+ founders, investors, and industry experts across three continents.</p>
              <ul className="benefit-features">
                <li>Quarterly investor introductions</li>
                <li>Cross-border mentorship programs</li>
                <li>Regional market intelligence</li>
              </ul>
            </div>
            
            <div className="partners-benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Talent Pipeline</h3>
              <p>Access top entrepreneurial talent from our HERA and Incubate Lanka programs before they hit the market.</p>
              <ul className="benefit-features">
                <li>Exclusive recruitment events</li>
                <li>Early-stage founder matching</li>
                <li>Technical talent sourcing</li>
              </ul>
            </div>
            
            <div className="partners-benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-bullhorn"></i>
              </div>
              <h3>Strategic Visibility</h3>
              <p>Amplify your brand as an innovation leader through our digital platforms and global events.</p>
              <ul className="benefit-features">
                <li>Featured content on our channels</li>
                <li>Speaking opportunities at events</li>
                <li>Co-branded research publications</li>
              </ul>
            </div>
            
            <div className="partners-benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-chart-pie"></i>
              </div>
              <h3>Market Intelligence</h3>
              <p>Receive exclusive insights on emerging markets, startup trends, and investment opportunities.</p>
              <ul className="benefit-features">
                <li>Quarterly market reports</li>
                <li>Startup landscape analysis</li>
                <li>Regulatory updates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="partners-success">
        <div className="partners-container">
          <div className="partners-section-header">
            <span className="partners-section-subtitle">Impact Stories</span>
            <h2 className="partners-section-title">Partnership Success Stories</h2>
            <p className="partners-section-description">
              See how our partners have achieved remarkable results through collaboration.
            </p>
          </div>
          
          <div className="partners-success-grid">
            <div className="success-story-card">
              <div className="story-header">
                <div className="story-logo">
                  <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="TechBridge Canada" />
                </div>
                <div className="story-meta">
                  <h3>TechBridge Canada</h3>
                  <span className="story-tag">Corporate Partner · 3 Years</span>
                </div>
              </div>
              <div className="story-body">
                <p>
                  "Our collaboration with Mosaic Ventures opened doors for 20+ Sri Lankan startups to enter the Toronto market. Through joint mentorship programs, we've facilitated $2.5M in follow-on funding."
                </p>
                <div className="story-stats">
                  <div className="story-stat">
                    <h4>20+</h4>
                    <p>Startups Launched</p>
                  </div>
                  <div className="story-stat">
                    <h4>$2.5M</h4>
                    <p>Funding Raised</p>
                  </div>
                </div>
              </div>
              <div className="story-footer">
                <div className="story-author">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Michael Chen" />
                  <div>
                    <h4>Michael Chen</h4>
                    <p>Director, TechBridge Canada</p>
                  </div>
                </div>
                <a href="#" className="story-link">Read Case Study <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            
            <div className="success-story-card">
              <div className="story-header">
                <div className="story-logo">
                  <img src="https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="University of Colombo" />
                </div>
                <div className="story-meta">
                  <h3>University of Colombo</h3>
                  <span className="story-tag">Academic Partner · 4 Years</span>
                </div>
              </div>
              <div className="story-body">
                <p>
                  "Through our partnership, we've launched the HERA program that has trained 150+ female entrepreneurs. 65% of participants have started their own ventures within 12 months of completion."
                </p>
                <div className="story-stats">
                  <div className="story-stat">
                    <h4>150+</h4>
                    <p>Entrepreneurs Trained</p>
                  </div>
                  <div className="story-stat">
                    <h4>65%</h4>
                    <p>Startup Success Rate</p>
                  </div>
                </div>
              </div>
              <div className="story-footer">
                <div className="story-author">
                  <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Dr. Anjali Perera" />
                  <div>
                    <h4>Dr. Anjali Perera</h4>
                    <p>Dean of Innovation, University of Colombo</p>
                  </div>
                </div>
                <a href="#" className="story-link">Read Case Study <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="partners-process">
        <div className="partners-container">
          <div className="partners-section-header">
            <span className="partners-section-subtitle">How It Works</span>
            <h2 className="partners-section-title">Partnership Journey</h2>
            <p className="partners-section-description">
              Our streamlined process ensures a seamless onboarding experience for new partners.
            </p>
          </div>
          
          <div className="partners-process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Initial Consultation</h3>
                <p>We begin with a discovery call to understand your goals and identify collaboration opportunities.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Partnership Design</h3>
                <p>Our team creates a customized partnership proposal outlining mutual benefits and commitments.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Agreement & Onboarding</h3>
                <p>We formalize the partnership with clear KPIs and introduce you to our network and resources.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Activation & Growth</h3>
                <p>Regular check-ins and performance reviews ensure the partnership delivers maximum value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="partners-testimonials">
        <div className="partners-container">
          <div className="testimonials-header">
            <h2>What Our Partners Say</h2>
            <p>Hear from leaders who have experienced the value of our partnership ecosystem.</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p className="testimonial-text">
                "Partnering with Mosaic Ventures was transformative for our accelerator. Their trauma-informed approach to entrepreneurship is unique and deeply impactful for founders from emerging markets."
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sarah Jenkins" />
                <div>
                  <h4>Sarah Jenkins</h4>
                  <p>Director, Global Innovation Hub</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p className="testimonial-text">
                "The cross-border connections we've made through Mosaic have been invaluable. We've sourced three investment opportunities in Sri Lanka that align perfectly with our fund's thesis."
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="David Rodriguez" />
                <div>
                  <h4>David Rodriguez</h4>
                  <p>Managing Partner, NorthAm Ventures</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
              <p className="testimonial-text">
                "Our university's partnership with Mosaic has revolutionized how we approach entrepreneurship education. The HERA program has become our most successful female founder initiative."
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Professor James Wilson" />
                <div>
                  <h4>Professor James Wilson</h4>
                  <p>Chair of Entrepreneurship, MIT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section className="partners-cta" id="partner-form">
        <div className="partners-container">
          <div className="cta-container">
            <div className="cta-content">
              <span className="cta-badge">Limited Slots Available</span>
              <h2>Ready to Join Our Global Network?</h2>
              <p>
                Apply to become a Mosaic Venture Network partner and unlock exclusive access to our ecosystem of innovators, investors, and market opportunities.
              </p>
              
              <div className="cta-features">
                <div className="cta-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Priority application review</span>
                </div>
                <div className="cta-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Personalized onboarding</span>
                </div>
                <div className="cta-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Dedicated partnership manager</span>
                </div>
              </div>
            </div>
            
            <div className="cta-form">
              <h3>Start Your Partnership Journey</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Full Name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="organization"
                    placeholder="Organization Name" 
                    value={formData.organization}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <select 
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Partnership Interest</option>
                    <option value="corporate">Corporate Partner</option>
                    <option value="vc">Venture Partner</option>
                    <option value="academic">Academic Partner</option>
                    <option value="government">Government Partner</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea 
                    name="message"
                    placeholder="Tell us about your partnership goals..." 
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      name="agree"
                      checked={formData.agree}
                      onChange={handleChange}
                      required 
                    />
                    <span>I agree to receive communications from Mosaic Venture Network</span>
                  </label>
                </div>
                <button type="submit" className="partners-btn-primary">
                  <span>Submit Application</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
              <p className="form-disclaimer">We review applications within 5 business days. All information is confidential.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Partners;