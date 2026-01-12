// src/components/ProgramNigeria.js
import React from 'react';

function ProgramNigeria() {
  const programObjectives = [
    "Equip Nigerian women founders to compete globally",
    "Build founder identity & leadership confidence",
    "Provide technical, business & financial mastery",
    "Connect with mentors & global organizations",
    "Ensure investor-readiness: pitch deck, valuation, negotiation"
  ];

  const eligibility = [
    "Women & women-identifying founders from Nigeria",
    "Tech & Non-Tech ventures",
    "Founders preparing for global scaling"
  ];

  const sectors = [
    "Tech", "Non-Tech", "Impact", "FinTech", "Agriculture", "ClimateTech",
    "HealthTech", "Manufacturing", "EdTech", "Handicrafts", "Tourism", 
    "AI / SaaS", "Creative Industries"
  ];

  const programStructure = [
    { label: "Duration", value: "3-Week Intensive + 3-Month Post-Program Acceleration" },
    { label: "Delivery Mode", value: "Hybrid (Virtual + Optional North America Immersion)" },
    { label: "Daily Commitment", value: "2–3 hours + weekly 1:1 coaching" }
  ];

  const keyPrinciples = [
    "Cycle-Aware Learning: Align challenging work with follicular/ovulation phases; reflection & integration with menstrual/luteal phases",
    "Trauma-Informed: Address cultural silencing, survival-mode patterns, and intergenerational trauma",
    "Global Scale Orientation: Prepare founders for North American investor expectations, market entry, and diaspora collaboration"
  ];

  const curriculumPhases = [
    {
      name: "Menstrual (Inner Winter)",
      days: "1–5",
      strengths: "Reflection, intuition, emotional clarity",
      avoid: "High-pressure pitching",
      alignment: "Storytelling, identity circles, gentle workshops",
      icon: "https://cdn-icons-png.flaticon.com/512/833/833472.png",
      color: "#fde7e8"
    },
    {
      name: "Follicular (Inner Spring)",
      days: "6–12",
      strengths: "Energy, planning, idea generation",
      avoid: "Overcommitment",
      alignment: "Business model design, strategy, brainstorming",
      icon: "https://cdn-icons-png.flaticon.com/512/1827/1827504.png",
      color: "#fce8d8"
    },
    {
      name: "Ovulation (Inner Summer)",
      days: "13–18",
      strengths: "Visibility, collaboration, leadership",
      avoid: "Over-talking, burnout",
      alignment: "Pitch practice, networking, NA market simulations",
      icon: "https://cdn-icons-png.flaticon.com/512/9299/9299777.png",
      color: "#fff0e6"
    },
    {
      name: "Luteal (Inner Autumn)",
      days: "19–28",
      strengths: "Focus, finishing tasks, operations",
      avoid: "Starting new things",
      alignment: "Branding, GTM execution, financial clarity",
      icon: "https://cdn-icons-png.flaticon.com/512/747/747376.png",
      color: "#fceef2"
    }
  ];

  const weeklyCurriculum = [
    {
      week: "Week 1 – Identity, Power & Business Foundations",
      phase: "(Menstrual → Follicular)",
      image: "/images/week1.jpeg",
      items: [
        "Trauma-informed founder psychology",
        "Story & identity reclamation",
        "Value proposition & business model design",
        "Customer discovery (local & diaspora focus)"
      ],
      deliverables: "Founder Identity Statement, Business Model Canvas, Customer Profiles",
      imgSize: "large"
    },
    {
      week: "Week 2 – Go-To-Market & North American Expansion",
      phase: "(Follicular → Ovulation)",
      image: "/images/week.jpeg",
      items: [
        "Brand story & positioning for diaspora & North American audiences",
        "GTM strategy for local and global markets",
        "Sales, partnerships, negotiation & boundary skills",
        "Collaboration with diaspora networks and mentors"
      ],
      deliverables: "Brand Messaging Kit, 3-Month GTM Plan, Sales & Partnership Pipeline",
      imgSize: "medium",
      reverse: true
    },
    {
      week: "Week 3 – Investment Readiness & Leadership",
      phase: "(Ovulation → Luteal)",
      image: "/images/week3.jpeg",
      items: [
        "Startup finance, revenue modeling, and valuation",
        "Investor landscape: North American & diaspora networks",
        "Pitch architecture, media, and visibility",
        "Demo Day simulation with investor feedback"
      ],
      deliverables: "Investor-ready pitch deck, Funding plan & ask, Demo Day presentation",
      imgSize: "small"
    }
  ];

  const postProgramAcceleration = [
    "Access to incubators tailored for women (Nigeria & North America)",
    "Mentorship from global investors, sector experts, and diaspora leaders",
    "Funding pipelines: angel networks, micro-VC, impact funds",
    "Office space and hybrid working support",
    "Ongoing peer accountability & community"
  ];

  const supportCommunity = [
    "Weekly trauma-aware coaching circles",
    "Multilingual accessibility: English, Yoruba, Igbo, Hausa",
    "Alumni community & diaspora exchange",
    "Curated networking & office hours with global mentors"
  ];

  const programImpact = {
    outcomes: [
      "Founders ready to scale into North American markets",
      "Sustainable leadership & cycle-aware productivity",
      "Investor-ready ventures with clear GTM plans",
      "Empathy-driven business design for local & global impact"
    ],
    metrics: [
      "80% of participants secure international partnerships",
      "50% raise funding within 6 months post-program",
      "100% complete North American market simulations",
      "90% report increased confidence and leadership clarity"
    ]
  };

  return (
    <div className="program-nigeria">
      {/* Hero Section */}
      <section className="hera-hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/images/1.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">HERA Nigeria - Nigerian Women Founders Scaling Globally</h1>
          <p className="hero-tagline">From survival to strategy. From Lagos to the world</p>
        </div>
      </section>

      {/* Executive Summary & Problem Statement */}
      <section className="herasection">
        <div className="container">
          {/* Executive Summary */}
          <div className="section-block">
            <div className="img-grid">
              <img src="/images/bbb.jpg" alt="HERA Nigeria 1" />
              <img src="/images/b.jpg" alt="HERA Nigeria 2" />
            </div>
            <div className="text-block">
              <h2>Executive Summary</h2>
              <p>
                HERA Nigeria is a 3-week intensive, trauma-informed, cycle-aware accelerator designed specifically for Nigerian women and women-identifying founders aiming to scale their ventures to North America.
              </p>
              <p><strong>The program equips founders with:</strong></p>
              <ul>
                <li>Practical business and startup skills aligned with global standards (YC, Techstars, DMZ)</li>
                <li>Cycle-aware and trauma-informed methodology</li>
                <li>North American market exposure and investor readiness</li>
                <li>Ongoing mentorship, support and post-program acceleration</li>
              </ul>
            </div>
          </div>

          {/* Problem Statement */}
          <div className="section-block">
            <div className="img-grid">
              <img src="/images/aaa.jpg" alt="Problem 1" />
              <img src="/images/cc.jpg" alt="Problem 2" />
            </div>
            <div className="text-block">
              <h2>Problem Statement</h2>
              <p><strong>Challenges faced by Nigerian women founders:</strong></p>
              <ul>
                <li>Only ~12% of Nigerian startups are women-led</li>
                <li>African women-led startups raised just US$209M (2019–2023)</li>
                <li>Less than 10% accessed global investors or diaspora funding</li>
                <li>Limited mentorship, trauma barriers & systemic gender bias</li>
              </ul>
              <p><strong>Gap HERA Nigeria Addresses:</strong></p>
              <ul>
                <li>High-quality global startup training for women founders</li>
                <li>Cycle-aware & trauma-informed leadership development</li>
                <li>Access to North American investors and diaspora networks</li>
                <li>A culturally sensitive, safe learning ecosystem</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Program Objectives & Target Participants */}
      <section className="mayooran2-hero">
        <div className="hero-container">
          <div className="hero-left">
            <h1>Empower Nigerian Women Founders to Scale Globally</h1>
            <ul className="hero-points">
              <li>Equip founders to compete at global standards</li>
              <li>Accelerate venture growth with trauma-informed support</li>
              <li>Unlock mentorship, capital, and North American networks</li>
            </ul>
            <a href="#curriculum" className="cta-btn">Learn More</a>
          </div>
          <div className="hero-right">
            <img src="/images/empower1.png" alt="Dashboard Preview" />
          </div>
        </div>
      </section>

      <section className="mayooran2">
        <div className="container">
          {/* Program Objectives */}
          <div className="section-card program-objectives">
            <div className="icon-header">
              <i className="fas fa-bullseye"></i>
              <h2>Program Objectives</h2>
            </div>
            <ul className="items-grid">
              {programObjectives.map((objective, index) => (
                <li className="animate" key={index}>
                  <i className="fas fa-check-circle"></i> {objective}
                </li>
              ))}
            </ul>
          </div>

          {/* Target Participants */}
          <div className="section-card target-participants">
            <div className="icon-header">
              <i className="fas fa-users"></i>
              <h2>Target Participants</h2>
            </div>
            <p className="sub-title">
              <i className="fas fa-id-card"></i> <strong>Eligibility</strong>
            </p>
            <ul className="items-grid">
              {eligibility.map((item, index) => (
                <li className="animate" key={index}>
                  <i className="fas fa-check-circle"></i> {item}
                </li>
              ))}
            </ul>
            <p className="sub-title">
              <i className="fas fa-layer-group"></i> <strong>Sectors Covered</strong>
            </p>
            <ul className="sectors-grid">
              {sectors.map((sector, index) => (
                <li className="sector animate" key={index}>{sector}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section className="mayooran3">
        <div className="container">
          <div className="illustration">
            <img src="/images/womena.jpg" alt="Program Structure" />
          </div>
          <div className="section-card program-structure">
            <h2 className="title">Program Structure</h2>
            <ul className="list">
              {programStructure.map((item, index) => (
                <li key={index}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>
            <h3 className="subtitle">Key Principles</h3>
            <ul className="list">
              {keyPrinciples.map((principle, index) => (
                <li key={index}>
                  <strong>{principle.split(':')[0]}:</strong> {principle.split(':')[1]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cycle-Aware Curriculum */}
      <div className="section cycle-curriculum">
        <h2>Cycle-Aware Curriculum</h2>
        <div className="curriculum-grid">
          {curriculumPhases.map((phase, index) => (
            <div 
              className="phase-card animate" 
              key={index}
              style={{ '--accent': phase.color }}
            >
              <div className="icon-box">
                <img src={phase.icon} alt={phase.name} />
              </div>
              <h3>{phase.name}</h3>
              <p><strong>Days:</strong> {phase.days}</p>
              <p><strong>Strengths:</strong> {phase.strengths}</p>
              <p><strong>Avoid:</strong> {phase.avoid}</p>
              <p><strong>Program Alignment:</strong> {phase.alignment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Weekly Curriculum */}
      <section className="mayooran4-modern" id="curriculum">
        <div className="container-modern">
          <h2 className="main-title">Detailed Weekly Curriculum</h2>
          
          {weeklyCurriculum.map((week, index) => (
            <div className={`week-modern ${week.reverse ? 'reverse' : ''}`} key={index}>
              <div className={`week-img img-${week.imgSize}`}>
                <img src={week.image} alt={`Week ${index + 1}`} />
              </div>
              <div className="week-text">
                <h3>{week.week} <span>{week.phase}</span></h3>
                <ul>
                  {week.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
                <p className="deliverables">
                  <strong>Deliverables:</strong> {week.deliverables}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Post Program Acceleration */}
        <div className="post-modern">
          <div className="post-grid">
            <div className="post-img img-medium">
              <img src="/images/circle1.jpg" alt="Support" />
            </div>
            <div className="post-text">
              <h2>Post-Program Acceleration</h2>
              <ul>
                {postProgramAcceleration.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="post-img img-large">
              <img src="/images/circle2.jpg" alt="Growth" />
            </div>
          </div>
        </div>
      </section>

      {/* Support & Community + Program Impact */}
      <section className="mayooran10">
        <div className="container">
          {/* Support & Community */}
          <div className="m10-card">
            <div className="m10-image">
              <img src="/images/square.jpg" alt="Support & Community" />
            </div>
            <div className="m10-content">
              <h3>Support & Community</h3>
              <ul>
                {supportCommunity.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Program Impact */}
          <div className="m10-card">
            <div className="m10-image">
              <img src="/images/sqare2.jpg" alt="Program Impact" />
            </div>
            <div className="m10-content">
              <h3>Program Impact</h3>
              <p><strong>Expected Outcomes:</strong></p>
              <ul>
                {programImpact.outcomes.map((outcome, index) => (
                  <li key={index}>{outcome}</li>
                ))}
              </ul>
              <p><strong>Key Metrics for Success:</strong></p>
              <ul>
                {programImpact.metrics.map((metric, index) => (
                  <li key={index}>{metric}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mayooran6">
        <div className="m6-container">
          <div className="m6-left">
            <h2>Funding & Partnership Opportunities</h2>
            <ul className="m6-list">
              <li><strong>Partners & Investors:</strong> Global accelerators, diaspora networks, ethical VCs</li>
              <li><strong>Use of Funds:</strong> Stipends, office access, mentorship, NA immersion</li>
            </ul>
            <h2>Call to Action</h2>
            <p className="m6-cta-text">
              HERA Nigeria is your pathway from Lagos to North America – a 3-week intensive accelerator for women founders ready to scale globally.
            </p>
            <div className="m6-buttons">
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSfB2PHBsbTWPdLzU6aFZavRDyZS5VD-MWI3cAWOE3Az0FnuPw/viewform?usp=preview" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="m6-btn primary"
              >
                Apply Now
              </a>
              <a href="#curriculum" className="m6-btn secondary">Learn More</a>
            </div>
          </div>
          <div className="m6-right">
            <div className="m6-image"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProgramNigeria;