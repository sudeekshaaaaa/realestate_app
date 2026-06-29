"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, Grid, RotateCcw } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import PropertyCard from "@/components/PropertyCard/PropertyCard";
import SearchBar from "@/components/SearchBar/SearchBar";
import { properties } from "@/data/properties";
import styles from "./properties.module.css";

function PropertiesListContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search parameters from URL
  const urlLocation = searchParams.get("location") || "";
  const urlType = searchParams.get("type") || "";
  const urlPriceRange = searchParams.get("priceRange") || "";

  // Local filter states (pre-populated by URL)
  const [filterLocation, setFilterLocation] = useState(urlLocation);
  const [filterType, setFilterType] = useState(urlType);
  const [filterPriceRange, setFilterPriceRange] = useState(urlPriceRange);
  const [sortBy, setSortBy] = useState("default");

  // Sync state if URL changes
  useEffect(() => {
    setFilterLocation(urlLocation);
    setFilterType(urlType);
    setFilterPriceRange(urlPriceRange);
  }, [urlLocation, urlType, urlPriceRange]);

  // Handle Search Submission (updates URL)
  const handleSearchSubmit = ({ location, type, priceRange }) => {
    const query = new URLSearchParams();
    if (location) query.set("location", location);
    if (type) query.set("type", type);
    if (priceRange) query.set("priceRange", priceRange);
    
    router.push(`/properties?${query.toString()}`);
  };

  // Reset all filters
  const handleResetFilters = () => {
    router.push("/properties");
  };

  // Filter listings based on criteria
  const filteredProperties = properties.filter((property) => {
    // 1. Location match (case-insensitive substring)
    if (urlLocation && !property.location.toLowerCase().includes(urlLocation.toLowerCase())) {
      return false;
    }

    // 2. Type match
    if (urlType && property.type !== urlType) {
      return false;
    }

    // 3. Price range match
    if (urlPriceRange) {
      if (urlPriceRange === "under-10m" && property.price >= 10000000) {
        return false;
      }
      if (urlPriceRange === "10m-20m" && (property.price < 10000000 || property.price > 20000000)) {
        return false;
      }
      if (urlPriceRange === "over-20m" && property.price <= 20000000) {
        return false;
      }
    }

    return true;
  });

  // Sort listings
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "sqft-desc") {
      return b.sqft - a.sqft;
    }
    return 0; // default order
  });

  return (
    <div className={styles.mainContent}>
      {/* Search Header Banner */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className={styles.tagline}>AURA Collection</span>
          <h1 className={styles.title}>Luxury Portfolio</h1>
          <p className={styles.subtitle}>
            Explore our curated catalog of elite residences, modern villas, and panoramic penthouses.
          </p>

          <div className={styles.searchBarWrapper}>
            <SearchBar 
              onSearch={handleSearchSubmit} 
              initialValues={{ location: filterLocation, type: filterType, priceRange: filterPriceRange }}
            />
          </div>
        </div>
      </section>

      {/* Grid and Sidebar Filters */}
      <section className={styles.portfolioSection}>
        <div className="container">
          {/* Controls Bar */}
          <div className={`${styles.controlsBar} glass`}>
            <div className={styles.resultsCount}>
              <Grid size={18} className={styles.controlIcon} />
              <span>Showing <strong>{sortedProperties.length}</strong> of {properties.length} Estates</span>
            </div>

            <div className={styles.sortWrapper}>
              <SlidersHorizontal size={16} className={styles.controlIcon} />
              <label htmlFor="sort" className={styles.sortLabel}>Sort By</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="default">Default Listings</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="sqft-desc">Size: Largest Sq Ft</option>
              </select>
            </div>
          </div>

          {/* Listings Grid */}
          {sortedProperties.length > 0 ? (
            <div className="properties-grid animate-fade-in-up">
              {sortedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className={`${styles.noResults} glass`}>
              <RotateCcw size={40} className={styles.noResultsIcon} />
              <h3>No Estates Match Your Criteria</h3>
              <p>Try broadening your location search, changing property types, or resetting filters.</p>
              <button onClick={handleResetFilters} className="gold-gradient-btn" style={{ padding: '12px 24px', borderRadius: '4px', marginTop: '16px' }}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function PropertiesListingPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#060b16', color: '#ffffff' }}>
          <div style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', letterSpacing: '0.1em' }}>Loading Aura Portfolio...</div>
        </div>
      }>
        <PropertiesListContent />
      </Suspense>
      <Footer />
    </>
  );
}
