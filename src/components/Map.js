import React, { useRef, useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const sites = [
  {
    region: "North East",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Arts & Entertainment Virtual Academy",
    gradeLevel: "High School",
    primaryContactName: "Isabel Perez",
    primaryContactEmail: "iperez1@lausd.net",
    primaryContactPhone: null,
    alternateContactName: null,
    alternateContactEmail: null,
    coordinates: null,
    latitude: null,
    longitude: null,
    address: null,
  },
  {
    region: "North East",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "STEAM Virtual Academy",
    gradeLevel: "High School",
    primaryContactName: "Michelle Farahzad",
    primaryContactEmail: "michelle.farahzad@lausd.net",
    primaryContactPhone: "(951) 551-0695",
    alternateContactName: null,
    alternateContactEmail: null,
    coordinates: null,
    latitude: null,
    longitude: null,
    address: null,
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Bishop Mora Salesian High School",
    gradeLevel: "High School",
    primaryContactName: "Thomas Jackson",
    primaryContactEmail: "tjackson@mustangsla.org",
    primaryContactPhone: null,
    alternateContactName: "Robert Burke",
    alternateContactEmail: "robertburke@mustangsla.org",
    coordinates: "34.033062,-118.216062",
    latitude: 34.033062,
    longitude: -118.216062,
    address: "960 S Soto St, Los Angeles 90023",
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Cantwell-Sacred Heart of Mary High School",
    gradeLevel: "High School",
    primaryContactName: "Christine Shaw",
    primaryContactEmail: "cshaw@cshm.org",
    primaryContactPhone: null,
    alternateContactName: "Patrick Crespo",
    alternateContactEmail: "pcrespo@cshm.org",
    coordinates: "34.017437,-118.130188",
    latitude: 34.017437,
    longitude: -118.130188,
    address: "329 N Garfield Ave, Montebello 90640",
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Cathedral High School",
    gradeLevel: "High School",
    primaryContactName: "Sulema Modesto",
    primaryContactEmail: "smodesto@cathedralhighschool.org",
    primaryContactPhone: null,
    alternateContactName: null,
    alternateContactEmail: null,
    coordinates: "34.069563,-118.234813",
    latitude: 34.069563,
    longitude: -118.234813,
    address: "1253 Bishops Rd, Los Angeles, CA 90012",
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Our Lady of Lourdes School",
    gradeLevel: "Middle School",
    primaryContactName: "Veronica Carrillo",
    primaryContactEmail: "vcarrillo@la-ourladyoflourdes.net",
    primaryContactPhone: "(323) 304-9366",
    alternateContactName: null,
    alternateContactEmail: null,
    coordinates: "34.032938,-118.185938",
    latitude: 34.032938,
    longitude: -118.185938,
    address: "315 S Eastman Ave, Los Angeles, CA 90063",
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Ramona Convent Secondary School",
    gradeLevel: "High School",
    primaryContactName: "Maria Gomez",
    primaryContactEmail: "mgomez@ramonaconvent.org",
    primaryContactPhone: "(626) 282-4151 Ext. 134",
    alternateContactName: "Vianney Vasquez",
    alternateContactEmail: "vvasquez@ramonaconvent.org",
    coordinates: "34.073188,-118.139938",
    latitude: 34.073188,
    longitude: -118.139938,
    address: "1701 W Ramona Rd, Alhambra, CA 91803",
  },
  {
    region: "Parochial",
    liaisonFirstName: "Sergio",
    liaisonLastName: "Guerrero",
    schoolName: "Sacred Heart High School",
    gradeLevel: "High School",
    primaryContactName: "Luz Vivas",
    primaryContactEmail: "luz.vivas@shhsla.org",
    primaryContactPhone: "(323) 397-1710",
    alternateContactName: null,
    alternateContactEmail: null,
    coordinates: "34.069812,-118.211938",
    latitude: 34.069812,
    longitude: -118.211938,
    address: "2111 Griffin Ave, Los Angeles, CA 90031",
  },
];

function Map() {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (map.current || !mapContainer.current) {
      return;
    }

    // Filter out virtual sites since they wont exist in the map
    const validPoints = sites
      .filter((point) => point.coordinates)
      .map((point) => ({
        longitude: point.longitude,
        latitude: point.latitude,
        name: point.schoolName,
        address: point.address,
        region: point.region,
      }));

    if (validPoints.length === 0) {
      return;
    }

    // Map Settings

    // Center coordinates
    const centerLongitude =
      validPoints.reduce((sum, point) => sum + point.longitude, 0) /
      validPoints.length;

    const centerLatitude =
      validPoints.reduce((sum, point) => sum + point.latitude, 0) /
      validPoints.length;

    // Initial render settings
    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      center: [centerLongitude, centerLatitude],
      zoom: 14,
      attributionControl: false,
    });

    // Map controls
    // map.current.addControl(new maplibregl.NavigationControl(), "top-right");

    // Add markers to map and pop up info
    validPoints.forEach((point) => {
      new maplibregl.Marker({ color: "#9F0712" })
        .setLngLat([point.longitude, point.latitude])
        .setPopup(
          new maplibregl.Popup().setHTML(`
            <div class="p-1">
              <h3 class="font-bold text-slate-800">${point.name}</h3>
              <p class="text-xs text-slate-600">${point.address}</p>
              <span class="text-[10px] font-semibold uppercase text-red-800">
                ${point.region}
              </span>
            </div>
          `),
        )
        .addTo(map.current);
    });

    // Free memory
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-4xl p-4">
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-lg">
        {/* Tailwind handles the height and width here */}
        <div ref={mapContainer} className="h-[500px] w-full" />
      </div>
      <p className="mt-2 text-sm italic text-slate-500">
        Showing {sites.filter((point) => point.coordinates).length} school
        locations.
      </p>
    </div>
  );
}

export default Map;
