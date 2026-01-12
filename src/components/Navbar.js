// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        {/* LEFT: LOGO */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 16 16">
            <defs>
              <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6a00" />
                <stop offset="100%" stopColor="#ee0979" />
              </linearGradient>
            </defs>
            <path d="M0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zm0 9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1z"
              fill="url(#brandGradient)" />
          </svg>
          Mosaic Ventures
        </Link>

        {/* MOBILE TOGGLER */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* CENTER: MENU */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarMenu">
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/about">About Us</Link>
            </li>
            
            {/* Programs Dropdown */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                Programs
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/programs/sri-lanka">HERA Sri Lanka Accelerator</Link></li>
                <li><Link className="dropdown-item" to="/programs/nigeria">HERA Nigeria Accelerator</Link></li>
                <li><Link className="dropdown-item" to="/programs/students">Accelerator for Students</Link></li>
                <li><Link className="dropdown-item" to="/programs/incubate">Incubate Lanka</Link></li>
                <li><Link className="dropdown-item" to="/programs/scale-na">Scale to North America</Link></li>
                <li><Link className="dropdown-item" to="/programs/scale-europe">Scale to Europe</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/partners">Partners</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/investments">Investments</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/events">Events</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE: APPLY NOW */}
        <div className="d-flex">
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
    </nav>
  );
}

export default Navbar;