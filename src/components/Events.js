// src/components/Events.js
import React, { useState } from 'react';

function Events() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    eventType: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Event proposal submitted:', formData);
    alert('Thank you for your event proposal! We will review it within 48 hours.');
    setFormData({
      name: '',
      email: '',
      organization: '',
      eventType: '',
      message: ''
    });
  };

  const upcomingEvents = [
    {
      title: "HERA Accelerator Demo Day 2024",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      categories: ["Demo Day", "Sri Lanka"],
      location: "Colombo, Sri Lanka & Online",
      time: "9:00 AM - 6:00 PM IST",
      description: "Witness pitches from our latest cohort of women founders. Connect with investors and discover groundbreaking startups from South Asia.",
      features: ["Investor Networking", "Startup Pitches", "Partner Exhibits"],
      featured: true
    },
    {
      title: "Toronto Startup Connect Night",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      categories: ["Networking", "Canada"],
      location: "Toronto, Canada",
      time: "6:00 PM - 9:00 PM EST",
      description: "An evening of networking with Toronto's vibrant startup ecosystem. Connect with founders, investors, and tech professionals.",
      features: ["Networking Sessions", "Lightning Talks", "Cocktail Reception"]
    },
    {
      title: "Africa Tech Pitch Fest 2024",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      categories: ["Pitch Competition", "Nigeria"],
      location: "Lagos & Virtual",
      time: "10:00 AM - 4:00 PM WAT",
      description: "Showcasing the best of African tech innovation to global investors. Pitch competition with $100K in prize funding.",
      features: ["Prize Competition", "Global Investors", "Virtual Access"]
    }
  ];

  const categories = [
    { icon: "fas fa-microphone", title: "Pitch Events", description: "Showcase your startup to investors and gain valuable feedback.", stats: ["24 Events", "500+ Pitches"] },
    { icon: "fas fa-network-wired", title: "Networking", description: "Connect with founders, investors, and industry experts globally.", stats: ["42 Events", "3,000+ Connections"] },
    { icon: "fas fa-chalkboard-teacher", title: "Workshops", description: "Master skills from fundraising to growth with expert-led sessions.", stats: ["36 Events", "98% Satisfaction"] },
    { icon: "fas fa-handshake", title: "Matchmaking", description: "Find co-founders, team members, and strategic partners.", stats: ["18 Events", "150+ Matches"] },
    { icon: "fas fa-chart-line", title: "Investor Connect", description: "Direct access to angels, VCs, and funding opportunities.", stats: ["28 Events", "$50M+ Raised"] },
    { icon: "fas fa-globe-americas", title: "Global Summits", description: "Large-scale conferences bringing together ecosystems worldwide.", stats: ["12 Events", "5,000+ Attendees"] }
  ];

  const pastEvents = [
    { image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Lanka Ignite Summit 2023", location: "Colombo, Sri Lanka", stats: "500+ Attendees • 50 Startups" },
    { image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "HERA Cohort 3 Graduation", location: "Virtual Global Event", stats: "25 Founders • $2.5M Raised" },
    { image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Toronto Startup Summit 2022", location: "Toronto, Canada", stats: "800+ Attendees • 30 Speakers" },
    { image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Africa Innovation Expo 2023", location: "Lagos, Nigeria", stats: "300+ Startups • 100 Investors" }
  ];

  const testimonials = [
    { 
      name: "Aisha Khan", 
      role: "Founder, EduTech Solutions", 
      text: "I found my technical co-founder at the Matchmaking Summit! The structured format and personality matching were incredibly effective.", 
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
    },
    { 
      name: "David Chen", 
      role: "Angel Investor, NorthAm Ventures", 
      text: "The Investor Speed Dating event connected me with promising African startups faster than any other platform.", 
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
    },
    { 
      name: "Priya Sharma", 
      role: "CEO, HealthTech Innovations", 
      text: "The HERA Demo Day was transformative for our startup. We secured three investor meetings that changed our trajectory.", 
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
    }
  ];

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="events-container">
          <div className="events-hero-content">
            <span className="events-hero-badge">Global Network Events</span>
            <h1 className="events-hero-title">Connect, Learn & Grow Together</h1>
            <p className="events-hero-subtitle">
              Join our curated events for founders, investors, and innovators across North America, Asia, and Africa. Network, pitch, and accelerate your journey.
            </p>
            <div className="events-hero-btns">
              <a href="#upcoming-events" className="events-btn-primary">
                <span>View Upcoming Events</span>
                <i className="fas fa-calendar-alt"></i>
              </a>
              <a href="#featured" className="events-btn-secondary">
                <span>Explore Programs</span>
              </a>
            </div>
            <div className="events-hero-stats">
              <div className="events-stat">
                <h4>++</h4>
                <p>Events Hosted</p>
              </div>
              <div className="events-stat">
                <h4>++</h4>
                <p>Participants</p>
              </div>
              <div className="events-stat">
                <h4>++</h4>
                <p>Startups Funded</p>
              </div>
            </div>
          </div>
        </div>
        <div className="events-hero-scroll">
          <a href="#upcoming-events"><i className="fas fa-chevron-down"></i></a>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="upcoming-events" className="events-upcoming">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-subtitle">Mark Your Calendar</span>
            <h2 className="events-section-title">Upcoming Events</h2>
            <p className="events-section-description">
              Don't miss these opportunities to connect, learn, and grow with our global ecosystem.
            </p>
          </div>
          
          <div className="events-grid">
            {upcomingEvents.map((event, index) => (
              <div className={`events-card ${event.featured ? 'featured' : ''}`} key={index}>
                <div className="events-card-image">
                  <img src={event.image} alt={event.title} />
                </div>
                <div className="events-card-content">
                  <div className="events-card-category">
                    {event.categories.map((category, catIndex) => (
                      <span key={catIndex} className={`category-tag ${category.toLowerCase().replace(' ', '-')}`}>
                        {category}
                      </span>
                    ))}
                  </div>
                  <h3>{event.title}</h3>
                  <div className="events-card-meta">
                    <div className="meta-item">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>{event.location}</span>
                    </div>
                    <div className="meta-item">
                      <i className="fas fa-clock"></i>
                      <span>{event.time}</span>
                    </div>
                  </div>
                  <p>{event.description}</p>
                  <div className="events-card-features">
                    {event.features.map((feature, featureIndex) => (
                      <div className="feature" key={featureIndex}>
                        <i className={`fas fa-${featureIndex === 0 ? 'users' : featureIndex === 1 ? 'microphone' : 'handshake'}`}></i>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="events-categories">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-subtitle">Find Your Event</span>
            <h2 className="events-section-title">Event Categories</h2>
            <p className="events-section-description">
              Explore our diverse range of event types designed for every stage of your entrepreneurial journey.
            </p>
          </div>
          
          <div className="events-categories-grid">
            {categories.map((category, index) => (
              <div className="events-category-card" key={index}>
                <div className={`category-icon ${category.title.toLowerCase().replace(' ', '-')}`}>
                  <i className={category.icon}></i>
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <div className="category-stats">
                  <span>{category.stats[0]}</span>
                  <span>•</span>
                  <span>{category.stats[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Event: Co-Founder Matchmaking */}
      <section id="featured" className="events-featured events-matchmaking">
        <div className="events-container">
          <div className="events-featured-content">
            <div className="events-featured-image">
              <img src="https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Co-founder Matchmaking Summit" />
              <div className="events-featured-badge">
                <span>Most Popular Event</span>
              </div>
            </div>
            <div className="events-featured-text">
              <span className="events-featured-subtitle">Featured Program</span>
              <h2>Co-founder Matchmaking Summit</h2>
              <p className="events-featured-description">
                Are you a solo founder looking for a technical wizard, or a techie needing a business brain? Our structured matchmaking program connects compatible partners with proven results.
              </p>
              
              <div className="events-featured-stats">
                <div className="featured-stat">
                  <h4>85%</h4>
                  <p>Success Rate</p>
                </div>
                <div className="featured-stat">
                  <h4>200+</h4>
                  <p>Teams Formed</p>
                </div>
                <div className="featured-stat">
                  <h4>M+</h4>
                  <p>Funding Raised</p>
                </div>
              </div>
              
              <div className="events-featured-list">
                {[
                  "Structured Speed-Networking Sessions",
                  "Personality & Skillset Matching Algorithm",
                  "Expert-led Team Building Workshops",
                  "Post-event Mentorship & Support"
                ].map((item, index) => (
                  <div className="featured-list-item" key={index}>
                    <i className="fas fa-check-circle"></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="events-featured-cta">
                <div className="featured-cta-info">
                  <div className="cta-date">
                    <i className="fas fa-calendar"></i>
                    <span>Next Session: February 15, 2024</span>
                  </div>
                  <div className="cta-location">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>Toronto, Colombo & Virtual</span>
                  </div>
                </div>
                <a href="#" className="events-btn-primary">
                  <span>Apply for Matchmaking</span>
                  <i className="fas fa-user-plus"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event: Investor Speed Dating */}
      <section className="events-featured events-speeddating">
        <div className="events-container">
          <div className="events-featured-content reverse">
            <div className="events-featured-image">
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Investor Speed Dating" />
              <div className="events-featured-badge">
                <span>Exclusive Access</span>
              </div>
            </div>
            <div className="events-featured-text">
              <span className="events-featured-subtitle">Premium Event</span>
              <h2>Founder-Investor Speed Dating</h2>
              <p className="events-featured-description">
                Get direct access to pre-vetted angel investors and VCs in rapid-fire, one-on-one sessions. Perfect your pitch and make valuable connections in our exclusive high-energy environment.
              </p>
              
              <div className="events-featured-highlights">
                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-user-shield"></i>
                  </div>
                  <h4>Pre-vetted Participants</h4>
                  <p>All investors and founders are carefully screened for quality matches.</p>
                </div>
                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-stopwatch"></i>
                  </div>
                  <h4>Efficient Format</h4>
                  <p>Timed 15-minute sessions maximize connections in limited time.</p>
                </div>
              </div>
              
              <div className="events-featured-list">
                {[
                  "Pre-screened Investors & Startup Pipeline",
                  "Timed 1:1 Pitch Sessions with Feedback",
                  "Immediate Follow-up Coordination",
                  "Exclusive Investor Dinner (VIP)"
                ].map((item, index) => (
                  <div className="featured-list-item" key={index}>
                    <i className="fas fa-check-circle"></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="events-featured-cta">
                <div className="featured-cta-info">
                  <div className="cta-date">
                    <i className="fas fa-calendar"></i>
                    <span>Quarterly Events</span>
                  </div>
                  <div className="cta-requirements">
                    <i className="fas fa-clipboard-check"></i>
                    <span>Application & Screening Required</span>
                  </div>
                </div>
                <a href="#" className="events-btn-primary">
                  <span>Apply Now</span>
                  <i className="fas fa-rocket"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events Gallery */}
      <section className="events-past">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-subtitle">Our Legacy</span>
            <h2 className="events-section-title">Past Event Highlights</h2>
            <p className="events-section-description">
              A glimpse into our successful events that have fueled innovation and collaboration worldwide.
            </p>
          </div>
          
          <div className="events-gallery">
            {pastEvents.map((event, index) => (
              <div className="events-gallery-item" key={index}>
                <img src={event.image} alt={event.title} />
                <div className="events-gallery-overlay">
                  <h4>{event.title}</h4>
                  <p>{event.location}</p>
                  <span className="gallery-stats">{event.stats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="events-testimonials">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-subtitle">Success Stories</span>
            <h2 className="events-section-title">What Our Attendees Say</h2>
            <p className="events-section-description">
              Hear from founders and investors who have transformed their journeys through our events.
            </p>
          </div>
          
          <div className="events-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div className="events-testimonial-card" key={index}>
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <i 
                      key={i} 
                      className={`fas fa-star${i < Math.floor(testimonial.rating) ? '' : i < testimonial.rating ? '-half-alt' : ''}`}
                    ></i>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Host Your Event CTA */}
      <section className="events-host">
        <div className="events-container">
          <div className="events-host-content">
            <div className="events-host-text">
              <span className="host-badge">Partnership Opportunity</span>
              <h2>Host Your Event With Us</h2>
              <p>
                Leverage our global network and event expertise to host impactful startup events. We provide venue, marketing, and community access.
              </p>
              
              <div className="events-host-features">
                <div className="host-feature">
                  <i className="fas fa-globe"></i>
                  <div>
                    <h4>Global Reach</h4>
                    <p>Access our community across 3 continents</p>
                  </div>
                </div>
                <div className="host-feature">
                  <i className="fas fa-tools"></i>
                  <div>
                    <h4>Full Support</h4>
                    <p>End-to-end event planning and execution</p>
                  </div>
                </div>
                <div className="host-feature">
                  <i className="fas fa-chart-line"></i>
                  <div>
                    <h4>Proven Success</h4>
                    <p>150+ successful events hosted</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="events-host-form">
              <h3>Submit Event Proposal</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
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
                    placeholder="Organization" 
                    value={formData.organization}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <select 
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Event Type</option>
                    <option value="pitch">Pitch Event</option>
                    <option value="networking">Networking</option>
                    <option value="workshop">Workshop</option>
                    <option value="conference">Conference</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea 
                    name="message"
                    placeholder="Tell us about your event idea..." 
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="events-btn-primary">
                  <span>Submit Proposal</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
              <p className="form-note">We review proposals within 48 hours. All inquiries are confidential.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Events;