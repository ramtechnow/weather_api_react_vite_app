import { useState, useEffect } from 'react';
import { IoSearchCircle } from "react-icons/io5";
import { FaCloudShowersHeavy, FaSun, FaCloud, FaSnowflake, FaCloudRain } from "react-icons/fa";
import { MdAir, MdWaterDrop } from "react-icons/md";
import './App.css';

export default function App() {
  const [city, setCity] = useState('Chennai');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inputCity, setInputCity] = useState('');

  const API_KEY = import.meta.env.VITE_API_KEY || '831de9e4cfbada5e9474cd15b69195bc';

  useEffect(() => {
    fetchWeatherData(city);
  }, []);

  const fetchWeatherData = async (cityName) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found. Please try again.');
      }
      
      const data = await response.json();
      setWeatherData(data);
      setCity(data.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (inputCity.trim() !== '') {
      fetchWeatherData(inputCity.trim());
      setInputCity('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getWeatherIcon = (weatherMain) => {
    switch (weatherMain) {
      case 'Clear':
        return <FaSun className="weather-icon" />;
      case 'Rain':
        return <FaCloudRain className="weather-icon" />;
      case 'Drizzle':
        return <FaCloudShowersHeavy className="weather-icon" />;
      case 'Clouds':
        return <FaCloud className="weather-icon" />;
      case 'Snow':
        return <FaSnowflake className="weather-icon" />;
      case 'Thunderstorm':
        return <FaCloudShowersHeavy className="weather-icon" />;
      default:
        return <FaCloud className="weather-icon" />;
    }
  };

  return (
    <div className='overall'>
      <div className='Card'>
        <h1 className='head_1'>DEFFINING THE WEATHER</h1>
        <div className='search'>
          <input 
            type='text' 
            placeholder='Enter City Name' 
            className='inputbox' 
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className='searchbtn' onClick={handleSearch}>
            <IoSearchCircle />
          </button>
        </div>
        
        {loading ? (
          <div className="loading">Loading weather data...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : weatherData ? (
          <>
            <h1 className="city-name">{city}</h1>
            <div className='weather'>
              <div className='weather-icon-container'>
                {getWeatherIcon(weatherData.weather[0].main)}
              </div>
              <h2 className="weather-description">{weatherData.weather[0].main}</h2>
            </div>
            <h2 className="temperature">{Math.round(weatherData.main.temp)}°C</h2>
            <div className='temp'>
              <div className='temp_1'>
                <h3>Humidity</h3>
                <p><MdWaterDrop /> {weatherData.main.humidity}%</p>
              </div>
              <div className='temp_2'>
                <h3>Wind Speed</h3>
                <p><MdAir /> {weatherData.wind.speed} m/s</p>
              </div>
            </div>
            <div className="additional-info">
              <p>Feels like: {Math.round(weatherData.main.feels_like)}°C</p>
              <p>Min: {Math.round(weatherData.main.temp_min)}°C | Max: {Math.round(weatherData.main.temp_max)}°C</p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}