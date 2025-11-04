import React from 'react';
import { Droplets, Wind, Thermometer, Eye } from 'lucide-react';
import { getWeatherDescription } from '../services/weatherService';

const CurrentWeather = ({ weatherData, location }) => {
  if (!weatherData || !weatherData.current) {
    return null;
  }

  const { current, current_units } = weatherData;
  const weatherInfo = getWeatherDescription(current.weather_code);

  return (
    <div className="card animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{location.name}</h2>
          <p className="text-gray-600 mt-1">
            {location.admin1 && `${location.admin1}, `}{location.country}
          </p>
        </div>
        <div className="mt-4 md:mt-0 text-right">
          <div className="text-6xl mb-2">{weatherInfo.icon}</div>
          <p className="text-lg text-gray-700 font-medium">{weatherInfo.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-primary-100 p-4 rounded-lg">
            <Thermometer className="w-8 h-8 text-primary-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Temperature</p>
            <p className="text-3xl font-bold text-gray-900">
              {Math.round(current.temperature_2m)}°{current_units.temperature_2m}
            </p>
            <p className="text-sm text-gray-500">
              Feels like {Math.round(current.apparent_temperature)}°{current_units.apparent_temperature}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-4 rounded-lg">
            <Droplets className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Humidity</p>
            <p className="text-3xl font-bold text-gray-900">
              {current.relative_humidity_2m}%
            </p>
            <p className="text-sm text-gray-500">
              Precipitation: {current.precipitation} {current_units.precipitation}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-green-100 p-4 rounded-lg">
            <Wind className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Wind Speed</p>
            <p className="text-3xl font-bold text-gray-900">
              {Math.round(current.wind_speed_10m)} {current_units.wind_speed_10m}
            </p>
            <p className="text-sm text-gray-500">
              Direction: {current.wind_direction_10m}°
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-4 rounded-lg">
            <Eye className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Conditions</p>
            <p className="text-2xl font-bold text-gray-900">
              {current.is_day ? 'Day' : 'Night'}
            </p>
            <p className="text-sm text-gray-500">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
