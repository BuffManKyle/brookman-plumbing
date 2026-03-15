"use client";

import { useEffect, useRef } from "react";

interface ServiceAreaMapProps {
  height?: number;
  mobileHeight?: number;
  zoom?: number;
  centerLat?: number;
  centerLng?: number;
  cityName?: string;
}

export function ServiceAreaMap({
  height = 380,
  mobileHeight = 260,
  zoom = 10,
  centerLat = 38.96,
  centerLng = -76.55,
  cityName,
}: ServiceAreaMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mapInstanceRef.current) return;
    if (!mapRef.current) return;

    // Dynamic import Leaflet to prevent SSR issues
    import("leaflet").then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      // Fix default icon paths for Next.js
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRef.current!, {
        center: [centerLat, centerLng],
        zoom,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      mapInstanceRef.current = map;

      // OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(map);

      // Custom navy/gold marker icon
      const customIcon = L.divIcon({
        html: `
          <div style="
            width: 28px;
            height: 36px;
            background: #1B2F5E;
            border: 3px solid #D4961A;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 2px 8px rgba(0,0,0,0.4);
          "></div>
        `,
        className: "",
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36],
      });

      // Home base marker
      const markerLat = cityName ? centerLat : 38.9373;
      const markerLng = cityName ? centerLng : -76.5536;
      const markerLabel = cityName
        ? `Brookman Plumbing — ${cityName}, MD`
        : "Brookman Plumbing — Edgewater, MD";

      L.marker([markerLat, markerLng], { icon: customIcon })
        .addTo(map)
        .bindPopup(markerLabel);

      // Load GeoJSON overlay (county polygon) — only on full map
      if (!cityName) {
        fetch("/data/anne-arundel-county.geojson")
          .then((r) => r.json())
          .then((data) => {
            L.geoJSON(data, {
              style: {
                fillColor: "#1B2F5E",
                fillOpacity: 0.18,
                color: "#1B2F5E",
                weight: 2,
                opacity: 0.6,
              },
            }).addTo(map);
          })
          .catch(() => {
            // GeoJSON failed to load — map still functional without overlay
          });
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapInstanceRef.current as any).remove();
        mapInstanceRef.current = null;
      }
    };
  }, [centerLat, centerLng, zoom, cityName]);

  return (
    <div
      ref={mapRef}
      aria-label={`Service area map for Brookman Plumbing${cityName ? ` — ${cityName}` : ""}`}
      role="application"
      style={{
        height: `${height}px`,
        width: "100%",
      }}
      className={`sm:h-[${height}px]`}
    />
  );
}
