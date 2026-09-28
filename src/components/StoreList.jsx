import { FaDirections, FaShare } from "react-icons/fa";

const StoreList = ({ error, locations, selectedStore, setSelectedStore }) => {
  const handleShare = (loc) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`;
    const text = `${loc.name}\n${loc.address}\n${url}`;
    if (navigator.share) {
      navigator
        .share({ title: loc.name, text: `${loc.name} - ${loc.address}`, url })
        .catch(() => {});
    } else {
      navigator.clipboard
        .writeText(text)
        .then(() => alert("Location link copied!"))
        .catch(() => alert("Could not copy link."));
    }
  };

  return (
    <>
      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
      <div className="space-y-4">
        {locations.map((loc) => (
          <div
            key={loc.id}
            onClick={() => setSelectedStore(loc)}
            className={`cursor-pointer border ${
              selectedStore?.id === loc.id
                ? "border-green-500 bg-green-50"
                : "border-yellow-400"
            } rounded-lg p-4 bg-white shadow hover:shadow-lg transition`}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-green-700 font-semibold text-base md:text-lg">
                <strong>{loc?.name || "Thanco's Natural Ice Creams"}</strong>
              </h3>
            </div>
            <p className="text-gray-700 text-xs md:text-sm mb-1">{loc.address}</p>
            <div className="flex items-center justify-between w-full">
              <p className="text-gray-600 text-sm md:text-md mb-2 font-bold">
                {loc.city}
              </p>
              <p className="text-gray-600 text-xs md:text-sm mb-1">
                {loc.opening_time} - {loc.closing_time}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-3 w-full items-center justify-between">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${loc.latitude},${loc.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-green-700 hover:text-green-900 text-xs md:text-sm font-medium underline"
              >
                <FaDirections className="text-base md:text-lg" />
                Get Directions
              </a>
              <button
                onClick={() => handleShare(loc)}
                className="flex items-center gap-2 text-green-700 hover:text-green-900 text-xs md:text-sm font-medium underline"
              >
                <FaShare className="text-base md:text-lg" />
                Share
              </button>
            </div>
          </div>
        ))}
        {locations.length === 0 && (
          <p className="text-gray-600 text-sm mt-4">No locations found.</p>
        )}
      </div>
    </>
  );
};

export default StoreList;
