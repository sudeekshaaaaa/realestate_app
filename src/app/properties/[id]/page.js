"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, BedDouble, Bath, Maximize, Calendar, Car, MapPin, Share2, Heart, CheckCircle2, Send } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import PropertyCard from "@/components/PropertyCard/PropertyCard";
import { properties } from "@/data/properties";
import styles from "./detail.module.css";

export default function PropertyDetailPage({ params }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = resolvedParams.id;
  
  // Find property by ID
  const property = properties.find((p) => p.id === propertyId);

  // States
  const [isFavorite, setIsFavorite] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("I am interested in scheduling a private viewing of this property.");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  if (!property) {
    return (
      <>
        <Navbar />
        <div className={styles.notFoundContainer}>
          <div className={`${styles.notFoundBox} glass container`}>
            <h2>Estate Not Found</h2>
            <p>The luxury property you are looking for does not exist in our current portfolio.</p>
            <Link href="/properties" className="gold-gradient-btn" style={{ padding: '12px 24px', borderRadius: '4px', marginTop: '16px', display: 'inline-block' }}>
              Return to Portfolio
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Format Price
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(price);
  };

  // Submit Consultation Form
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setContactName("");
      setContactEmail("");
    }, 1500);
  };

  // Get similar properties (same type or location, excluding current one)
  const similarProperties = properties
    .filter((p) => p.id !== property.id)
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* Back Link */}
        <div className={`${styles.backBar} container`}>
          <Link href="/properties" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Hero Gallery Section */}
        <section className={`${styles.gallerySection} container`}>
          <div className={styles.mainImageWrapper}>
            <Image
              src={property.image}
              alt={property.title}
              fill
              priority
              className={styles.mainImage}
            />
            <div className={styles.imageOverlay}></div>
            
            <div className={styles.galleryActions}>
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className={`${styles.galleryBtn} ${isFavorite ? styles.favorited : ""}`}
                aria-label="Add to favorites"
              >
                <Heart size={18} fill={isFavorite ? "#d4a853" : "none"} />
              </button>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }}
                className={styles.galleryBtn}
                aria-label="Share property"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Property Info Content */}
        <section className={`${styles.contentSection} container`}>
          <div className={styles.gridContainer}>
            {/* Left Column - Details */}
            <div className={styles.detailsCol}>
              <div className={styles.headerInfo}>
                <span className={styles.propertyType}>{property.type}</span>
                <h1 className={styles.propertyTitle}>{property.title}</h1>
                <div className={styles.propertyLocation}>
                  <MapPin size={16} className={styles.locIcon} />
                  <span>{property.address}</span>
                </div>
                <div className={styles.propertyPrice}>
                  {formatPrice(property.price)}
                </div>
              </div>

              <div className={styles.divider}></div>

              {/* Key Specs Grid */}
              <div className={styles.specsGrid}>
                <div className={`${styles.specCard} glass`}>
                  <BedDouble size={20} className={styles.specIcon} />
                  <span className={styles.specVal}>{property.bedrooms}</span>
                  <span className={styles.specLabel}>Bedrooms</span>
                </div>
                <div className={`${styles.specCard} glass`}>
                  <Bath size={20} className={styles.specIcon} />
                  <span className={styles.specVal}>{property.bathrooms}</span>
                  <span className={styles.specLabel}>Bathrooms</span>
                </div>
                <div className={`${styles.specCard} glass`}>
                  <Maximize size={20} className={styles.specIcon} />
                  <span className={styles.specVal}>{property.sqft.toLocaleString()}</span>
                  <span className={styles.specLabel}>Square Feet</span>
                </div>
                <div className={`${styles.specCard} glass`}>
                  <Calendar size={20} className={styles.specIcon} />
                  <span className={styles.specVal}>{property.yearBuilt}</span>
                  <span className={styles.specLabel}>Year Built</span>
                </div>
                <div className={`${styles.specCard} glass`}>
                  <Car size={20} className={styles.specIcon} />
                  <span className={styles.specVal}>{property.garage}</span>
                  <span className={styles.specLabel}>Garage</span>
                </div>
              </div>

              <div className={styles.divider}></div>

              {/* Description */}
              <div className={styles.descriptionSection}>
                <h2 className={styles.sectionTitle}>Overview</h2>
                <p className={styles.descriptionText}>{property.description}</p>
              </div>

              <div className={styles.divider}></div>

              {/* Features & Amenities */}
              <div className={styles.featuresSection}>
                <h2 className={styles.sectionTitle}>Amenities & Features</h2>
                <div className={styles.featuresGrid}>
                  {property.features.map((feature, i) => (
                    <div key={i} className={styles.featureItem}>
                      <CheckCircle2 size={18} className={styles.featureIcon} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Agent & Inquiry Form */}
            <div className={styles.sidebarCol}>
              <div className={`${styles.sidebarCard} glass`}>
                <h3 className={styles.sidebarTitle}>Private Concierge</h3>
                
                {/* Agent Profile */}
                <div className={styles.agentBox}>
                  <div className={styles.agentAvatar}>
                    <Image
                      src={property.agent.image}
                      alt={property.agent.name}
                      width={64}
                      height={64}
                      className={styles.agentImg}
                    />
                  </div>
                  <div className={styles.agentMeta}>
                    <h4 className={styles.agentName}>{property.agent.name}</h4>
                    <span className={styles.agentTitle}>{property.agent.title}</span>
                  </div>
                </div>

                <div className={styles.agentContact}>
                  <p><strong>Tel:</strong> {property.agent.phone}</p>
                  <p><strong>Email:</strong> {property.agent.email}</p>
                </div>

                <div className={styles.cardDivider}></div>

                {/* Inquiry Form */}
                <h4 className={styles.inquiryTitle}>Request Private Tour</h4>
                
                {formSubmitted ? (
                  <div className={styles.successMessage}>
                    <CheckCircle2 size={32} className={styles.successIcon} />
                    <h5>Inquiry Received</h5>
                    <p>Marcus Vance will reach out to you within 2 hours to coordinate a private appointment.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                      <label htmlFor="client-name" className={styles.formLabel}>Your Name</label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className={styles.formInput}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="client-email" className={styles.formLabel}>Your Email</label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className={styles.formInput}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="client-msg" className={styles.formLabel}>Message</label>
                      <textarea
                        id="client-msg"
                        rows="3"
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className={styles.formTextarea}
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`${styles.submitBtn} gold-gradient-btn`}
                    >
                      {isSubmitting ? (
                        <span>Sending Request...</span>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Request Private Viewing</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Similar Listings */}
        <section className={`${styles.similarSection} container`}>
          <h2 className={styles.similarTitle}>Similar Estates</h2>
          <div className="properties-grid">
            {similarProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
