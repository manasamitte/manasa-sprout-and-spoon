import React from "react";
import "./AboutUs.css";
import { LuAward, LuBadgeCheck, LuCalendar, LuCalendarCheck, LuHand, LuHandHeart, LuMapPin, LuMapPinned, LuPhoneCall, LuShieldCheck } from "react-icons/lu";
import { FaMedal, FaPhone, FaSeedling } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { HiLocationMarker, HiPhone, HiPhoneMissedCall } from "react-icons/hi";
import { PiMapPinAreaFill } from "react-icons/pi";
import { MdCall, MdMarkEmailRead } from "react-icons/md";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="about-social-dot" cx="18" cy="6" r="1" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.2 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.8v8h3.4Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3-5.7 3.3Z" />
      </svg>
    ),
  },
];

function AboutUs() {
  return (
    <main className="about-page">
      
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-kicker"><span /> OUR STORY</p>
          <h1>
            Good food brings
            <br />
            <em>everyone home.</em>
          </h1>
          <p className="about-hero-copy">
            We make it easier to bring fresh ingredients and everyday
            favourites to the table, with thoughtful selection and convenient
            delivery.
          </p>
          <a className="about-button" href="#our-values">
            Get to know us <span>↓</span>
          </a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85"
            alt="A colourful spread of fresh vegetables and greens"
          />
          <div className="about-image-note">
            <span>FRESH PICKS</span>
            <b>Chosen with care, for your table.</b>
          </div>
        </div>
      </section>

      <section className="about-intro" id="our-values">
        <div className="about-section-label">A LITTLE ABOUT US</div>
        <h2>Your kitchen is our happy place.</h2>
        <p>
          Sprout &amp; Spoon is a food shopping app for people who care about
          what goes on their plates. Browse vegetables, leafy greens, meat,
          pantry staples, and more—all in one convenient place.
        </p>
        <p>
          We aim to make every order feel simple and dependable: explore the
          range, choose what you need, and have it delivered to your door.
          Whether you’re planning a family dinner or picking up weekday
          essentials, we’re here to make food shopping a little easier.
        </p>
      </section>

      <section className="about-values">
        <article className="about-value-card">
          <span className="about-value-icon"><LuAward /></span>
          <h3>Quality comes first</h3>
          <p>
            We focus on selecting fresh-looking produce and quality food
            products for your everyday meals.
          </p>
        </article>

        <article className="about-value-card">
          <span className="about-value-icon orange"><LuHandHeart /></span>
          <h3>Handled with care</h3>
          <p>
            We take care when preparing and packing orders, so your groceries
            are ready for the journey home.
          </p>
        </article>

        <article className="about-value-card">
          <span className="about-value-icon yellow"><LuCalendarCheck /></span>
          <h3>Made for your routine</h3>
          <p>
            Shop on your schedule and find the ingredients you need for
            everyday cooking and special occasions.
          </p>
        </article>
      </section>

      <section className="about-contact">
        <div className="about-contact-copy">
          <p className="about-kicker"><span /> SAY HELLO</p>
          <h2>We’d love to hear from you.</h2>
          <p>
            Have a question, suggestion, or just want to say hello? Get in
            touch with our team.
          </p>

          <div className="about-socials">
            <span>FOLLOW ALONG</span>
            <div>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  className={`about-social-link ${social.name.toLowerCase()}`}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="about-contact-card">
          <div className="about-contact-item">
            <span className="about-contact-icon location-icon" aria-hidden="true"><PiMapPinAreaFill /></span>
            <div>
              <h3>Visit us</h3>
              <p>
                Sample address: Road No. 36, Jubilee Hills,
                <br />
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>

          <div className="about-contact-item">
            <span className="about-contact-icon phone-icon" aria-hidden="true"><HiPhone /></span>
            <div>
              <h3>Call us</h3>
              <a href="tel:+910000000000">+91 00000 00000</a>
              <small>Replace with your business phone number</small>
            </div>
          </div>

          <div className="about-contact-item">
            <span className="about-contact-icon email-icon" aria-hidden="true"><MdMarkEmailRead /></span>
            <div>
              <h3>Email us</h3>
              <a href="mailto:hello@sproutandspoon.example">
                hello@sproutandspoon.example
              </a>
              <small>Replace with your business email address</small>
            </div>
          </div>
        </div>
      </section>

      <footer className="about-footer">
        <span className="about-footer-mark"><FaSeedling /></span>
        <p>Sprout &amp; Spoon</p>
        <span>Good food, grown with care.</span>
      </footer>
    </main>
  );
}

export default AboutUs;
