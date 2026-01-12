// src/components/ProgramSriLanka.js
import React from 'react';

function ProgramSriLanka() {
  const programPillars = [
    { 
      icon: "https://cdn-icons-png.flaticon.com/512/1687/1687742.png", 
      title: "Inner Power", 
      description: "Rebuild confidence, voice, and identity. Heal post-war, intergenerational, and cultural trauma." 
    },
    { 
      icon: "https://cdn-icons-png.flaticon.com/512/3135/3135706.png", 
      title: "Business Mastery", 
      description: "Learn startup fundamentals, revenue strategy, business modeling, and operational clarity." 
    },
    { 
      icon: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png", 
      title: "Strategic Scale", 
      description: "Plan for global growth, diaspora engagement, and sustainable expansion." 
    },
    { 
      icon: "https://cdn-icons-png.flaticon.com/512/1040/1040230.png", 
      title: "Investment Readiness", 
      description: "Build pitch decks, financial clarity, investor communication, and negotiation skills." 
    },
    { 
      icon: "https://cdn-icons-png.flaticon.com/512/942/942748.png", 
      title: "Cycle & Trauma Awareness", 
      description: "Work aligned with your energy cycles. Master self-regulation and emotional literacy." 
    }
  ];

  const whoIsThisFor = [
    "Women & women-identifying founders at any stage (idea → scaling)",
    "Inclusive of tech & non-tech ventures"
  ];

  const sectors = [
    "🌾 Agriculture", "💳 FinTech", "💊 HealthTech", "📚 EdTech", 
    "🤖 AI", "🧵 Textiles", "🪔 Handicrafts", "✈️ Tourism", 
    "💼 Services", "🌍 Social Impact", "🎨 Creative Industries"
  ];

  const timeline = [
    {
      week: "Week 1 – Identity & Foundations",
      meta: "(Menstrual → Follicular)",
      items: [
        "Founder Psychology & Trauma Awareness",
        "Cycle Intelligence & Self-Regulation",
        "Storytelling & Brand Identity",
        "Business Model & Customer Discovery"
      ],
      deliverables: "Identity Statement, Business Model Canvas, Customer Profile"
    },
    {
      week: "Week 2 – Go-To-Market & Global Expansion",
      meta: "(Follicular → Ovulation)",
      items: [
        "Brand Story & Leadership Positioning",
        "Local & Transnational GTM Strategy",
        "Sales & Partnership Workshops",
        "Conflict & Boundary Management"
      ],
      deliverables: "Brand Messaging Kit, 3-Month GTM Plan, Sales Pipeline"
    },
    {
      week: "Week 3 – Finance, Investment & Leadership",
      meta: "(Ovulation → Luteal)",
      items: [
        "Startup Finance & Funding Landscape",
        "Pitch Architecture & Investor Negotiation",
        "Media Presence & Public Leadership",
        "Demo Day Simulation & Panel"
      ],
      deliverables: "Investor-Ready Pitch Deck, Funding Plan, Demo Day Presentation"
    }
  ];

  const testimonials = [
    { 
      image: "/images/review1.jpg", 
      quote: "HERA gave me the courage to pitch my idea globally — today my startup is in two countries!", 
      name: "Tharushi, Founder of EcoBloom" 
    },
    { 
      image: "/images/review2.jpg", 
      quote: "It wasn't just about business. It was healing, leadership, and transformation.", 
      name: "Nivethika, Wellness Coach" 
    },
    { 
      image: "/images/review3.jpg", 
      quote: "From self-doubt to confidence — I finally learned how to tell my story with power.", 
      name: "Ayesha, Founder of BloomTech" 
    }
  ];

  return (
    <div className="program-sri-lanka">
      {/* Hero Section */}
      <section className="kumaran">
        <div className="kumaran-overlay"></div>
        <div className="kumaran-gradient"></div>
        <div className="kumaran-content">
          <div className="kumaran-left">
            <h1 className="kumaran-title">
              HERA SRI LANKA <br />
              From Survival to Global Leadership
            </h1>
            <p className="kumaran-sub">
              Bold, unapologetic, and designed for women & women-identifying founders 
              to reclaim their power, scale their startups, and compete globally.
            </p>
            <div className="kumaran-btn-group">
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="kumaran-btn"
              >
                Apply Now
              </a>
              <a href="#program-pillars" className="kumaran-btn-outline">Learn More</a>
            </div>
          </div>
          <div className="kumaran-right">
            <div className="floating-card">
              <img src="/images/head1.jpg" className="kumaran-logo" alt="HERA Sri Lanka" />
            </div>
          </div>
        </div>
      </section>

      {/* Why HERA Sri Lanka */}
      <section className="kumaran2-section1">
        <div className="kumaran2-container">
          <div className="kumaran2-content">
            <div className="kumaran2-textbox">
              <h2 className="kumaran2-title">Why HERA SRI LANKA?</h2>
              <h3 className="kumaran2-subtitle">We Did Not Survive to Stay Small</h3>
              <p className="kumaran2-text">
                HERA SRI LANKA is more than an accelerator — it's a reclamation ritual.
                Designed for women and women-identifying founders in Sri Lanka, the program equips you to
              </p>
              <ul className="kumaran2-list">
                <li>Reclaim your voice, confidence, and leadership</li>
                <li>Build globally competitive startups</li>
                <li>Leverage your natural cycles and energy for sustainable productivity</li>
                <li>Collaborate across Tamil, Sinhalese & diverse communities</li>
                <li>Access mentors, global partners, and investment opportunities</li>
              </ul>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="kumaran2-btn"
              >
                Apply Now →
              </a>
            </div>
            <div className="kumaran2-image">
              <div className="kumaran2-image-wrapper">
                <img src="/images/whyher.jpeg" alt="HERA Sri Lanka Image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="kumaran4-section4">
        <div className="kumaran4-container">
          <h2 className="kumaran4-title">Who Is This For?</h2>
          <h3 className="kumaran4-subtitle">Inclusive, Empowered, Ambitious</h3>
          <ul className="kumaran2-list">
            {whoIsThisFor.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <div className="kumaran4-icons">
            {sectors.map((sector, index) => (
              <div className="kumaran4-icon-card" key={index}>{sector}</div>
            ))}
          </div>
          <p className="kumaran4-text">
            Founders committed to ethical growth, collaboration, and global scaling.
          </p>
        </div>
      </section>

      {/* Program Pillars */}
      <section id="program-pillars" className="kumaran3-section3">
        <div className="kumaran3-container">
          <h2 className="kumaran3-title">Program Pillars</h2>
          <h3 className="kumaran3-subtitle">What You'll Gain</h3>
          <p className="kumaran3-subtext">
            Cycle-aware, trauma-informed, globally competitive.
          </p>
          <div className="kumaran3-grid">
            {programPillars.map((pillar, index) => (
              <div className="kumaran3-card" key={index}>
                <div className="kumaran3-icon">
                  <img src={pillar.icon} alt={pillar.title} />
                </div>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="howitworks-section">
        <div className="how-left">
          <h2 className="how-title">How It Works</h2>
          <h3 className="how-headline">Cycle-Aware, Trauma-Informed, Founder-Focused</h3>
          <p className="how-subheadline">
            We align the program to your natural strengths — not a rigid, male-modeled schedule.
          </p>
          <div className="timeline">
            {timeline.map((week, index) => (
              <div className="timeline-card fade-in" key={index}>
                <h4>{week.week} <span className="meta">{week.meta}</span></h4>
                <ul>
                  {week.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
                <p className="deliverables"><strong>Deliverables:</strong> {week.deliverables}</p>
              </div>
            ))}
          </div>
          <div className="cta-center">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cta-btn"
            >
              Apply Now →
            </a>
          </div>
        </div>
        <div className="how-right">
          <img src="/images/howitworks.jpg" alt="How it works" className="how-img" />
        </div>
      </section>

      {/* Post-Program Acceleration */}
      <section className="section-acceleration-modern">
        <div className="accel-container">
          <div className="accel-left-image">
            <img src="/images/postprogram.jpeg" alt="Women founders collaborating" />
          </div>
          <div className="accel-right-content">
            <h2 className="section-title">Post-Program Acceleration</h2>
            <h3 className="headline">Support Beyond the 3 Weeks</h3>
            <div className="accel-text">
              <p>Selected startups gain <strong>3–6 months</strong> of continued acceleration, including:</p>
              <ul className="accel-list">
                <li>Dedicated women-focused incubator space</li>
                <li>Access to mentors from across the globe</li>
                <li>Curated workshops on scaling, GTM, and partnerships</li>
                <li>Funding guidance, bootstrapping strategies, and investor networking</li>
              </ul>
            </div>
            <div className="accel-right-images">
              <div className="img-card">
                <img src="/images/postprogram2.jpg" alt="Mentorship session" />
              </div>
              <div className="img-card">
                <img src="/images/postprogram3.jpg" alt="Networking event" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-miss8">
        <div className="container-miss8">
          <h2 className="miss8-headline">"I didn't just learn business. I found my voice."</h2>
          <p className="miss8-subtext">Founder testimonials showcasing confidence, growth, funding success, and global opportunities</p>
          <div className="miss8-testimonials">
            {testimonials.map((testimonial, index) => (
              <div className="miss8-card" key={index}>
                <div className="miss8-img-wrapper">
                  <img src={testimonial.image} alt={testimonial.name} className="miss8-img" />
                </div>
                <p className="miss8-quote">"{testimonial.quote}"</p>
                <h4 className="miss8-name">{testimonial.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-miss9">
        <div className="container-miss9">
          <h2 className="miss9-headline">Are You Ready to Rise?</h2>
          <p className="miss9-content">
            3-week intensive, hybrid program <br />
            Post-program 3–6 months acceleration <br />
            Cycle-aware, trauma-informed, globally focused
          </p>
          <div className="miss9-buttons">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-miss9 primary"
            >
              Apply Now
            </a>
            <a href="#program-pillars" className="btn-miss9 secondary">Learn More</a>
            <a href="/contact" className="btn-miss9 outline">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProgramSriLanka;