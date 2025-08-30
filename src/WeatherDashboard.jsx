import React from 'react';
import WeatherCard from './WeatherCard';

const WeatherDashboard = () => {
  // Array of cities with weather data
  const cities = [
    { city: 'New York', temperature: 29, condition: 'Sunny' },
    { city: 'London', temperature: 15, condition: 'Cloudy' },
    { city: 'Sydney', temperature: 35, condition: 'Sunny' },
    { city: 'Tokyo', temperature: 28, condition: 'Rainy' },
    { city: 'Paris', temperature: 21, condition: 'Cloudy' },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cities.map((city, index) => (
        <WeatherCard
          key={index}
          city={city.city}
          temperature={city.temperature}
          condition={city.condition}
        />
      ))}
    </div>
  );
};

export default WeatherDashboard;
