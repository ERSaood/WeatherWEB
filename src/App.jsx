import React, { useEffect } from 'react'
import { IoSearch } from "react-icons/io5";

// Weather icon mappings
const clear_icon = "https://openweathermap.org/img/wn/01d.png";
const clear_night_icon = "https://openweathermap.org/img/wn/01n.png";
const partly_cloudy_icon = "https://openweathermap.org/img/wn/02d.png";
const partly_cloudy_night_icon = "https://openweathermap.org/img/wn/02n.png";
const cloudy_icon = "https://openweathermap.org/img/wn/03d.png";
const overcast_icon = "https://openweathermap.org/img/wn/04d.png";
const rain_icon = "https://openweathermap.org/img/wn/10d.png";
const thunderstorm_icon = "https://openweathermap.org/img/wn/11d.png";
const snow_icon = "https://openweathermap.org/img/wn/13d.png";

 function App() {
  const [weatherData, setWeatherData] = React.useState(false);
  const [currentDate, setCurrentDate] = React.useState('');
  const [currentTime, setCurrentTime] = React.useState('');
  const inputRef = React.useRef();
  const allicons = {
    "01d":clear_icon,
    "01n":clear_night_icon,
    "02d":partly_cloudy_icon,
    "02n":partly_cloudy_night_icon,
    "03d":cloudy_icon,
    "03n":cloudy_icon,
    "04d":overcast_icon,
    "04n":overcast_icon,
    "09d":rain_icon,
    "09n":rain_icon,
    "10d":rain_icon,
    "10n":rain_icon,
    "11d":thunderstorm_icon,
    "11n":thunderstorm_icon,
    "13d":snow_icon,
    "13n":snow_icon,
  }
  
  
  
  const search = async (city)=>{
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=7233afb2f1e00a707727558d9ca5a644`;
      const response = await fetch(url);
      const data = await response.json();
      
      const icon = allicons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        city: data.name,
        country: data.sys.country,
        temp: Math.floor(data.main.temp),
        feels_like: data.main.feels_like,
        wind_speed: data.wind.speed,
        weather: data.weather[0].main,
        location : data.name,
        icon: icon,
      });
    } catch(error){
      console.error(error);
    }
  }
  
  useEffect(() => {
   fetch("https://timeapi.io/api/Time/current/zone?timeZone=Asia/Kolkata")
     .then(res => res.json())
     .then(data => {
       const dateParts = data.date.split('/');
       const formattedDate = `${dateParts[1]}/${dateParts[0]}/${dateParts[2]}`;
       const timeParts = data.time.split(':');
       const hour = parseInt(timeParts[0]);
       const ampm = hour >= 12 ? 'pm' : 'am';
       const formattedTime = `${hour % 12 || 12}:${timeParts[1]} ${ampm}`;
       setCurrentDate(formattedDate);
       setCurrentTime(formattedTime);
     })
     .catch(err => console.error(err));
 }, []);

  useEffect(()=>{
    search("bhopal");
  },[])

  return (
    <div className='w-screen h-screen flex items-center justify-center bg-[url(/bg.webp)] bg-cover bg-center'>
      <div className='flex flex-col gap-5 justify-center items-center bg-black/40 text-white px-10 py-8 w-1/3 rounded-2xl'>
       <h1 className=' heading text-4xl'>Weather App</h1>
<div className='flex w-full items-center justify-center'>
<input type="text" ref={inputRef} className='border-l border-t border-b border-white border-l-md outline-none w-[80%] px-5 py-2' placeholder='Enter Your City Here..'/>
<button onClick={()=>search(inputRef.current.value)} className='w-[20%] py-1.5 cursor-pointer bg-white flex justify-center items-baseline-last text-black rounded-r-md text-3xl'><IoSearch /></button>

</div>
<div className='w-full bg-[#0d47a1]/20 space-y-3 px-4 py-4 rounded-md flex flex-col text-white'>
<div className='flex justify-between w-full'>
  <h6>{currentDate}</h6>
  <h6>{currentTime}</h6>
</div>
<div className='flex justify-center gap-3 items-center flex-col text-2xl w-full'>
  <h1> <span className='text-2xl'>{weatherData.location}</span> <span>({weatherData.country})</span></h1>
  <img className='h-30 w-30' src={weatherData.icon} alt="weather icon" />
</div>
<h1 className='w-full text-center text-3xl'><span>Temprature</span><br /> {weatherData.temp}&deg;<span className='text-xl'>C</span></h1>
    <p className='text-center'>Feels like <br/>{weatherData.feels_like}&deg;C</p>
    <div className='w-full text-center px-5 py-2 bg-black/50 rounded-md '>
      Wind Speed {weatherData.wind_speed} m/s
    </div>
</div>
      </div>


    </div>
  )
}

export default App