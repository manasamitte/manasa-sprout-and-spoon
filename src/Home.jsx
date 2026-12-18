import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Home.css";
import { GiCakeSlice, GiConvergenceTarget, GiCupcake } from "react-icons/gi";
import { LuBadgeCheck, LuGift, LuHeartHandshake, LuPackageCheck, LuShoppingBasket, LuSprout } from "react-icons/lu";
import { FaLeaf } from "react-icons/fa";
import { FaHandshakeSimple } from "react-icons/fa6";


function Home() {
  return (
    <main className="home-page">
      <nav className="home-nav" aria-label="Home page navigation">
        <Link className="home-brand" to="/home" aria-label="Sprout and Spoon home">
          <span className="home-logo" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path d="M24 41V21" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M23 23C10 22 7 14 9 7c9 0 16 4 16 15" fill="currentColor" />
              <path d="M25 18c1-9 8-13 16-12 0 8-5 14-16 15" fill="currentColor" />
              <path d="M17 41h15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
          <span className="home-brand-name">sprout <b>&amp; spoon</b><small>GOOD FOOD, GROWN WITH CARE</small></span>
        </Link>

      </nav>

      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="home-eyebrow"><span /> FRESHNESS, DELIVERED</div>
          <h1>A little fresher.<br /><em>A lot more delicious.</em></h1>
          <p className="home-intro">
            Fresh vegetables, quality meat, and everyday favourites—picked
            with care and delivered to your door.
          </p>
          <div className="home-hero-actions">
            <Link className="home-button primary" to="/veg">Explore fresh picks <span>→</span></Link>
            <a className="home-text-link" href="#shop-categories">Choose a category <span>↓</span></a>
          </div>
          <div className="home-trust-row">
            <div className="home-trust-icon" aria-hidden="true">✓</div>
            <p>Carefully selected<span>Freshness you can feel good about</span></p>
          </div>
        </div>

        <div className="home-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=90"
            alt="Fresh colourful vegetables and greens"
          />
          <div className="home-fresh-stamp"><span>✳</span>PICKED<b>FRESH</b>FOR YOU</div>
          <div className="home-photo-caption"><span>FRESH PICKS</span><b>Goodness in every basket.</b></div>
        </div>
      </section>

      <section className="home-category-section" id="shop-categories">
        <div className="home-category-heading">
          <div>
            <div className="home-eyebrow"><span /> WHAT ARE YOU CRAVING?</div>
            <h2>Shop your favourites.</h2>
            <p>Choose a category and find something delicious for today.</p>
          </div>
          <span className="home-category-count">FRESH PICKS, EVERY DAY <b>✳</b></span>
        </div>

        <div className="home-category-grid">
          <Link to="/veg" className="home-category-card veg-category-card">
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85" alt="Fresh vegetables and leafy greens" />
            <span className="home-category-shade" />
            <span className="home-category-tag">FRESH FROM THE FARM</span>
            <span className="home-category-copy">
              <small>CRISP, COLOURFUL &amp; FRESH</small>
              <strong>Vegetables</strong>
              <span>Explore leafy greens, roots and everyday favourites <b>→</b></span>
            </span>
            <span className="home-category-arrow" aria-hidden="true">↗</span>
          </Link>

          <Link to="/nonveg" className="home-category-card nonveg-category-card">
            <img src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=1000&q=85" alt="Freshly prepared chicken dish" />
            <span className="home-category-shade" />
            <span className="home-category-tag warm-tag">QUALITY PICKS</span>
            <span className="home-category-copy">
              <small>QUALITY CUTS, READY FOR YOUR RECIPES</small>
              <strong>Meat &amp; more</strong>
              <span>Browse chicken, meat and seafood favourites <b>→</b></span>
            </span>
            <span className="home-category-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>

        <Link to="/refreshments" className="home-refreshment-link">
          <span className="home-refreshment-icon" aria-hidden="true"><GiCupcake /></span>
          <span><small>IN THE MOOD FOR A TREAT?</small><b>Explore desserts &amp; refreshing drinks</b></span>
          <span className="home-refreshment-arrow">→</span>
        </Link>
      </section>

      <section className="home-promise" id="why-us">
        <div className="home-section-heading">
          <div className="home-eyebrow"><span /> THE SPROUT &amp; SPOON WAY</div>
          <h2>Good food should feel good.</h2>
          <p>We keep care at the centre of every order, from choosing your food to getting it to your kitchen.</p>
        </div>
        <div className="home-feature-grid">
          <article className="home-feature-card">
            <div className="home-feature-icon green" aria-hidden="true"><FaLeaf /></div><span className="home-feature-number">01</span>
            <h3>Picked with care</h3>
            <p>We look for fresh produce and quality ingredients, so your everyday meals start with better choices.</p>
          </article>
          <article className="home-feature-card">
            <div className="home-feature-icon orange" aria-hidden="true"><FaHandshakeSimple /></div><span className="home-feature-number">02</span>
            <h3>Handled thoughtfully</h3>
            <p>Your order is packed with care to help protect its quality on the journey to your home.</p>
          </article>
          <article className="home-feature-card">
            <div className="home-feature-icon yellow" aria-hidden="true"><LuPackageCheck /></div><span className="home-feature-number">03</span>
            <h3>Made for real life</h3>
            <p>Find fresh picks and kitchen essentials in one convenient place, for weekdays and weekends.</p>
          </article>
        </div>
      </section>

      <section className="home-offer" id="offer">
        <div className="home-offer-mark" aria-hidden="true"><LuGift /></div>
        <div>
          <p className="home-offer-kicker">A LITTLE TREAT FROM US</p>
          <h2>Your first basket just got better.</h2>
          <p>Enjoy 20% off your first order with code <b>FRESH20</b>.</p>
        </div>
        <Link className="home-button offer-button" to="/veg">Start shopping <span>→</span></Link>
      </section>

      <footer className="home-footer" id="our-promise">
        <Link className="home-brand footer-brand" to="/home" aria-label="Sprout and Spoon home">
          <span className="home-logo" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path d="M24 41V21" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M23 23C10 22 7 14 9 7c9 0 16 4 16 15" fill="currentColor" />
              <path d="M25 18c1-9 8-13 16-12 0 8-5 14-16 15" fill="currentColor" />
              <path d="M17 41h15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
          <span className="home-brand-name">sprout <b>&amp; spoon</b><small>GOOD FOOD, GROWN WITH CARE</small></span>
        </Link>
        <p>Good food. Thoughtfully chosen. Delivered with care.</p>
      </footer>
    </main>
  );
}

export default Home;
