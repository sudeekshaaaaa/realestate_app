"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Gem, Headphones, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import PropertyCard from "@/components/PropertyCard/PropertyCard";
import SearchBar from "@/components/SearchBar/SearchBar";
import TestimonialCard from "@/components/TestimonialCard/TestimonialCard";
import StatCounter from "@/components/StatCounter/StatCounter";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();

  const handleSearch = (searchParams) => {
    const query = new URLSearchParams();
    if (searchParams.location) query.set("location", searchParams.location);
    if (searchParams.type) query.set("type", searchParams.type);
    if (searchParams.priceRange) query.set("priceRange", searchParams.priceRange);
    
    router.push(`/properties?${query.toString()}`);
  };

  // Get first 3 featured properties
  const featuredProperties = properties.slice(0, 3);

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/images/hero.png"
            alt="Luxury mansion background"
            fill
            priority
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay}></div>
        </div>
        
        <div className={`${styles.heroContent} container`}>
          <div className={`${styles.heroTextWrapper} animate-fade-in-up`}>
            <span className={styles.heroTag}>Exquisite Real Estate</span>
            <h1 className={styles.heroTitle}>
              Architectural Masterpieces <br />
              <span className="gold-gradient-text">Tailored For Elite Living</span>
            </h1>
            <p className={styles.heroSubtitle}>
              We connect visionary architecture with those who appreciate refined craftsmanship, total privacy, and timeless luxury.
            </p>
          </div>
          
          <div className={`${styles.searchWrapper} animate-fade-in`}>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionTag}>Curated Listings</span>
              <h2 className={styles.sectionTitle}>Featured Properties</h2>
            </div>
            <Link href="/properties" className={styles.viewAllLink}>
              <span>Explore All Listings</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="properties-grid">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`${styles.statsSection} glass`}>
        <div className={`${styles.statsContainer} container`}>
          <StatCounter end={1200} suffix="+" label="Properties Listed" />
          <div className={styles.verticalDivider}></div>
          <StatCounter end={850} suffix="+" label="Happy Clients" />
          <div className={styles.verticalDivider}></div>
          <StatCounter end={15} suffix="+" label="Years of Trust" />
          <div className={styles.verticalDivider}></div>
          <StatCounter end={40} suffix="+" label="Awards Won" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whySection}>
        <div className="container">
          <div className={`${styles.centerHeader} text-center`}>
            <span className={styles.sectionTag}>Why AURA</span>
            <h2 className={styles.sectionTitle}>Refining Luxury Real Estate</h2>
            <p className={styles.sectionDesc}>
              Our concierge-first approach guarantees an elite real estate experience designed around absolute convenience and discretion.
            </p>
          </div>

          <div className={styles.whyGrid}>
            <div className={`${styles.whyCard} glass`}>
              <div className={styles.whyIconWrapper}>
                <ShieldCheck size={28} />
              </div>
              <h3 className={styles.whyCardTitle}>Total Discretion</h3>
              <p className={styles.whyCardDesc}>
                We handle transactions with high privacy protocols. Your security and peace of mind are our absolute top priority.
              </p>
            </div>

            <div className={`${styles.whyCard} glass`}>
              <div className={styles.whyIconWrapper}>
                <Gem size={28} />
              </div>
              <h3 className={styles.whyCardTitle}>Curated Collections</h3>
              <p className={styles.whyCardDesc}>
                Every listing in our catalog goes through visual, structural, and legal scrutiny to match elite living expectations.
              </p>
            </div>

            <div className={`${styles.whyCard} glass`}>
              <div className={styles.whyIconWrapper}>
                <Headphones size={28} />
              </div>
              <h3 className={styles.whyCardTitle}>Concierge Service</h3>
              <p className={styles.whyCardDesc}>
                From first viewing to keys handover, our dedicated luxury real estate partners are available to guide you at every milestone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialSection}>
        <div className="container">
          <div className={styles.centerHeader}>
            <span className={styles.sectionTag}>Accolades</span>
            <h2 className={styles.sectionTitle}>From Our Distinguished Clients</h2>
          </div>

          <div className={styles.testimonialGrid}>
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={`${styles.ctaContainer} container glass`}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Find Your Sanctuary</h2>
            <p className={styles.ctaDesc}>
              Ready to take the next step? Our concierge team is standing by to schedule a private tour or walk you through off-market offerings.
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/contact" className="gold-gradient-btn" style={{ padding: '14px 28px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Book a Private Tour <ArrowRight size={18} />
              </Link>
              <Link href="/properties" className="outline-btn" style={{ padding: '14px 28px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center' }}>
                Browse Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
