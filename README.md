# Weather Dashboard

A modern, professional weather dashboard application built with React and Node.js, designed for working professionals who need quick and reliable weather insights.

> **🚀 Ready for Netlify Deployment!** See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions.

## Features

- 🌤️ **Real-time Weather Data** - Powered by the free Open-Meteo API
- 🔍 **City Search** - Search and select any city worldwide
- 📊 **Comprehensive Forecasts**
  - Current weather conditions with detailed metrics
  - 24-hour hourly forecast
  - 7-day weekly forecast
- 💼 **Professional Design** - Modern UI with TailwindCSS
- 📱 **Responsive Layout** - Works seamlessly on desktop and mobile devices
- ⚡ **Fast & Lightweight** - Optimized performance with React

## Technologies Used

- **Frontend Framework**: React 18
- **Styling**: TailwindCSS 3
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Date Handling**: date-fns
- **Weather API**: Open-Meteo (free, no API key required)
- **Deployment**: Netlify-ready with configuration files

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
```bash
cd "c:\Winsurf Projects\MyWeatherApp1"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

The application will automatically reload when you make changes to the code.

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized and ready for deployment.

### `npm test`
Launches the test runner in interactive watch mode.

## Project Structure

```
MyWeatherApp1/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── SearchBar.jsx   # City search component
│   │   ├── CurrentWeather.jsx  # Current weather display
│   │   ├── HourlyForecast.jsx  # 24-hour forecast
│   │   └── WeeklyForecast.jsx  # 7-day forecast
│   ├── services/
│   │   └── weatherService.js   # API integration
│   ├── App.jsx             # Main application component
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # TailwindCSS configuration
└── README.md              # This file
```

## Features in Detail

### Current Weather
- Temperature (actual and feels-like)
- Humidity levels
- Wind speed and direction
- Precipitation data
- Day/night indicator
- Weather condition icons

### Hourly Forecast
- Next 24 hours of weather data
- Temperature trends
- Precipitation probability
- Visual weather icons

### Weekly Forecast
- 7-day outlook
- High and low temperatures
- Weather conditions
- Wind speed
- Precipitation probability

## API Information

This application uses the **Open-Meteo API**, which is:
- ✅ Completely free
- ✅ No API key required
- ✅ No rate limits for reasonable use
- ✅ High-quality weather data

API Documentation: [https://open-meteo.com/](https://open-meteo.com/)

## Customization

### Changing the Default Location
Edit `src/App.jsx` and modify the default location in the `useEffect` hook:

```javascript
handleLocationSelect({
  name: 'Your City',
  country: 'Your Country',
  latitude: YOUR_LATITUDE,
  longitude: YOUR_LONGITUDE,
  admin1: 'Your State/Region'
});
```

### Styling
The application uses TailwindCSS. You can customize colors and themes in `tailwind.config.js`.

### Temperature Units
The app displays temperatures in Fahrenheit (°F), wind speeds in mph, and precipitation in inches. To change to metric units, edit `src/services/weatherService.js` and modify the API parameters:
- `temperature_unit: 'celsius'`
- `wind_speed_unit: 'kmh'`
- `precipitation_unit: 'mm'`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons by [Lucide](https://lucide.dev/)
- Built with [React](https://react.dev/)

## Deployment

This app is ready for deployment to Netlify! 🚀

### Quick Deploy
1. Push to GitHub
2. Connect to Netlify
3. Deploy automatically

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions and [NETLIFY_SETUP_SUMMARY.md](NETLIFY_SETUP_SUMMARY.md) for configuration details.

### Deployment Files
- `netlify.toml` - Netlify configuration
- `public/_redirects` - SPA routing rules
- `.gitignore` - Comprehensive ignore rules
- `PRE_DEPLOY_CHECKLIST.md` - Pre-deployment checklist

## Support

For issues or questions, please check the Open-Meteo API documentation or React documentation.

---

**Built for working professionals who need reliable weather insights at a glance.**
