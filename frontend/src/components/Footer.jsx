
import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="container-fluid">
                <div className="row">

                    {/* Explore */}
                    <div className="col-md-2 col-sm-6 mb-4">
                        <h5>Explore</h5>
                        <ul>
                            <li><a href="#">Dashboard</a></li>
                            <li><a href="#">Marketplace</a></li>
                            <li><a href="#">Hire designers</a></li>
                        </ul>
                    </div>

                    {/* Learn & Get Help */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h5>Learn & Get Help</h5>
                        <ul>
                            <li><a href="#">Support</a></li>
                            <li><a href="#">University</a></li>
                            <li><a href="#">Courses</a></li>
                            <li><a href="#">Ebooks</a></li>
                          
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="col-md-2 col-sm-6 mb-4">
                        <h5>Company</h5>
                        <ul>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Sitemap</a></li>
                            <li><a href="#">Become an Affiliate</a></li>
                        </ul>
                    </div>

                    {/* Terms & Policy */}
                    <div className="col-md-2 col-sm-6 mb-4">
                        <h5>Terms & Policy</h5>
                        <ul>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Cookie Policy</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h5>Social</h5>
                        <div className="social-links">
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
                            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
                            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
                           
                        </div>
                    </div>

                </div>

                <hr />

                <p className="copyright">
                    © 2026 Student Management System. All Rights Reserved.
                </p>

            </div>
        </footer>
    );
}

export default Footer;
