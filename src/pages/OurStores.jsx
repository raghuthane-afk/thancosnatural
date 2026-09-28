
import { useEffect, useState, useMemo } from "react";
import { getFranchiseesData } from "../services/franchiseService";
import MapSection from "../components/StoreMap";
import StoreFilters from "../components/StoreFilters";
import StoreList from "../components/StoreList";
import FranchiseeUploader from "../components/FranchiseeUploader";

const OurStores = () => {
    const [franchisees, setFranchisees] = useState([]);
    const [selectedState, setSelectedState] = useState("");
    const [selectedCity, setSelectedCity] = useState("");
    const [selectedArea, setSelectedArea] = useState("");
    const [selectedStore, setSelectedStore] = useState(null);
    const [activeMarker, setActiveMarker] = useState(null);
    const [mapRef, setMapRef] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await getFranchiseesData();
                const cleaned = data.data.map((loc) => ({
                    ...loc,
                    latitude: Number(loc.latitude ?? loc.lat),
                    longitude: Number(loc.longitude ?? loc.lng),
                    state: loc.state?.trim().toLowerCase() || "",
                    city: loc.city?.trim() || "",
                    area: loc.area?.trim() || "",
                }));
                setFranchisees(cleaned);
            } catch (err) {
                setError("Failed to load store data.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const availableStates = useMemo(
        () => [...new Set(franchisees.map((f) => f.state).filter(Boolean))].sort(),
        [franchisees]
    );

    const availableCities = useMemo(() => {
        return selectedState
            ? [
                ...new Set(
                    franchisees
                        .filter((f) => f.state === selectedState)
                        .map((f) => f.city.trim())
                ),
            ].sort()
            : [];
    }, [selectedState, franchisees]);

    const availableAreas = useMemo(() => {
        return selectedCity
            ? [
                ...new Set(
                    franchisees
                        .filter(
                            (f) =>
                                f.city.trim().toLowerCase() ===
                                selectedCity.trim().toLowerCase()
                        )
                        .map((f) => f.area.trim())
                ),
            ].sort()
            : [];
    }, [selectedCity, franchisees]);

    const filtered = useMemo(
        () =>
            franchisees.filter(
                (f) =>
                    (!selectedState || f.state === selectedState) &&
                    (!selectedCity ||
                        f.city.trim().toLowerCase() ===
                        selectedCity.trim().toLowerCase()) &&
                    (!selectedArea ||
                        f.area.trim().toLowerCase() ===
                        selectedArea.trim().toLowerCase())
            ),
        [franchisees, selectedState, selectedCity, selectedArea]
    );

    const validLocations = filtered.filter(
        (f) => !isNaN(f.latitude) && !isNaN(f.longitude)
    );

    return (
        <div className="w-full min-h-screen bg-[#FDF6ED] py-10 font-poppins">
            {loading && <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
                <div className="text-gray-700 text-sm">Loading store locations...</div>
            </div>}
            <div className="flex flex-col md:flex-row md:h-screen max-w-7xl mx-auto">
                <div className="w-full md:w-1/2 h-[50vh] md:h-full">
                    <MapSection
                        mapRef={mapRef}
                        setMapRef={setMapRef}
                        locations={validLocations}
                        selectedStore={selectedStore}
                        setSelectedStore={setSelectedStore}
                        activeMarker={activeMarker}
                        setActiveMarker={setActiveMarker}
                        defaultCenter={{ latitude: 20.5937, longitude: 78.9629 }}
                        selectedState={selectedState}
                        selectedCity={selectedCity}
                        selectedArea={selectedArea}
                    />
                </div>
                <div className="w-full md:w-1/2 bg-[#FFD60080] p-4 overflow-y-auto">
                    <StoreFilters
                        availableStates={availableStates}
                        availableCities={availableCities}
                        availableAreas={availableAreas}
                        selectedState={selectedState}
                        selectedCity={selectedCity}
                        selectedArea={selectedArea}
                        setSelectedState={setSelectedState}
                        setSelectedCity={setSelectedCity}
                        setSelectedArea={setSelectedArea}
                        setSelectedStore={setSelectedStore}
                    />
                    <StoreList
                        error={error}
                        locations={validLocations}
                        selectedStore={selectedStore}
                        setSelectedStore={setSelectedStore}
                    />
                </div>
            </div>
            <FranchiseeUploader />
        </div>
    );
};

export default OurStores;
