"use client";

import { useState } from "react";
import { Search, MapPin, Home, DollarSign } from "lucide-react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ onSearch, initialValues = {} }) {
  const [location, setLocation] = useState(initialValues.location || "");
  const [type, setType] = useState(initialValues.type || "");
  const [priceRange, setPriceRange] = useState(initialValues.priceRange || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ location, type, priceRange });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${styles.searchBar} glass`}>
      <div className={styles.inputGroup}>
        <div className={styles.iconWrapper}>
          <MapPin size={18} className={styles.icon} />
        </div>
        <div className={styles.inputWrapper}>
          <label htmlFor="location" className={styles.label}>Location</label>
          <input
            id="location"
            type="text"
            placeholder="Where are you looking?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.inputGroup}>
        <div className={styles.iconWrapper}>
          <Home size={18} className={styles.icon} />
        </div>
        <div className={styles.inputWrapper}>
          <label htmlFor="type" className={styles.label}>Property Type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={styles.select}
          >
            <option value="">All Types</option>
            <option value="Mansion">Mansion</option>
            <option value="Villa">Villa</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Chalet">Chalet</option>
          </select>
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.inputGroup}>
        <div className={styles.iconWrapper}>
          <DollarSign size={18} className={styles.icon} />
        </div>
        <div className={styles.inputWrapper}>
          <label htmlFor="price" className={styles.label}>Price Range</label>
          <select
            id="price"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className={styles.select}
          >
            <option value="">Any Price</option>
            <option value="under-10m">Under $10,000,000</option>
            <option value="10m-20m">$10,000,000 - $20,000,000</option>
            <option value="over-20m">Over $20,000,000</option>
          </select>
        </div>
      </div>

      <button type="submit" className={`${styles.searchBtn} gold-gradient-btn`}>
        <Search size={18} />
        <span>Search</span>
      </button>
    </form>
  );
}
