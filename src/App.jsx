import { useEffect, useState } from 'react'
import sun from "./assets/sun.svg"
import Windd from "./assets/Windd.svg"
import Humidityy from "./assets/Humidityy.svg"
import cloudIcon from "./assets/cloudIcon.svg"
import drizzleIcon from "./assets/drizzleIcon.svg"
import rainIcon from "./assets/rainIcon.svg"
import snowIcon from "./assets/snowIcon.svg"
import search_icon from "./assets/search_icon.svg"

import './App.css'


const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,wind}) =>{
  return(
      <>
      <div className='image'>
        <img src={icon} alt='Image'  />
      </div>
      <div className='temp'>{temp}°C</div>
      <div className='location'>{city}</div>
      <div className='country'>{country}</div>
      <div className='cord'>
        <div>
          <span className='lat'>latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className='log'>longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <img src={Humidityy} alt='humidity'className='icon'/>
          <div className='data'>
            <div className='humidity-percent'>{humidity}</div>
            <div className='text'>Humidity</div>
          </div>
        </div>
        <div className='element'>
          <img src={Windd} alt='humidity'className='wind'/>
          <div className='data'>
            <div className='wind-percent'>{wind} km/h</div>
            <div className='text'>Humidity</div>
          </div>
        </div>
      </div>
      </>
  );
}

function App() {
  let api_key="cfd004a65224af41bb5ea0a75a4368b7";
  const [icon,setIcon]  = useState(sun);
  const [temp,setTemp]  = useState(0);
  const [city,setCity]  = useState("Chennai");
  const [country,setCountry]  = useState("IN");
  const [lat,setLat]  = useState(0);
  const [log,setLog]  = useState(0);
  const [humidity,setHumidity]  = useState(0);
  const [wind,setWind]  = useState(0);
  const [text,setText] =useState("Chennai");
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);

  const weatherIconMap = {
  "01d": sun,
  "01n": sun,
  "02d": cloudIcon,
  "02n": cloudIcon,
  "03d": drizzleIcon,
  "03n": drizzleIcon,
  "04d": drizzleIcon,
  "04n": drizzleIcon,
  "09d": rainIcon,
  "09n": rainIcon,
  "10d": rainIcon,
  "10n": rainIcon,
  "13d": snowIcon,
  "13n": snowIcon,
};


  const search = async() => {
    setLoading(true);
   let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`
     try{
      let res = await fetch(url);
      let data = await res.json();
      //console.log(data);
      if(data.cod ==="404"){
        console.error("City Not found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp))
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLog(data.coord.lon);
      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode]  || clearIcon)
      setCityNotFound(false);
     }catch(error){
      console.error("An error occurred:",error.message);
      setError("An error occurred while fetching weather data.");
     }finally{
      setLoading(false);
     }
   }

   const handleCity = (e) =>{
     setText(e.target.value);
   };

   const handleKeyDown =(e) =>{
    if(e.key === "Enter"){search();}
   }

   useEffect(() => {
    search();
   }, []);

  
   return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input type='text' 
          className='cityInput'
           placeholder='Search City' 
           onChange={handleCity} 
           value={text} 
           onKeyDown={handleKeyDown}/>
          <div className='search-icon' onClick={()=>search()}>
            <img src={search_icon} alt='Search' style={{ width: '20px', height: '20px' }}/>
          </div>
        </div>
         {loading && <div className='loading-message'>Loading...</div>}
         {error && <div className='error-message'>{error}</div>}
         {cityNotFound && <div className='city-not-found'>City not found</div>}

        {!loading && !cityNotFound && <WeatherDetails icon={icon} temp ={temp} city={city} country={country} lat={lat}
         log={log} humidity={humidity} wind={wind}/>}
         <p className='copyright'>
          Designed by <span>Shyam</span>
         </p>
      </div>
    </>
  )
}

export default App
