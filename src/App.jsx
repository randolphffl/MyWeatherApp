import React, { useState, useEffect } from 'react';
import { Cloud, RefreshCw, MapPin } from 'lucide-react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import { getWeatherData } from './services/weatherService';

function App() {
  const [location, setLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Default location (New York)
  useEffect(() => {
    handleLocationSelect({
      name: 'New York',
      country: 'United States',
      latitude: 40.7128,
      longitude: -74.006,
      admin1: 'New York'
    });
  }, []);

  const handleLocationSelect = async (selectedLocation) => {
    setLocation(selectedLocation);
    setIsLoading(true);
    setError(null);

    try {
      const data = await getWeatherData(
        selectedLocation.latitude,
        selectedLocation.longitude
      );
      setWeatherData(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    if (location) {
      handleLocationSelect(location);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary-600 p-3 rounded-lg">
                <Cloud className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Weather Dashboard
                </h1>
                <p className="text-sm text-gray-600">Professional weather insights</p>
              </div>
            </div>
            <SearchBar onLocationSelect={handleLocationSelect} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <RefreshCw className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Loading weather data...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-800 font-medium">{error}</p>
          </div>
        )}

        {!isLoading && weatherData && location && (
          <div className="space-y-6">
            {/* Location and Refresh */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span className="text-lg font-medium">
                  {location.name}, {location.country}
                </span>
              </div>
              <div className="flex items-center gap-4">
                {lastUpdated && (
                  <span className="text-sm text-gray-500">
                    Updated {lastUpdated.toLocaleTimeString()}
                  </span>
                )}
                <button
                  onClick={handleRefresh}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200"
                >
                  <RefreshCw className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-medium text-gray-700">Refresh</span>
                </button>
              </div>
            </div>

            {/* Current Weather */}
            <CurrentWeather weatherData={weatherData} location={location} />

            {/* Hourly Forecast */}
            <HourlyForecast weatherData={weatherData} />

            {/* Weekly Forecast */}
            <WeeklyForecast weatherData={weatherData} />
          </div>
        )}

        {!isLoading && !weatherData && !error && (
          <div className="text-center py-20">
            <Cloud className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Welcome to Weather Dashboard
            </h2>
            <p className="text-gray-600">
              Search for a city to get started with real-time weather data
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              Powered by{' '}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Open-Meteo API
              </a>
            </p>
            <p className="mt-1">
              Professional weather dashboard for working professionals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
