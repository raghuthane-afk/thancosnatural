import { useEffect } from "react";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";

const containerStyle = { width: "100%", height: "100%" };
const GOOGLE_MAPS_API_KEY = "AIzaSyCHQaNtfVOdw54LgXxLnY4awrLZs4sNwj8";

const MapSection = ({
  mapRef,
  setMapRef,
  locations,
  selectedStore,
  setSelectedStore,
  activeMarker,
  setActiveMarker,
  defaultCenter,
  selectedState,
  selectedCity,
  selectedArea,
}) => {
  useEffect(() => {
    if (!mapRef) return;

    // If specific store is selected
    if (selectedStore) {
      const { latitude, longitude } = selectedStore;
      mapRef.panTo({ lat: latitude, lng: longitude });
      mapRef.setZoom(14);
      return;
    }

    // If area is selected
    if (selectedArea) {
      const matched = locations.filter(
        (loc) => loc.area?.toLowerCase() === selectedArea.toLowerCase()
      );
      if (matched.length) zoomToBounds(matched);
      return;
    }

    // If city is selected
    if (selectedCity) {
      const matched = locations.filter(
        (loc) => loc.city?.toLowerCase() === selectedCity.toLowerCase()
      );
      if (matched.length) zoomToBounds(matched);
      return;
    }

    // If state is selected
    if (selectedState) {
      const matched = locations.filter(
        (loc) => loc.state?.toLowerCase() === selectedState.toLowerCase()
      );
      if (matched.length) zoomToBounds(matched);
      return;
    }

    // Fallback: fit all
    if (locations.length > 0) {
      zoomToBounds(locations);
    }
  }, [mapRef, selectedStore, selectedState, selectedCity, selectedArea, locations]);

  const zoomToBounds = (points) => {
    const bounds = new window.google.maps.LatLngBounds();
    points.forEach((loc) => {
      bounds.extend({ lat: loc.latitude, lng: loc.longitude });
    });
    mapRef.fitBounds(bounds);
  };

  return (
    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={["geometry"]}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: defaultCenter.latitude, lng: defaultCenter.longitude }}
        zoom={5}
        onLoad={(map) => {
          setMapRef(map);
          if (locations.length === 1) {
            map.panTo({ lat: locations[0].latitude, lng: locations[0].longitude });
            map.setZoom(14);
          } else {
            const bounds = new window.google.maps.LatLngBounds();
            locations.forEach((loc) => bounds.extend({ lat: loc.latitude, lng: loc.longitude }));
            map.fitBounds(bounds);
          }
        }}
      >
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            position={{ lat: loc.latitude, lng: loc.longitude }}
            onClick={() => {
              setActiveMarker(loc.id);
              setSelectedStore(loc);
            }}
          />
        ))}

        {activeMarker && selectedStore && (
          <InfoWindow
            position={{
              lat: selectedStore.latitude,
              lng: selectedStore.longitude,
            }}
            onCloseClick={() => setActiveMarker(null)}
          >
            <div className="text-sm">
              <strong>{selectedStore.name}</strong>
              <br />
              {selectedStore.address}
              <br />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${selectedStore.latitude},${selectedStore.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="text-green-600 underline"
              >
                Map
              </a>{" "}
              |{" "}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedStore.latitude},${selectedStore.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="text-green-600 underline"
              >
                Directions
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapSection;
