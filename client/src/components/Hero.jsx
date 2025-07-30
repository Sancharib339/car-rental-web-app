import React, { useState } from 'react';
import main_car from '../assets/main_car.png';
import search_icon from '../assets/search_icon.svg'; // Make sure this file exists in /assets
import { cityList } from '../assets/assets';

const Hero = () => {
  const [PickupLocation, setPickupLocation] = useState('');

  return (
    <div className='h-screen flex flex-col items-center justify-center gap-14 bg-gray-100 text-black text-center'>
      <h1 className='text-4xl md:text-5xl font-semibold'>Luxury Cars on Rent</h1>

      <form className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg
       md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

        <div className='flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8'>
          
          {/* Location Select */}
          <div className='flex flex-col items-start gap-2'>
            <select
              required
              value={PickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className='border px-3 py-2 rounded-md'
            >
              <option value="">Pickup Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <p className='px-1 text-sm text-gray-500'>
              {PickupLocation ? PickupLocation : 'Please select location'}
            </p>
          </div>

          {/* Pickup Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor='pickup-date'>Pick-up Date</label>
            <input
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split('T')[0]}
              className='text-sm text-gray-500 border px-3 py-2 rounded-md'
              required
            />
          </div>

          {/* Return Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor='return-date'>Return Date</label>
            <input
              type="date"
              id="return-date"
              className='text-sm text-gray-500 border px-3 py-2 rounded-md'
              required
            />
          </div>

          {/* Search Button */}
          
        </div>
         <button className='flex items-center justify-center gap-2 px-9 py-3
            max-sm:mt-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full
            cursor-pointer transition-all duration-200'>
            <img src={search_icon} alt="Search" className='w-5 h-5 brightness-200' />
            Search
          </button>
      </form>

      {/* Main car image */}
      <img src={main_car} alt="car" className='max-h-80' />
    </div>
  );
};

export default Hero;
