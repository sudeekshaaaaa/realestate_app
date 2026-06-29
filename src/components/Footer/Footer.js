"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to AURA journal.");
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.topGradient}></div>
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoAura}>AURA</span>
              <span className={styles.logoEstates}>ESTATES</span>
            </Link>
            <p className={styles.brandDesc}>
              AURA Estates curates the world's most exceptional residential architectures. We bridge outstanding craftsmanship with those seeking true aesthetic living.
            </p>
            <div className={styles.socials}>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" aria-label="Facebook" className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Linkedin */}
              <a href="#" aria-label="Linkedin" className={styles.socialIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.linksList}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/properties">Featured Properties</Link></li>
              <li><Link href="/about">About Our Story</Link></li>
              <li><Link href="/contact">Contact & Support</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.contactCol}>
            <h3 className={styles.colTitle}>The Office</h3>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={16} className={styles.contactIcon} />
                <span>740 Park Avenue, Suite 10B, New York, NY</span>
              </li>
              <li>
                <Phone size={16} className={styles.contactIcon} />
                <span>+1 (212) 555-AURA</span>
              </li>
              <li>
                <Mail size={16} className={styles.contactIcon} />
                <span>concierge@auraestates.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.newsCol}>
            <h3 className={styles.colTitle}>The AURA Journal</h3>
            <p className={styles.newsDesc}>Subscribe to receive private off-market listings and architectural insights.</p>
            <form onSubmit={handleSubmit} className={styles.newsForm}>
              <input 
                type="email" 
                placeholder="Your email address" 
                required 
                className={styles.newsInput}
              />
              <button type="submit" className={styles.newsBtn} aria-label="Subscribe">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} AURA Estates. All rights reserved. Designed for elite living.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
