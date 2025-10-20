import React from 'react'
import { useState } from 'react'


const SearchBar = ({ FetchWather }) => {
    const [city, setCity] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        if(city.trim()){
            FetchWather(city);
            setCity('')
        }
        
    }
   
  return (
    <form className="flex" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        className=" flex-1 border border-gray-300 border-r-0 p-2 outline-none rounded-l-lg "
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type='submit' className='bg-blue-600 p-2 border cursor-pointer border-l-0  hover:bg-blue-500 rounded-r-lg'>search</button>
    </form>
  )
}

export default SearchBar