
import React, { useEffect, useState, useRef } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import moon_icon from "../assets/moon.svg?url";
import humidity_icon from "../assets/humidity.png";
import wind_icon from "../assets/wind.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);
  const [bg, setBg] = useState("linear-gradient(45deg, #2f4680, #500ae4)");
  const [isNight, setIsNight] = useState(false);

  const allIcons = {
    "01d": clear_icon,
    "01n": moon_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "11d": rain_icon,
    "11n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
    "50d": cloud_icon,
    "50n": cloud_icon,
  };

  // Background colors for day and night
  const bgColors = {
    day: {
      Clear: "linear-gradient(135deg, #74b9ff, #0984e3)",
      Clouds: "linear-gradient(135deg, #a29bfe, #6c5ce7)",
      Rain: "linear-gradient(135deg, #636e72, #2d3436)",
      Snow: "linear-gradient(135deg, #ddd6fe, #a78bfa)",
      Drizzle: "linear-gradient(135deg, #81ecec, #00b894)",
      Thunderstorm: "linear-gradient(135deg, #2d3436, #636e72)",
      Mist: "linear-gradient(135deg, #b2bec3, #636e72)",
    },
    night: {
      Clear: "linear-gradient(135deg, #2c3e50, #34495e)",
      Clouds: "linear-gradient(135deg, #2c3e50, #4a6741)",
      Rain: "linear-gradient(135deg, #191970, #000080)",
      Snow: "linear-gradient(135deg, #2c3e50, #34495e)",
      Drizzle: "linear-gradient(135deg, #2c3e50, #34495e)",
      Thunderstorm: "linear-gradient(135deg, #0c0c0c, #2c3e50)",
      Mist: "linear-gradient(135deg, #2c3e50, #34495e)",
    },
  };

  const search = async (city) => {
    if (!city || city.trim() === "") {
      alert("Enter city name");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert("City not found!");
        return;
      }

      const weatherIcon = data.weather[0].icon;
      const icon = allIcons[weatherIcon] || clear_icon;
      const condition = data.weather[0].main;
      const isNightTime = weatherIcon.includes('n');
      
      setIsNight(isNightTime);
      
      const timeOfDay = isNightTime ? 'night' : 'day';
      const newBg = bgColors[timeOfDay][condition] || bgColors[timeOfDay].Clear;
      setBg(newBg);

      const localTime = new Date((data.dt + data.timezone) * 1000)
        .toUTCString()
        .slice(17, 22);

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        feelsLike: Math.floor(data.main.feels_like),
        condition: data.weather[0].description,
        location: data.name,
        country: data.sys.country,
        time: localTime,
        icon: icon,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong while fetching data!");
    }
  };

  useEffect(() => {
    search("London");
  }, []);

  return (
    <div className={`weather ${isNight ? 'night-mode' : 'day-mode'}`} style={{ backgroundImage: bg }}>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search city..." />
        <img
          src={search_icon}
          alt="Search"
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {weatherData ? (
        <>
          <img src={weatherData.icon} alt="" className={`weather-icon ${isNight ? 'night-icon' : 'day-icon'}`} />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="condition">{weatherData.condition}</p>
          <div className="location-info">
            <p className="location">
              {weatherData.location},{" "}
              <img
                src={`https://flagsapi.com/${weatherData.country}/flat/24.png`}
                alt="flag"
                className="flag"
              />
            </p>
            <p className="time">Local time: {weatherData.time}</p>
          </div>

          <div className="extra-info">
            <p>Feels like: {weatherData.feelsLike}°C</p>
          </div>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="Humidity" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind_icon} alt="Wind" />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p style={{ marginTop: "20px" }}>Loading...</p>
      )}
    </div>
  );
};

export default Weather;

