import React from 'react';
import { format, parseISO } from 'date-fns';
import { getWeatherDescription } from '../services/weatherService';
import { Wind, Droplets } from 'lucide-react';

const WeeklyForecast = ({ weatherData }) => {
  if (!weatherData || !weatherData.daily) {
    return null;
  }

  const { daily, daily_units } = weatherData;

  return (
    <div className="card animate-slide-up">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">7-Day Forecast</h3>
      <div className="space-y-3">
        {daily.time.map((date, index) => {
          const weatherInfo = getWeatherDescription(daily.weather_code[index]);
          const dayName = index === 0 ? 'Today' : format(parseISO(date), 'EEEE');
          const dateStr = format(parseISO(date), 'MMM d');

          return (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-24">
                  <p className="font-semibold text-gray-900">{dayName}</p>
                  <p className="text-sm text-gray-500">{dateStr}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{weatherInfo.icon}</span>
                  <p className="text-sm text-gray-700 hidden md:block w-32">
                    {weatherInfo.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span>{daily.precipitation_probability_max[index]}%</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Wind className="w-4 h-4 text-green-500" />
                    <span>{Math.round(daily.wind_speed_10m_max[index])} {daily_units.wind_speed_10m_max}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 min-w-[100px] justify-end">
                  <span className="text-lg font-semibold text-gray-900">
                    {Math.round(daily.temperature_2m_max[index])}°
                  </span>
                  <span className="text-gray-400">/</span>
                  <span className="text-lg text-gray-600">
                    {Math.round(daily.temperature_2m_min[index])}°
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyForecast;
