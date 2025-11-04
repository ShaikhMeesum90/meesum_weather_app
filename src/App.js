// App.js
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Temperature from './pages/Temperature';
import Precipitation from './pages/Precipitation';
import Humidity from './pages/Humidity';
import WindSpeed from './pages/WindSpeed';
import Simulation from './pages/Simulation';
import WeatherStates from './pages/WeatherStates';

import './App.css';

function App() {
  return (
    <Router>
      <nav className="main-nav">
        <Link to="/">Home</Link>
        <Link to="/temperature">Temperature</Link>
        <Link to="/precipitation">Precipitation</Link>
        <Link to="/humidity">Humidity</Link>
        <Link to="/wind-speed">Wind Speed</Link>
        <Link to="/simulation">Simulation</Link>
        <Link to="/weather-states">Weather States</Link>

      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/temperature" element={<Temperature />} />
        <Route path="/precipitation" element={<Precipitation />} />
        <Route path="/humidity" element={<Humidity />} />
        <Route path="/wind-speed" element={<WindSpeed />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/weather-states" element={<WeatherStates />} />

      </Routes>
    </Router>
  );
}

export default App;