"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Quote, Award, Shield, Key } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StatCounter from "@/components/StatCounter/StatCounter";
import styles from "./about.module.css";

export default function AboutPage() {
  const team = [
    {
      name: "Marcus Vance",
      role: "Senior Luxury Partner",
      desc: "14+ years of real estate management, handling prime properties in NY & LA.",
      image: "/images/team/agent1.png"
    },
    {
      name: "Sophia Sterling",
      role: "Director of Coastal Estates",
      desc: "Specialist in beach estates and coastal luxury architectural acquisitions.",
      image: "/images/team/agent1.png"
    },
    {
      name: "Christian Thorne",
      role: "Managing Director & Founder",
      desc: "Former private wealth advisor specializing in asset diversification through estates.",
      image: "/images/team/agent1.png"
    },
    {
      name: "Elena Rostova",
      role: "Head of Concierge Operations",
      desc: "Curator of client guest relations, scheduling private tours and security protocols.",
      image: "/images/team/agent1.png"
    }
  ];

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className="container">
            <span className={styles.tagline}>AURA Legacy</span>
            <h1 className={styles.title}>Redefining Luxury</h1>
            <p className={styles.subtitle}>
              Our mission is to assist select clients in acquiring architectural masterpieces that represent a standard of premium living.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className={`${styles.storySection} container`}>
          <div className={styles.storyGrid}>
            <div className={styles.storyTextCol}>
              <span className={styles.sectionTag}>Our Narrative</span>
              <h2 className={styles.sectionTitle}>The Heritage of AURA</h2>
              <p className={styles.storyPara}>
                Established in 2012, AURA Estates began with a single vision: to elevate real estate from simple transactions to a tailored, architectural advisory service. We realized that true luxury is not just defined by price, but by structural aesthetic, design narrative, and absolute discretion.
              </p>
              <p className={styles.storyPara}>
                Over the past decade, we have quietly built a network of off-market properties, matching distinguished families, art curators, and executives with homes that are works of art. We operate on a foundation of absolute privacy, exceptional design standards, and premium service.
              </p>
            </div>
            
            <div className={styles.storyImgCol}>
              <div className={styles.imageFrame}>
                <Image
                  src="/images/hero.png"
                  alt="AURA architecture showcase"
                  fill
                  className={styles.storyImg}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className={styles.valuesSection}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '60px' }}>
              <span className={styles.sectionTag}>Principles</span>
              <h2 className={styles.sectionTitle} style={{ textAlign: 'center' }}>Our Core Pillars</h2>
            </div>

            <div className={styles.valuesGrid}>
              <div className={`${styles.valueCard} glass`}>
                <div className={styles.valueIconWrapper}>
                  <Shield size={24} />
                </div>
                <h3>Discretion</h3>
                <p>We work with VIP protocols, ensuring client documents and transactions are completely protected.</p>
              </div>

              <div className={`${styles.valueCard} glass`}>
                <div className={styles.valueIconWrapper}>
                  <Award size={24} />
                </div>
                <h3>Curation</h3>
                <p>We do not list average homes. Every residence in our catalog goes through an strict aesthetic evaluation.</p>
              </div>

              <div className={`${styles.valueCard} glass`}>
                <div className={styles.valueIconWrapper}>
                  <Key size={24} />
                </div>
                <h3>Convenience</h3>
                <p>Our concierge handles travel arrangements, private security, and legal counsel for client ease.</p>
              </div>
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

        {/* Team Section */}
        <section className={`${styles.teamSection} container`}>
          <div className="text-center" style={{ marginBottom: '60px', textAlign: 'center' }}>
            <span className={styles.sectionTag}>Connoisseurs</span>
            <h2 className={styles.sectionTitle}>Meet the Partners</h2>
            <p className={styles.sectionDesc} style={{ margin: '16px auto 0 auto', maxWidth: '600px' }}>
              Our partners represent the finest minds in luxury real estate, design, and wealth advisory.
            </p>
          </div>

          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={i} className={`${styles.teamCard} glass`}>
                <div className={styles.teamAvatarWrapper}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className={styles.teamAvatar}
                  />
                </div>
                <div className={styles.teamInfo}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <span className={styles.teamRole}>{member.role}</span>
                  <div className={styles.teamDivider}></div>
                  <p className={styles.teamDesc}>{member.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className={styles.ctaSection}>
          <div className={`${styles.ctaContainer} container glass`}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Schedule an Appointment</h2>
              <p className={styles.ctaDesc}>
                Whether buying or listing a luxury asset, our team is ready to deliver an exceptional experience.
              </p>
              <Link href="/contact" className="gold-gradient-btn" style={{ padding: '14px 28px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Contact Private Concierge <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
