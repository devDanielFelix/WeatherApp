import { useEffect, useState } from "react";
import { getWeatherData } from "./api";
import SearchBar from "./Components/SearchBar";

function WeatherApp() {
  const [city, setCity] = useState("New York");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getWeatherData(city);

        const { mintemp_c, maxtemp_c} = data.forecast.forecastday[0].day;

        setWeatherData({
          current: {...data.current, mintemp_c, maxtemp_c },
          hourly: data.forecast.forecasday[0].day,
          weekly: data.forecast.forecastday.slice(1),
          location: data.location,
        });

      } catch (e) {
        setError('Error fetching weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

  }, [city]);
  
  return (
    <div className="app">
      <div className="container">
        <SearchBar onSearch={setCity} />
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {weatherData && (
          <>
            <CurrentWeather data={weatherData.current}
              location={weatherData.location}
            />
            <HourlyForecast data={weatherData.hourly} />
            <WeeklyForecast data={weatherData.weekly} />
          </>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;
