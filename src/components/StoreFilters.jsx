const StoreFilters = ({
  availableStates,
  availableCities,
  availableAreas,
  selectedState,
  selectedCity,
  selectedArea,
  setSelectedState,
  setSelectedCity,
  setSelectedArea,
  setSelectedStore,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4">
      <div className="flex gap-4 flex-1">
        <select
          className="border border-gray-300 rounded px-3 py-2 w-1/2 text-sm"
          value={selectedState}
          onChange={(e) => {
            setSelectedState(e.target.value);
            setSelectedCity("");       // reset city
            setSelectedArea("");       // reset area
            setSelectedStore(null);
          }}
        >
          <option value="">Select state</option>
          {availableStates.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>

        <select
          className="border border-gray-300 rounded px-3 py-2 w-1/2 text-sm"
          value={selectedCity}
          onChange={(e) => {
            setSelectedCity(e.target.value);
            setSelectedArea("");       // reset area
            setSelectedStore(null);
          }}
          disabled={availableCities.length === 0}
        >
          <option value="">City</option>
          {availableCities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <select
        className="border border-gray-300 rounded px-3 py-2 w-full md:w-1/3 text-sm"
        value={selectedArea}
        onChange={(e) => {
          setSelectedArea(e.target.value);
          setSelectedStore(null);
        }}
        disabled={availableAreas.length === 0}
      >
        <option value="">Area</option>
        {availableAreas.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StoreFilters;
