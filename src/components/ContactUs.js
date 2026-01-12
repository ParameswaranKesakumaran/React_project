// src/components/ContactUs.js
import React, { useState } from 'react';

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Here you would typically send the form data to a server
      console.log('Form submitted:', formData);
      
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
        }, 3000);
      }, 500);
    }
  };

  return (
    <div className="contact-us-container">
      {/* Left Panel: Contact Information */}
      <div className="contact-us-info-panel">
        <h1 className="contact-us-heading">Get In Touch</h1>
        <p className="contact-us-description">
          Connect with Mosaic Venture Network. Reach out to discuss partnerships, investments, or explore collaboration opportunities across our global ecosystem.
        </p>
        
        <div className="contact-us-details">
          <div className="contact-us-detail">
            <div className="contact-us-detail-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contact-us-detail-content">
              <h3>Our Headquarters</h3>
              <p>111 Peter St, 9th Floor, Suite 902<br/>Toronto, ON M5V 2H1, Canada</p>
            </div>
          </div>
          
          <div className="contact-us-detail">
            <div className="contact-us-detail-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contact-us-detail-content">
              <h3>Email Address</h3>
              <a href="mailto:info@mosaicventurenetwork.com">info@mosaicventurenetwork.com</a><br/>
              <a href="mailto:partnerships@mosaicventurenetwork.com">partnerships@mosaicventurenetwork.com</a>
            </div>
          </div>
          
          <div className="contact-us-detail">
            <div className="contact-us-detail-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contact-us-detail-content">
              <h3>Contact Number</h3>
              <a href="tel:+14163459437">+1 (416) 345-9437</a>
              <p>Monday - Friday, 9AM - 6PM EST</p>
            </div>
          </div>
        </div>
        
        <div className="contact-us-social">
          <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
        </div>
      </div>

      {/* Right Panel: Contact Form */}
      <div className="contact-us-form-panel">
        <h2>Send Us a Message</h2>
        <p>Fill out the form below and our team will get back to you within 24 hours.</p>
        
        <form className="contact-us-form" onSubmit={handleSubmit}>
          <div className="contact-us-form-group">
            <label className="contact-us-form-label" htmlFor="name">
              <i className="fas fa-user"></i> Full Name
            </label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              className="contact-us-form-input" 
              placeholder="Enter your full name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
            <div className="contact-us-error" id="nameError">{errors.name}</div>
          </div>
          
          <div className="contact-us-form-group">
            <label className="contact-us-form-label" htmlFor="email">
              <i className="fas fa-envelope"></i> Email Address
            </label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="contact-us-form-input" 
              placeholder="name@example.com" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            <div className="contact-us-error" id="emailError">{errors.email}</div>
          </div>
          
          <div className="contact-us-form-group">
            <label className="contact-us-form-label" htmlFor="subject">
              <i className="fas fa-tag"></i> Subject
            </label>
            <input 
              type="text" 
              id="subject" 
              name="subject" 
              className="contact-us-form-input" 
              placeholder="What is this regarding?" 
              value={formData.subject}
              onChange={handleChange}
              required 
            />
            <div className="contact-us-error" id="subjectError">{errors.subject}</div>
          </div>
          
          <div className="contact-us-form-group">
            <label className="contact-us-form-label" htmlFor="message">
              <i className="fas fa-comment"></i> Message
            </label>
            <textarea 
              id="message" 
              name="message" 
              className="contact-us-form-textarea" 
              placeholder="Tell us about your inquiry..." 
              rows="5" 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <div className="contact-us-error" id="messageError">{errors.message}</div>
          </div>
          
          <button type="submit" className="contact-us-form-submit" id="submitBtn">
            <span>Send Message</span>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
        
        {isSubmitted && (
          <div className="contact-us-success" id="successMessage">
            <i className="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactUs;