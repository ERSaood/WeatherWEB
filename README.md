# Weather App

A modern, responsive weather application built with React and Vite. This app allows users to search for weather information by city name, displaying current temperature, weather conditions, wind speed, and dynamic weather icons.

## Features

- **Real-time Weather Data**: Fetches live weather data from OpenWeatherMap API
- **City Search**: Search weather for any city worldwide
- **Dynamic Icons**: Weather icons change based on current conditions
- **Current Date & Time**: Displays the current date and time fetched from a time API
- **Responsive Design**: Built with Tailwind CSS for a clean, mobile-friendly interface
- **Fast Performance**: Powered by Vite for quick development and builds

## Technologies Used

- **React**: Frontend framework for building the user interface
- **Vite**: Build tool for fast development and optimized production builds
- **Tailwind CSS**: Utility-first CSS framework for styling
- **OpenWeatherMap API**: For weather data
- **TimeAPI.io**: For current date and time information
- **React Icons**: For search icon

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/weather-app.git
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Keys

This app uses the OpenWeatherMap API. You can get a free API key by signing up at [OpenWeatherMap](https://openweathermap.org/api).

## Build for Production

```bash
npm run build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
