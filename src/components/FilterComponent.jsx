const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

const FilterComponent = ({ filter, setFilter }) => {
  
  const setFilterInView = (filter) => {
   setFilter(filter);
  };
  return (
    <div className="mb-4 flex space-x-2">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setFilterInView(value)}
          className={`px-3 py-1 rounded ${
            filter === value ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default FilterComponent;
