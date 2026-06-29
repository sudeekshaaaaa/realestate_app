"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, Maximize, Heart, MapPin } from "lucide-react";
import styles from "./PropertyCard.module.css";

export default function PropertyCard({ property }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div className={`${styles.card} glass`}>
      <Link href={`/properties/${property.id}`} className={styles.link}>
        {/* Card Header (Image + Badges) */}
        <div className={styles.imageWrapper}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
            priority={false}
          />
          <div className={styles.gradientOverlay}></div>

          {/* Badges */}
          {property.tag && (
            <span className={styles.tagBadge}>
              {property.tag}
            </span>
          )}

          {/* Favorite heart */}
          <button 
            onClick={handleFavoriteClick}
            className={`${styles.favoriteBtn} ${isFavorite ? styles.favorited : ""}`}
            aria-label="Add to favorites"
          >
            <Heart size={18} fill={isFavorite ? "#d4a853" : "none"} />
          </button>

          {/* Price badge */}
          <div className={styles.priceBadge}>
            {formatPrice(property.price)}
          </div>
        </div>

        {/* Card Body */}
        <div className={styles.content}>
          <span className={styles.type}>{property.type}</span>
          <h3 className={styles.title}>{property.title}</h3>
          
          <div className={styles.location}>
            <MapPin size={14} className={styles.locIcon} />
            <span>{property.location}</span>
          </div>

          <div className={styles.divider}></div>

          {/* Specs grid */}
          <div className={styles.specs}>
            <div className={styles.specItem}>
              <BedDouble size={16} className={styles.specIcon} />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className={styles.specItem}>
              <Bath size={16} className={styles.specIcon} />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className={styles.specItem}>
              <Maximize size={16} className={styles.specIcon} />
              <span>{property.sqft.toLocaleString()} Sq Ft</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
