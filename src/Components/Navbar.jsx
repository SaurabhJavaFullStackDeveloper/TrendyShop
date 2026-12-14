import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  let [settingData, SetSettingData] = useState({
    siteName: import.meta.env.VITE_APP_SITE_NAME,
    map1: import.meta.env.VITE_APP_MAP1,
    address: import.meta.env.VITE_APP_ADDRESS,
    email: import.meta.env.VITE_APP_EMAIL,
    phone: import.meta.env.VITE_APP_PHONE,
    whatsapp: import.meta.env.VITE_APP_WHATSAPP,
    facebook: import.meta.env.VITE_APP_FACEBOOK,
    twitter: import.meta.env.VITE_APP_TWITTER,
    linkedin: import.meta.env.VITE_APP_LINKEDIN,
    instagram: import.meta.env.VITE_APP_INSTAGRAM,
    youtube: import.meta.env.VITE_APP_YOUTUBE,
  });

  return (
    <>
      <header id="header" className="header fixed-top">
        <div className="topbar d-flex align-items-center dark-background">
          <div className="container d-flex justify-content-center justify-content-md-between">
            <div className="contact-info d-flex align-items-center">
              <Link
                to={`${settingData.map1}`}
                target="_blank"
                className="text-light d-flex me-2"
              >
                <i className="ms-2 bi bi-geo-alt d-flex me-1"></i>
                <span className="d-none d-xl-block">{settingData.address}</span>
              </Link>

              <Link
                to={`mailto:${settingData.email}`}
                target="_blank"
                className="text-light d-flex me-2"
              >
                <i className="ms-2 bi bi-envelope d-flex me-1"></i>
                <span className="d-none d-xl-block">{settingData.email}</span>
              </Link>

              <Link
                to={`tel:${settingData.phone}`}
                target="_blank"
                className="text-light d-flex me-2"
              >
                <i className="ms-2 bi bi-telephone d-flex me-1"></i>
                <span className="d-none d-xl-block"> {settingData.phone}</span>
              </Link>

              <Link
                to={`https://wa.me/${settingData.whatsapp}`}
                target="_blank"
                className="text-light
                d-flex
                me-2"
              >
                <i className="ms-2 bi bi-whatsapp d-flex me-3"></i>
                <span className="d-none d-xl-block">
                  {settingData.whatsapp}
                </span>
              </Link>
            </div>
            <div className="social-links  d-flex align-items-center">
              <Link to={settingData.twitter} className="text-light">
                <i className="bi bi-twitter-x"></i>
              </Link>
              <Link to={settingData.facebook} className="text-light">
                <i className="bi bi-facebook"></i>
              </Link>
              <Link to={settingData.instagram} className="text-light">
                <i className="bi bi-instagram"></i>
              </Link>
              <Link to={settingData.linkedin} className="text-light">
                <i className="bi bi-linkedin"></i>
              </Link>
              <Link to={settingData.youtube} className="text-light">
                <i className="bi bi-youtube"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="branding d-flex align-items-cente">
          <div className="container position-relative d-flex align-items-center justify-content-between">
            <a href="index.html" className="logo d-flex align-items-center">
              {/* <!-- Uncomment the line below if you also wish to use an image logo -->
          <!-- <img src="assets/img/logo.webp" alt=""/> --> */}
              <h1 className="sitename">{settingData.siteName}</h1>
            </a>

            <nav id="navmenu" className="navmenu">
              <ul>
                <li>
                  <a href="index.html" className="active">
                    Home
                  </a>
                </li>
                <li>
                  <a href="about.html">About</a>
                </li>
                <li>
                  <a href="departments.html">Departments</a>
                </li>
                <li>
                  <a href="services.html">Services</a>
                </li>
                <li>
                  <a href="doctors.html">Doctors</a>
                </li>
                <li className="dropdown">
                  <a href="#">
                    <span>More Pages</span>{" "}
                    <i className="bi bi-chevron-down toggle-dropdown"></i>
                  </a>
                  <ul>
                    <li>
                      <a href="department-details.html">Department Details</a>
                    </li>
                    <li>
                      <a href="service-details.html">Service Details</a>
                    </li>
                    <li>
                      <a href="appointment.html">Appointment</a>
                    </li>
                    <li>
                      <a href="testimonials.html">Testimonials</a>
                    </li>
                    <li>
                      <a href="faq.html">Frequently Asked Questions</a>
                    </li>
                    <li>
                      <a href="gallery.html">Gallery</a>
                    </li>
                    <li>
                      <a href="terms.html">Terms</a>
                    </li>
                    <li>
                      <a href="privacy.html">Privacy</a>
                    </li>
                    <li>
                      <a href="404.html">404</a>
                    </li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="#">
                    <span>Dropdown</span>{" "}
                    <i className="bi bi-chevron-down toggle-dropdown"></i>
                  </a>
                  <ul>
                    <li>
                      <a href="#">Dropdown 1</a>
                    </li>
                    <li className="dropdown">
                      <a href="#">
                        <span>Deep Dropdown</span>{" "}
                        <i className="bi bi-chevron-down toggle-dropdown"></i>
                      </a>
                      <ul>
                        <li>
                          <a href="#">Deep Dropdown 1</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 2</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 3</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 4</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 5</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="#">Dropdown 2</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 3</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 4</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="contact.html">Contact</a>
                </li>
              </ul>
              <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
