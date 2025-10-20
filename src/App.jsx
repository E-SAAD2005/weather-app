import { useState } from 'react'
import SearchBar from './compenet/SearchBar'
import axios from 'axios'
import WaetherCards from './compenet/WaetherCards';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const API_KEY = import.meta.env.VITE_API_KEY
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather';


  const FetchWather = async (city) => {
  setLoading(true);
  setError('');
   try {
    const response = await axios.get(`${API_URL}?q=${city}&units=metric&appid=${API_KEY}`);
    console.log(response.data);
    setWeather(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      setError('City not found. Please try again.');
    } else {
      setError('An error occurred. Please try again later.');
    }
    setWeather(null)
  }finally{
      setLoading(false)
    }
}
  return (
    <div className="min-h-screen flex relative flex-col items-center justify-center bg-blue-100">
      <img src="vk9.jpg" alt="photo"  className='absolute top-0 left-0 w-full h-full object-container'/>
      <div className='transparent backdrop-blur-[10px] absolute text-white rounded-lg shadow-lg p-8 max-w-md w-full'>
          <h1 className="text-4xl font-bold mb-6">Weather App</h1>
          <SearchBar FetchWather={FetchWather} />
          {loading && <p className='text-center mt-4'>loading...</p>}
          {error && <p className='text-red-600  text-center mt-4 '>{error}</p>}
          {weather && <WaetherCards  weather={weather}/>}
      </div>
    </div>
  )
}

export default App
