const { useState } = require("react");

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) {
      onSearch(city);
      setCity("");
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <button
        type="submit"
        className="search-icon"
        style={{
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
        }}
      >
        <img src="/loupe.png" alt="Search" />
      </button>

      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
      />
    </form>
  );
};

export default SearchBar;
