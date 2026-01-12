// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Newsletter form handling logic here
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="tbdc-footer">
      <div className="container py-5">
        <div className="row gy-4">
          
          {/* Left Column */}
          <div className="col-md-3">
            <div className="footer-logo mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" className="bi bi-grid-1x2-fill" viewBox="0 0 16 16">
                <path d="M0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zm0 9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1z"/>
              </svg>
            </div>
            <p>111 Peter St, 9th Floor, Suite 902,<br/>Toronto, ON M5V 2H1</p>
            <p><a href="tel:+14163459437" className="footer-phone">(416) 345-9437</a></p>

            <div className="footer-social mt-3">
              <a href="#"><i className="bi bi-linkedin"></i></a>
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-twitter-x"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-youtube"></i></a>
            </div>

            <Link to="/privacy" className="privacy-link mt-3 d-block">Privacy Policy</Link>
          </div>

          {/* Programs */}
          <div className="col-md-3">
            <h5>Programs</h5>
            <ul className="footer-links">
              <li><Link to="/programs/sri-lanka">HERA Sri Lanka Accelerator</Link></li>
              <li><Link to="/programs/nigeria">HERA Nigeria Accelerator</Link></li>
              <li><Link to="/programs/students">Accelerator for Students</Link></li>
              <li><Link to="/programs/incubate">Incubate Lanka</Link></li>
              <li><Link to="/programs/scale">Scale beyond borders</Link></li>
            </ul>
          </div>

          {/* Meet Mosaic Ventures */}
          <div className="col-md-2">
            <h5>Meet Mosaic Ventures</h5>
            <ul className="footer-links">
              <li><Link to="/team">Meet the Team</Link></li>
              <li><Link to="/partners">Our Partners</Link></li>
              <li><Link to="/press">Press</Link></li>
            </ul>
            <h5 className="mt-4">Other</h5>
            <ul className="footer-links">
              <li><Link to="/why-ontario">Why Ontario</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-4">
            <h5>Newsletter Signup</h5>
            <form className="newsletter-form mt-3" onSubmit={handleNewsletterSubmit}>
              <div className="row g-2">
                <div className="col">
                  <input type="text" className="form-control" placeholder="First name" required />
                </div>
                <div className="col">
                  <input type="text" className="form-control" placeholder="Last name" required />
                </div>
              </div>
              <div className="mt-2">
                <input type="email" className="form-control" placeholder="Email" required />
              </div>
              <div className="form-check mt-3">
                <input className="form-check-input" type="checkbox" id="emailConsent" required />
                <label className="form-check-label" htmlFor="emailConsent">
                  I'm okay with getting emails and having that activity tracked to improve my experience.
                </label>
              </div>
              <button type="submit" className="btn-send mt-3">SEND</button>
            </form>
          </div>

        </div>
        <div className="footer-bottom text-center pt-4 mt-4">
          <p>© 2025 Mosaic Ventures PVT.LTD</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;