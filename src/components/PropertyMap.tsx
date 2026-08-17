import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Property } from '../types';
import L from 'leaflet';
import { Layers, MapPin, Maximize2, Bed, Bath, ArrowRight } from 'lucide-react';

interface PropertyMapProps {
  propertiesList?: Property[];
  height?: string;
}

export const PropertyMap: React.FC<PropertyMapProps> = ({ propertiesList, height = "h-[calc(100vh-140px)]" }) => {
  const { filteredProperties, openPropertyDetail, t } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  const [tileStyle, setTileStyle] = useState<'streets' | 'satellite'>('streets');

  const displayProperties = propertiesList || filteredProperties;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Default center on Miami or first property
    const defaultLat = displayProperties[0]?.location.lat || 25.7617;
    const defaultLng = displayProperties[0]?.location.lng || -80.1918;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [defaultLat, defaultLng],
        zoom: 11,
        zoomControl: false
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapInstanceRef.current = map;
      markersGroupRef.current = L.layerGroup().addTo(map);
    }

    const map = mapInstanceRef.current;

    // Tile Layer setup
    const tileUrl =
      tileStyle === 'streets'
        ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

    // Clear old layers
    map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap & Esri'
    }).addTo(map);

    // Update Markers
    if (markersGroupRef.current) {
      markersGroupRef.current.clearLayers();

      const bounds = L.latLngBounds([]);

      displayProperties.forEach(prop => {
        const { lat, lng } = prop.location;
        if (!lat || !lng) return;

        bounds.extend([lat, lng]);

        // Formatted Price Tag Marker Icon
        const formattedPrice =
          prop.price >= 1000000
            ? `$${(prop.price / 1000000).toFixed(1)}M`
            : `$${(prop.price / 1000).toFixed(0)}k`;

        const customHtml = `
          <div class="custom-map-marker bg-slate-900 hover:bg-blue-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-full shadow-xl border-2 border-white transition-all transform hover:scale-110 cursor-pointer flex items-center gap-1">
            <span>${formattedPrice}</span>
          </div>
        `;

        const customIcon = L.divIcon({
          html: customHtml,
          className: 'custom-div-icon',
          iconSize: [60, 30],
          iconAnchor: [30, 15]
        });

        const marker = L.marker([lat, lng], { icon: customIcon });

        // Popup Content Card
        const popupHtml = document.createElement('div');
        popupHtml.className = 'p-1 max-w-[220px] font-sans';
        popupHtml.innerHTML = `
          <div class="rounded-xl overflow-hidden mb-2 relative aspect-[16/10]">
            <img src="${prop.images[0]?.url || ''}" class="w-full h-full object-cover" />
            <span class="absolute top-1 left-1 bg-blue-600 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">${prop.listingType}</span>
          </div>
          <h4 class="font-extrabold text-xs text-slate-900 leading-tight mb-1 line-clamp-1">${prop.title}</h4>
          <p class="text-[11px] font-extrabold text-blue-600 mb-1">$${prop.price.toLocaleString()}${prop.listingType === 'rent' ? '/mo' : ''}</p>
          <div class="flex items-center gap-2 text-[10px] text-slate-500 font-bold mb-2">
            <span>${prop.bedrooms} beds</span> • <span>${prop.bathrooms} baths</span> • <span>${prop.sqft} sqft</span>
          </div>
          <button id="view-prop-${prop.id}" class="w-full py-1 bg-slate-900 text-white text-[11px] font-bold rounded-lg shadow">
            View Details
          </button>
        `;

        marker.bindPopup(popupHtml, { maxWidth: 240 });

        marker.on('popupopen', () => {
          const btn = document.getElementById(`view-prop-${prop.id}`);
          if (btn) {
            btn.onclick = () => openPropertyDetail(prop);
          }
        });

        markersGroupRef.current?.addLayer(marker);
      });

      if (displayProperties.length > 0 && bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
      }
    }
  }, [displayProperties, tileStyle, openPropertyDetail]);

  return (
    <div className={`relative w-full ${height} rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg`}>
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Layer Toggle Control */}
      <div className="absolute top-4 right-4 z-20 flex bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-1 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setTileStyle('streets')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            tileStyle === 'streets'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Street
        </button>
        <button
          onClick={() => setTileStyle('satellite')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            tileStyle === 'satellite'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Satellite
        </button>
      </div>

      {/* Counter Overlay */}
      <div className="absolute top-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg border border-white/10 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-blue-400" />
        <span>{displayProperties.length} Map Pins</span>
      </div>
    </div>
  );
};
