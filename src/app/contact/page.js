"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import styles from "./contact.module.css";

export default function ContactPage() {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // FAQ state (accordion toggles)
  const [activeFaq, setActiveFaq] = useState(null);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    }, 1500);
  };

  const faqData = [
    {
      q: "Do you handle off-market real estate transactions?",
      a: "Yes, over 40% of our luxury properties are off-market listings. They are handled privately by our Senior Partners to maintain client confidentiality."
    },
    {
      q: "How can I schedule a private property tour?",
      a: "Simply request a viewing via the property details page or call our direct office concierge. We can coordinate private flights, transfers, and security details if needed."
    },
    {
      q: "What regions do you actively serve?",
      a: "Our core portfolio consists of prime estates in Manhattan (NY), Malibu and Los Angeles (CA), Aspen (CO), and Miami (FL). We also manage international acquisitions upon request."
    },
    {
      q: "What credentials do your concierge agents hold?",
      a: "All AURA agents are certified luxury real estate specialists with a minimum of 8 years of transaction history in private wealth asset management."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* Header Section */}
        <section className={styles.headerSection}>
          <div className="container">
            <span className={styles.tagline}>Get In Touch</span>
            <h1 className={styles.title}>Private Consultations</h1>
            <p className={styles.subtitle}>
              Contact our concierge team to organize a private viewing, list an asset, or discuss off-market opportunities.
            </p>
          </div>
        </section>

        {/* Contact Form and Details Grid */}
        <section className={`${styles.contactSection} container`}>
          <div className={styles.gridContainer}>
            {/* Left Column: Details */}
            <div className={styles.detailsCol}>
              <h2 className={styles.sectionTitle}>The Concierge Office</h2>
              <p className={styles.detailsDesc}>
                Whether scheduling a private flight, requesting coordinate details, or speaking directly to a senior real estate partner, our lines are active 24/7.
              </p>

              <div className={styles.detailsList}>
                <div className={`${styles.detailItem} glass`}>
                  <MapPin className={styles.detailIcon} />
                  <div>
                    <h4>Corporate Office</h4>
                    <p>740 Park Avenue, Suite 10B, New York, NY 10021</p>
                  </div>
                </div>

                <div className={`${styles.detailItem} glass`}>
                  <Phone className={styles.detailIcon} />
                  <div>
                    <h4>Direct Telephone</h4>
                    <p>+1 (212) 555-AURA (Direct line)</p>
                    <p>+1 (800) 123-ESTATE (Concierge Desk)</p>
                  </div>
                </div>

                <div className={`${styles.detailItem} glass`}>
                  <Mail className={styles.detailIcon} />
                  <div>
                    <h4>Private Correspondence</h4>
                    <p>concierge@auraestates.com</p>
                    <p>partners@auraestates.com</p>
                  </div>
                </div>

                <div className={`${styles.detailItem} glass`}>
                  <Clock className={styles.detailIcon} />
                  <div>
                    <h4>Availability</h4>
                    <p>Concierge Desk: 24 Hours / 7 Days</p>
                    <p>Consultation Hours: 9:00 AM - 6:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className={styles.formCol}>
              <div className={`${styles.formCard} glass`}>
                <h3 className={styles.formCardTitle}>Send Private Message</h3>
                
                {formSubmitted ? (
                  <div className={styles.successMessage}>
                    <CheckCircle2 size={40} className={styles.successIcon} />
                    <h3>Message Received Successfully</h3>
                    <p>A Senior Advisor will review your details and establish contact within 2 hours.</p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="gold-gradient-btn"
                      style={{ padding: '10px 20px', borderRadius: '4px', marginTop: '16px' }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className={styles.form}>
                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label htmlFor="name" className={styles.label}>Your Name</label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="John Doe"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>Your Email</label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={styles.input}
                        />
                      </div>
                    </div>

                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label htmlFor="phone" className={styles.label}>Phone (Optional)</label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+1 (212) 555-0100"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="subject" className={styles.label}>Inquiry Type</label>
                        <select
                          id="subject"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className={styles.select}
                        >
                          <option value="">Select Option</option>
                          <option value="acquisition">Property Acquisition</option>
                          <option value="listing">Listing an Asset</option>
                          <option value="offmarket">Access Off-Market Collection</option>
                          <option value="press">Press & Media</option>
                        </select>
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="msg" className={styles.label}>Message Details</label>
                      <textarea
                        id="msg"
                        required
                        rows="4"
                        placeholder="Detail your request, timeline, or preferred estates..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={styles.textarea}
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`${styles.submitBtn} gold-gradient-btn`}
                    >
                      {isSubmitting ? (
                        <span>Transmitting Securely...</span>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Transmit Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Accordion Section */}
        <section className={`${styles.faqSection} container`}>
          <div className="text-center" style={{ marginBottom: '48px', textAlign: 'center' }}>
            <span className={styles.sectionTag}>Assistance</span>
            <h2 className={styles.sectionTitle}>Frequently Asked</h2>
          </div>

          <div className={styles.faqList}>
            {faqData.map((faq, i) => (
              <div 
                key={i} 
                className={`${styles.faqItem} ${activeFaq === i ? styles.faqActive : ""} glass`}
                onClick={() => toggleFaq(i)}
              >
                <div className={styles.faqHeader}>
                  <h3>{faq.q}</h3>
                  <ChevronDown className={styles.faqArrow} size={20} />
                </div>
                <div className={styles.faqContent}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
