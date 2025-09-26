import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BedDouble, 
  Bath, 
  Maximize, 
  ArrowLeft, 
  Phone, 
  Calendar, 
  MapPin,
  Loader,
  Building,
  Share2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Compass,
  Camera
} from "lucide-react";
import { Backendurl } from "../../App.jsx";
import ScheduleViewing from "./ScheduleViewing";

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSchedule, setShowSchedule] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [copySuccess, setCopySuccess] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [slideDirection, setSlideDirection] = useState(0);
   const [mapLoaded, setMapLoaded] = useState(false);
// ...existing code...
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${Backendurl}/api/products/single/${id}`);

        if (response.data.success) {
          const propertyData = response.data.property;
          setProperty({
            ...propertyData,
            amenities: parseAmenities(propertyData.amenities)
          });
          setError(null);
          
        } else {
          setError(response.data.message || "Failed to load property details.");
        }
      } catch (err) {
        console.error("Error fetching property details:", err);
        setError("Failed to load property details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  useEffect(() => {
    // Reset scroll position and active image when component mounts
    window.scrollTo(0, 0);
    setActiveImage(0);
  }, [id]);

 const parseAmenities = (amenities) => {
    try {
      const looksJsonArray = (s) =>
        typeof s === "string" && s.trim().startsWith("[") && s.trim().endsWith("]");

      // Already an array
      if (Array.isArray(amenities)) {
        // Some APIs store as ["[\"A\",\"B\"]"]
        if (amenities.length === 1 && looksJsonArray(amenities[0])) {
          return JSON.parse(amenities[0]);
        }
        return amenities.filter(Boolean);
      }

      // String: JSON or comma-separated
      if (typeof amenities === "string") {
        const t = amenities.trim();
        if (!t) return [];
        if (looksJsonArray(t)) return JSON.parse(t);
        return t
          .split(",")
          .map((s) => s.trim().replace(/^"|"$/g, ""))
          .filter(Boolean);
      }

      return [];
    } catch (error) {
      console.error("Error parsing amenities:", error, amenities);
      return [];
    }
  };

  const handleKeyNavigation = useCallback((e) => {
    if (!property?.image?.length) return;
    if (e.key === 'ArrowLeft') {
      setSlideDirection(-1);
      setActiveImage(prev => (prev === 0 ? property.image.length - 1 : prev - 1));
    } else if (e.key === 'ArrowRight') {
      setSlideDirection(1);
      setActiveImage(prev => (prev === property.image.length - 1 ? 0 : prev + 1));
    } else if (e.key === 'Escape') {
      if (showAllPhotos) setShowAllPhotos(false);
      if (showSchedule) setShowSchedule(false);
    }
  }, [property?.image?.length, showSchedule, showAllPhotos]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyNavigation);
    return () => window.removeEventListener('keydown', handleKeyNavigation);
  }, [handleKeyNavigation]);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: property.title,
          text: `Check out this ${property.type}: ${property.title}`,
          url: window.location.href
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Navigation Skeleton */}
          <div className="flex items-center justify-between mb-8">
            <div className="w-32 h-8 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="w-24 h-8 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
          
          {/* Main Content Skeleton */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Image Gallery Skeleton */}
            <div className="relative h-[500px] bg-gray-200 rounded-xl mb-8 animate-pulse">
              {/* Image Navigation Buttons */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 rounded-full"></div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 rounded-full"></div>
              
              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-black/20 rounded-full"></div>
            </div>
  
            {/* Content Skeleton */}
            <div className="p-8">
              {/* Title and Location */}
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-3 w-full max-w-md">
                  <div className="h-10 bg-gray-200 rounded-lg w-3/4 animate-pulse"></div>
                  <div className="h-6 bg-gray-200 rounded-lg w-1/2 animate-pulse"></div>
                </div>
                <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
              </div>
  
              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Price Box */}
                  <div className="h-28 bg-blue-50/50 rounded-lg animate-pulse"></div>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-24 bg-gray-100 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                  
                  {/* Contact */}
                  <div className="space-y-2">
                    <div className="h-7 bg-gray-200 rounded-lg w-1/3 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 rounded-lg w-1/2 animate-pulse"></div>
                  </div>
                  
                  {/* Button */}
                  <div className="h-12 bg-blue-200 rounded-lg animate-pulse"></div>
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  {/* Description */}
                  <div className="space-y-2">
                    <div className="h-7 bg-gray-200 rounded-lg w-1/3 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-full animate-pulse mt-2"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-4/5 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-full animate-pulse"></div>
                  </div>
                  
                  {/* Amenities */}
                  <div className="space-y-2">
                    <div className="h-7 bg-gray-200 rounded-lg w-1/3 animate-pulse"></div>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-6 bg-gray-200 rounded-lg animate-pulse"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map Location Skeleton */}
          <div className="mt-8 p-6 bg-blue-50/50 rounded-xl animate-pulse">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
              <div className="h-7 bg-gray-300 rounded-lg w-1/6"></div>
            </div>
            <div className="h-5 bg-gray-300 rounded-lg w-4/5 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded-lg w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Link
            to="/properties"
            className="text-blue-600 hover:underline flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50 pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <nav className="flex items-center justify-between mb-8">
          <Link
            to="/properties"
            className="inline-flex items-center text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Properties
          </Link>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
              hover:bg-gray-100 transition-colors relative"
          >
            {copySuccess ? (
              <span className="text-green-600">
                <Copy className="w-5 h-5" />
                Copied!
              </span>
            ) : (
              <>
                <Share2 className="w-5 h-5" />
                Share
              </>
            )}
          </button>
        </nav>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Image Gallery */}
          <div className="relative rounded-xl overflow-hidden mb-8">
            {/* Mobile: single image slider */}
            <div className="md:hidden relative h-[260px] sm:h-[320px]">
              <AnimatePresence custom={slideDirection} mode="wait">
                <motion.img
                  key={activeImage}
                  src={property.image[activeImage]}
                  alt={`${property.title} - photo ${activeImage + 1}`}
                  custom={slideDirection}
                  variants={{
                    enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 50) {
                      setSlideDirection(-1);
                      setActiveImage((prev) =>
                        prev === 0 ? property.image.length - 1 : prev - 1
                      );
                    } else if (info.offset.x < -50) {
                      setSlideDirection(1);
                      setActiveImage((prev) =>
                        prev === property.image.length - 1 ? 0 : prev + 1
                      );
                    }
                  }}
                  className="w-full h-full object-cover rounded-xl"
                />
              </AnimatePresence>

              {/* Mobile nav buttons */}
              {property.image.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setSlideDirection(-1);
                      setActiveImage((prev) =>
                        prev === 0 ? property.image.length - 1 : prev - 1
                      );
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-800" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSlideDirection(1);
                      setActiveImage((prev) =>
                        prev === property.image.length - 1 ? 0 : prev + 1
                      );
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-800" />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/20 px-2 py-1 rounded-full">
                    {property.image.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeImage ? "w-3 bg-white" : "w-1.5 bg-white/70"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Open lightbox */}
              <button
                type="button"
                onClick={() => setShowAllPhotos(true)}
                className="absolute top-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white shadow border border-gray-200 text-sm"
              >
                <Camera className="w-4 h-4" />
                All photos
              </button>
            </div>

            {/* Desktop/Tablet: 3-image layout (1 large 2 stacked on right) */}
            <div className="hidden md:grid grid-cols-3 grid-rows-2 gap-3 h-[360px] lg:h-[500px]">
              {/* Main image (spans 2 cols & 2 rows) */}
              <button
                type="button"
                onClick={() => { setActiveImage(0); setShowAllPhotos(true); }}
                className="relative group overflow-hidden rounded-lg col-span-2 row-span-2"
              >
                <motion.img
                  src={property.image[0]}
                  alt={`${property.title} - main`}
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Right top image */}
              {property.image[1] && (
                <button
                  type="button"
                  onClick={() => { setActiveImage(1); setShowAllPhotos(true); }}
                  className="relative group overflow-hidden rounded-lg"
                >
                  <motion.img
                    src={property.image[1]}
                    alt={`${property.title} - photo 2`}
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </button>
              )}

              {/* Right bottom image */}
              {property.image[2] && (
                <button
                  type="button"
                  onClick={() => { setActiveImage(2); setShowAllPhotos(true); }}
                  className="relative group overflow-hidden rounded-lg"
                >
                  <motion.img
                    src={property.image[2]}
                    alt={`${property.title} - photo 3`}
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </button>
              )}
            </div>

            {/* Show all photos button */}
            <button
              type="button"
              onClick={() => setShowAllPhotos(true)}
              className="absolute hidden md:flex bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 hover:bg-white shadow-lg border border-gray-200"
            >
              <Camera className="w-5 h-5" />
              Show all photos
            </button>
          </div>

          {/* Lightbox: all photos */}
          <AnimatePresence>
            {showAllPhotos && property?.image?.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm overflow-hidden p-4 sm:p-8"
                onClick={() => setShowAllPhotos(false)}
              >
                <div
                  className="relative mx-auto max-w-6xl h-full flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-4 text-white">
                    <h4 className="text-base sm:text-lg font-semibold truncate pr-4">
                      {property.title}
                    </h4>
                    <div className="flex items-center gap-3">
                      <span className="text-sm opacity-80">
                        {activeImage + 1} / {property.image.length}
                      </span>
                      <button
                        className="px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white text-gray-800"
                        onClick={() => setShowAllPhotos(false)}
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  {/* Slider */}
                  <LightboxSlider
                    images={property.image}
                    index={activeImage}
                    setIndex={(next, dir) => {
                      setSlideDirection(dir);
                      setActiveImage(next);
                    }}
                    direction={slideDirection}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2" />
                  {property.location}
                </div>
              </div>
              <button
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="bg-blue-50 rounded-lg p-6 mb-6">
                  <p className="text-3xl font-bold text-blue-600 mb-2">
                     {Number(property.price).toLocaleString('en-IN')} MAD
                  </p>
                  <p className="text-gray-600">
                    Available for {property.availability}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <BedDouble className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {property.beds} {property.beds > 1 ? 'Beds' : 'Bed'}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <Bath className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {property.baths} {property.baths > 1 ? 'Baths' : 'Bath'}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <Maximize className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">{property.sqft} sqft</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-4">Contact Details</h2>
                  <div className="flex items-center text-gray-600">
                    <Phone className="w-5 h-5 mr-2" />
                    {property.phone}
                  </div>
                </div>

                <button
                  onClick={() => setShowSchedule(true)}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg 
                    hover:bg-blue-700 transition-colors flex items-center 
                    justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule Viewing
                </button>
              </div>

              <div>
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-4">Description</h2>
                  <p className="text-gray-600 leading-relaxed">
                    {property.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {property.amenities.map((amenity, index) => (
                      <div 
                        key={index}
                        className="flex items-center text-gray-600"
                      >
                        <Building className="w-4 h-4 mr-2 text-blue-600" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Map Location */}
        <div className="mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden border border-blue-100 shadow-xl"
          >
            <div className="relative">
              {!mapLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-white/40 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-10 w-10 rounded-full bg-white/70 backdrop-blur shadow" />
                  </div>
                </div>
              )}

              {/* Taller map on mobile, wider on desktop */}
              <div className="relative aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9]">
                <iframe
                  title="Property location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(property.location || "")}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  onLoad={() => setMapLoaded(true)}
                />
              </div>

              {/* Decorative overlays */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 top-0 h-20 sm:h-24 bg-gradient-to-b from-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-black/15 to-transparent" />
                {/* soft glows for md+ */}
                <div className="hidden md:block absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="hidden md:block absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />
              </div>

              {/* Compact badge (mobile) / larger (md+) */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/90 backdrop-blur border border-white/60 shadow">
                  <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-800">Location</span>
                </div>
              </div>

              {/* Mobile bottom sheet (unchanged) */}
              <div className="absolute inset-x-2 sm:inset-x-4 bottom-2 sm:bottom-4 z-10 md:hidden">
                <div className="rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur border border-white/70 shadow p-3 sm:p-4">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-gray-500">Address</p>
                      <p className="font-medium text-gray-900 text-sm sm:text-base line-clamp-2">
                        {property.location}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(property.location || "")}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex justify-center items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
                    >
                      <MapPin className="w-4 h-4" />
                      Open Maps
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(property.location || "")}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex justify-center items-center gap-2 px-3 py-2 rounded-lg bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 transition text-sm font-semibold"
                    >
                      <Compass className="w-4 h-4" />
                      Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Creative md+ side panel + animated pin */}
              {/* animated pin near center */}
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <span className="relative flex">
                  <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-blue-500/40"></span>
                  <span className="relative inline-flex h-6 w-6 rounded-full bg-blue-600 shadow-lg ring-4 ring-white/60"></span>
                </span>
              </div>

              {/* right floating panel */}
              <div className="hidden md:block absolute top-1/2 right-6 -translate-y-1/2 z-10 w-[320px]">
                <div className="rounded-2xl bg-white/95 backdrop-blur border border-white/70 shadow-xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-0.5">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow">
                        <MapPin className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-gray-500">Address</p>
                      <p className="font-semibold text-gray-900 leading-snug line-clamp-3">
                        {property.location}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(property.location || "")}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex justify-center items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
                    >
                      <MapPin className="w-4 h-4" />
                      Open Maps
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(property.location || "")}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex justify-center items-center gap-2 px-3 py-2 rounded-lg bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 transition text-sm font-semibold"
                    >
                      <Compass className="w-4 h-4" />
                      Directions
                    </a>
                  </div>

                  {/* small helpers */}
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                      Live map
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                      Google
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Viewing Modal */}
        <AnimatePresence>
          {showSchedule && (
            <ScheduleViewing
              propertyId={property._id}
              onClose={() => setShowSchedule(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Lightweight slider component (inside same file)
const LightboxSlider = ({ images, index, setIndex, direction }) => {
  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 150 : -150, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -150 : 150, opacity: 0 })
  };

  const next = () => setIndex((index + 1) % images.length, 1);
  const prev = () => setIndex((index - 1 + images.length) % images.length, -1);

  return (
    <div className="relative flex-1 flex items-center justify-center">
      {/* Prev */}
      <button
        onClick={prev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/90 hover:bg-white shadow"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
      </button>

      {/* Image */}
      <div className="relative w-full h-full flex items-center justify-center">
        <AnimatePresence custom={direction} mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt={`photo ${index + 1}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 100) prev();
              else if (info.offset.x < -100) next();
            }}
            className="max-h-[82vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
          />
        </AnimatePresence>
      </div>

      {/* Next */}
      <button
        onClick={next}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/90 hover:bg-white shadow"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
      </button>
    </div>
  );
};

export default PropertyDetails;