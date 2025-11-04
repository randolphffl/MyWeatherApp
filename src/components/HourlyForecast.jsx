import React from 'react';
import { format, parseISO } from 'date-fns';
import { getWeatherDescription } from '../services/weatherService';

const HourlyForecast = ({ weatherData }) => {
  if (!weatherData || !weatherData.hourly) {
    return null;
  }

  const { hourly } = weatherData;
  const next24Hours = hourly.time.slice(0, 24);

  return (
    <div className="card animate-slide-up">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">24-Hour Forecast</h3>
      <div className="overflow-x-auto">
        <div className="flex gap-4 pb-4">
          {next24Hours.map((time, index) => {
            const weatherInfo = getWeatherDescription(hourly.weather_code[index]);
            const hour = format(parseISO(time), 'ha');
            const isCurrentHour = index === 0;

            return (
              <div
                key={index}
                className={`flex-shrink-0 card-compact text-center min-w-[100px] ${
                  isCurrentHour ? 'bg-primary-50 border-2 border-primary-500' : ''
                }`}
              >
                <p className={`text-sm font-medium mb-2 ${isCurrentHour ? 'text-primary-700' : 'text-gray-600'}`}>
                  {isCurrentHour ? 'Now' : hour}
                </p>
                <div className="text-3xl mb-2">{weatherInfo.icon}</div>
                <p className="text-xl font-bold text-gray-900 mb-1">
                  {Math.round(hourly.temperature_2m[index])}°
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                  <span>💧</span>
                  <span>{hourly.precipitation_probability[index]}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
