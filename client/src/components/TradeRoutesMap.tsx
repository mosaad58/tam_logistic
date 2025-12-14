import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TradeRoutesMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: 25.0, lng: 45.0 }, // Centered between Egypt, UAE, and China
      zoom: 3,
      styles: [
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#e9e9e9" }, { lightness: 17 }],
        },
        {
          featureType: "landscape",
          elementType: "geometry",
          stylers: [{ color: "#f5f5f5" }, { lightness: 20 }],
        },
        {
          featureType: "road.highway",
          elementType: "geometry.fill",
          stylers: [{ color: "#ffffff" }, { lightness: 17 }],
        },
        {
          featureType: "road.highway",
          elementType: "geometry.stroke",
          stylers: [{ color: "#ffffff" }, { lightness: 29 }, { weight: 0.2 }],
        },
        {
          featureType: "road.arterial",
          elementType: "geometry",
          stylers: [{ color: "#ffffff" }, { lightness: 18 }],
        },
        {
          featureType: "road.local",
          elementType: "geometry",
          stylers: [{ color: "#ffffff" }, { lightness: 16 }],
        },
        {
          featureType: "poi",
          elementType: "geometry",
          stylers: [{ color: "#f5f5f5" }, { lightness: 21 }],
        },
        {
          featureType: "poi.park",
          elementType: "geometry",
          stylers: [{ color: "#dedede" }, { lightness: 21 }],
        },
        {
          elementType: "labels.text.stroke",
          stylers: [{ visibility: "on" }, { color: "#ffffff" }, { lightness: 16 }],
        },
        {
          elementType: "labels.text.fill",
          stylers: [{ saturation: 36 }, { color: "#333333" }, { lightness: 40 }],
        },
        {
          elementType: "labels.icon",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "transit",
          elementType: "geometry",
          stylers: [{ color: "#f2f2f2" }, { lightness: 19 }],
        },
        {
          featureType: "administrative",
          elementType: "geometry.fill",
          stylers: [{ color: "#fefefe" }, { lightness: 20 }],
        },
        {
          featureType: "administrative",
          elementType: "geometry.stroke",
          stylers: [{ color: "#fefefe" }, { lightness: 17 }, { weight: 1.2 }],
        },
      ],
    });

    const locations = [
      { name: "Egypt (HQ)", lat: 30.0444, lng: 31.2357 },
      { name: "UAE", lat: 25.2048, lng: 55.2708 },
      { name: "China", lat: 35.8617, lng: 104.1954 },
      { name: "Turkey", lat: 38.9637, lng: 35.2433 },
      { name: "Saudi Arabia", lat: 23.8859, lng: 45.0792 },
    ];

    // Add markers
    locations.forEach((loc) => {
      new window.google.maps.Marker({
        position: { lat: loc.lat, lng: loc.lng },
        map: map,
        title: loc.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#FF4500", // Safety Orange
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: "#FFFFFF",
        },
      });
    });

    // Draw trade routes (Geodesic lines)
    const egypt = { lat: 30.0444, lng: 31.2357 };
    const routes = [
      { to: { lat: 25.2048, lng: 55.2708 }, color: "#003366" }, // UAE
      { to: { lat: 35.8617, lng: 104.1954 }, color: "#003366" }, // China
      { to: { lat: 38.9637, lng: 35.2433 }, color: "#003366" }, // Turkey
      { to: { lat: 23.8859, lng: 45.0792 }, color: "#003366" }, // KSA
    ];

    routes.forEach((route) => {
      const line = new window.google.maps.Polyline({
        path: [egypt, route.to],
        geodesic: true,
        strokeColor: route.color,
        strokeOpacity: 0.6,
        strokeWeight: 2,
        icons: [{
          icon: { path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW },
          offset: '100%',
          repeat: '200px'
        }],
        map: map,
      });
    });

  }, [t]);

  return <div ref={mapRef} className="w-full h-[400px] rounded-lg shadow-md" />;
}
