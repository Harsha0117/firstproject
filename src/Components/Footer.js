import React, { Component } from 'react'
import '../Css/Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaLocationDot, FaPhone, FaEnvelope } from 'react-icons/fa'; 
export default class Footer extends Component {
  render() {
    return (
      <>
<footer class="footer">
    <div class="footer-container">
        <div class="footer-row">
            
            <div class="footer-col">
                <h4>About Us</h4>
                <p>We are a team of creative designers and Watch Makers.</p>
            </div>

            <div class="footer-col">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Watches</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Contact Us</h4>
                <ul>
                    <li><i class="fa-solid fa-location-dot"></i> 1st Floor, Harsha City Mall</li>
                    <li><i class="fa-solid fa-phone"></i> +91 9885481713</li>
                    <li><i class="fa-solid fa-envelope"></i> support@gmail.com</li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Follow Us</h4>
                <div class="social-links">
                    <a href="#"><FaFacebookF/></a>
                    <a href="#"><FaTwitter/></a>
                    <a href="#"><FaInstagram/></a>
                    <a href="#"><FaLinkedinIn/></a>
                </div>
            </div>

        </div>
    </div>
    
    <div class="footer-bottom">
        <p>&copy; 2025 Harsha Watch & Co. All rights reserved.</p>
    </div>
</footer>

        
      </>
    )
  }
}
