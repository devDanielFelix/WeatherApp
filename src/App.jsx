import { useEffect, useState } from "react";

function WeatherApp() {
  const [city, setCity] = useState("New York");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {

      } catch (e) {
        setError('Error;', e)
      } finally {
        setLoading(false);
      }
    };

  }, [city]);
  
  return (
    <div className="app">
      <div className="container">
        <SearchBar onSearch={(city) => setCity(city)} />
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {weatherData && (
          <>
            <CurrentWeather />
            <HourlyForecast />
            <WeeklyForecast />
          </>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;
