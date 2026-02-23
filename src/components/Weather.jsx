import "./Weather.css";
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
// import cloud_icon from '../assets/cloud.png'
// import drizzle_icon from '../assets/drizzle.png'
// import rain_icon from '../assets/rain.png'
// import humidity_icon from '../assets/humidity.png'
// import snow_icon from '../assets/snow_icon'
// import wind_icon from '../assets/wind_icon'

const Weather = () => {
  return (
    <>
      <div className="weather">
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <img src={search_icon} alt="search_icon" />
        </div>
        <img src={clear_icon} alt="clear_icon" className="weather-icon" />
        <p className="temperature">16°c</p>
        <p className="location">London</p>
      </div>
    </>
  );
};

export default Weather;
