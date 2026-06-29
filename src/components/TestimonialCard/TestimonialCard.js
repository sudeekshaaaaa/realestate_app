"use client";

import { Quote, Star } from "lucide-react";
import styles from "./TestimonialCard.module.css";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.quoteIconWrapper}>
        <Quote size={24} className={styles.quoteIcon} />
      </div>

      <div className={styles.rating}>
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={16} 
            fill={i < testimonial.rating ? "#d4a853" : "none"} 
            stroke={i < testimonial.rating ? "#d4a853" : "#718096"}
          />
        ))}
      </div>

      <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>

      <div className={styles.divider}></div>

      <div className={styles.clientInfo}>
        <div className={styles.avatar}>
          {testimonial.initials}
        </div>
        <div className={styles.meta}>
          <h4 className={styles.name}>{testimonial.name}</h4>
          <span className={styles.role}>{testimonial.role}</span>
        </div>
      </div>
    </div>
  );
}
