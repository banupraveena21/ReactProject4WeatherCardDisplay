import React from 'react';

// Default props for the condition (Sunny if not provided)
const WeatherCard = ({ city, temperature, condition }) => {
  return (
    <div className="max-w-xs bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200">
      <h2 className="text-2xl font-semibold text-center text-gray-800">{city}</h2>
      <p className="text-center text-lg text-gray-600">Temperature: {temperature}°C</p>

      {/* JSX Expression for Hot or Cool Day */}
      <p className={`text-center font-bold ${temperature > 30 ? 'text-yellow-500' : 'text-blue-500'}`}>
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"}
      </p>

      {/* Displaying the condition */}
      <p className={`text-center font-semibold ${condition === 'Sunny' ? 'text-yellow-500' : condition === 'Rainy' ? 'text-blue-500' : 'text-gray-500'}`}>
        {condition}
      </p>
    </div>
  );
};

// Default Props for condition if not provided
WeatherCard.defaultProps = {
  condition: 'Sunny',
};

export default WeatherCard;
