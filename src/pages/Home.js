import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Papa from 'papaparse';
import './Home.css';

const Home = () => {
  const [sampleData, setSampleData] = useState([]);

  useEffect(() => {
    Papa.parse('/data/weather_data.csv', {
      download: true,
      header: true,
      complete: (results) => {
        const limitedData = results.data.slice(0, 7);
        setSampleData(limitedData);
      },
      error: (error) => {
        console.error('Error loading CSV:', error);
      }
    });
  }, []);


  return (
    <div className="home-container">
      <header className="hero-section">
        <h1>Markov Chain Weather Prediction</h1>
        <p>Exploring stochastic processes for meteorological forecasting</p>
      </header>

      <section className="project-overview">
        <h2>Project Overview</h2>
        <div className="overview-grid">
          <div className="overview-card">
            <h3>📈 Methodology</h3>
            <p>Using discrete-time Markov chains to model weather parameter transitions between states</p>
          </div>
          <div className="overview-card">
            <h3>🌤️ Parameters</h3>
            <p>Analyzing temperature, precipitation, humidity, and wind speed patterns</p>
          </div>
          <div className="overview-card">
            <h3>⚙️ Simulation</h3>
            <p>Interactive models with adjustable transition probabilities</p>
          </div>
        </div>
      </section>

      <section className="data-preview">
        <h2>Sample Weather Data</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={sampleData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="temperature" 
                stroke="#ff7300" 
                name="Temperature (°F)"
              />
              <Line 
                type="monotone" 
                dataKey="humidity" 
                stroke="#413ea0" 
                name="Humidity (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="navigation-cards">
        <h2>Explore Weather Models</h2>
        <div className="card-grid">
          <Link to="/temperature" className="nav-card temperature">
            <h3>Temperature Model</h3>
            <p>Analyze thermal patterns</p>
          </Link>
          <Link to="/precipitation" className="nav-card precipitation">
            <h3>Precipitation Model</h3>
            <p>Study rainfall probabilities</p>
          </Link>
          <Link to="/humidity" className="nav-card humidity">
            <h3>Humidity Model</h3>
            <p>Explore moisture levels</p>
          </Link>
          <Link to="/wind-speed" className="nav-card wind">
            <h3>Wind Speed Model</h3>
            <p>Analyze air movement</p>
          </Link>
        </div>
      </section>

      <section className="markov-explanation">
        <h2>About Markov Chains</h2>
        <div className="explanation-content">
          <div className="markov-principle">
            <h3>Memoryless Property</h3>
            <p>Future states depend only on the current state, not on the sequence of events that preceded it</p>
          </div>
          <div className="markov-equation">
            <h3>Transition Matrix</h3>
            <code>
              P = [p<sub>ij</sub>] where p<sub>ij</sub> = P(X<sub>n+1</sub> = j | X<sub>n</sub> = i)
            </code>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;