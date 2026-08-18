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
    <div className='min-h-screen w-full bg-[url(/bg.webp)] bg-cover bg-center bg-no-repeat px-4 py-6 sm:px-6 sm:py-10'>
      <main className='mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-md items-center justify-center sm:min-h-[calc(100vh-5rem)]'>
        <div className='flex w-full flex-col items-center gap-5 rounded-xl bg-black/40 px-4 py-6 text-white shadow-xl backdrop-blur-sm sm:px-8 sm:py-8'>
          <h1 className='heading text-center text-3xl sm:text-4xl'>Weather App</h1>

          <div className='flex w-full'>
            <input
              type="text"
              ref={inputRef}
              className='min-w-0 flex-1 rounded-l-md border border-r-0 border-white bg-transparent px-3 py-2 text-sm outline-none placeholder:text-white/70 sm:px-4 sm:text-base'
              placeholder='Enter your city...'
            />
            <button
              onClick={() => search(inputRef.current.value)}
              className='flex h-10 w-11 shrink-0 cursor-pointer items-center justify-center rounded-r-md bg-white text-xl text-black transition hover:bg-white/85 sm:w-12'
              aria-label='Search city'
            >
              <IoSearch />
            </button>
          </div>

          <div className='flex w-full flex-col gap-4 rounded-md bg-[#0d47a1]/20 px-3 py-4 text-white sm:px-4'>
            <div className='flex w-full items-center justify-between gap-3 text-xs sm:text-sm'>
              <h6>{currentDate}</h6>
              <h6>{currentTime}</h6>
            </div>

            <div className='flex w-full flex-col items-center gap-2 text-lg sm:text-xl'>
              <h2 className='max-w-full break-words text-center'>
                <span>{weatherData.location}</span> <span>({weatherData.country})</span>
              </h2>
              {weatherData.icon && <img className='h-24 w-24 sm:h-28 sm:w-28' src={weatherData.icon} alt="weather icon" />}
            </div>

            <h2 className='w-full text-center text-3xl sm:text-4xl'>
              <span>Temperature</span><br /> {weatherData.temp}&deg;<span className='text-xl'>C</span>
            </h2>
            <p className='text-center text-sm sm:text-base'>Feels like <br />{weatherData.feels_like}&deg;C</p>
            <div className='w-full rounded-md bg-black/50 px-3 py-2 text-center text-sm sm:text-base'>
              Wind Speed {weatherData.wind_speed} m/s
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
