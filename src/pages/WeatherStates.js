import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Papa from 'papaparse';
import './Home.css';

const WeatherStates = () => {
  const [historicalData, setHistoricalData] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [transitionMatrix, setTransitionMatrix] = useState({
    Sunny: { Sunny: 0.7, Cloudy: 0.2, Rainy: 0.1 },
    Cloudy: { Sunny: 0.3, Cloudy: 0.5, Rainy: 0.2 },
    Rainy: { Sunny: 0.2, Cloudy: 0.3, Rainy: 0.5 }
  });

  useEffect(() => {
    Papa.parse('/data/weather_data.csv', {
      download: true,
      header: true,
      complete: (results) => {
        const processed = results.data.map(d => ({
          date: d.date,
          state: getWeatherState(d)
        }));
        setHistoricalData(processed.slice(0, 7));
      }
    });
  }, []);

  const getWeatherState = (data) => {
    if (data.precipitation > 0.3) return 'Rainy';
    if (data.cloud_cover > 50 || data.humidity > 70) return 'Cloudy';
    return 'Sunny';
  };

  const simulateWeather = () => {
    const days = 7;
    let currentState = historicalData[0]?.state || 'Sunny';
    const newPredictions = [];

    for (let i = 0; i < days; i++) {
      const rand = Math.random();
      let cumulative = 0;
      let nextState = currentState;

      for (const [state, prob] of Object.entries(transitionMatrix[currentState])) {
        cumulative += prob;
        if (rand <= cumulative) {
          nextState = state;
          break;
        }
      }

      newPredictions.push({
        day: i + 1,
        state: currentState,
        prediction: nextState
      });
      
      currentState = nextState;
    }
    
    setPredictions(newPredictions);
  };

  const updateProbability = (fromState, toState, value) => {
    const newMatrix = { ...transitionMatrix };
    newMatrix[fromState][toState] = Math.max(0, Math.min(1, parseFloat(value)));
    
    // Normalize probabilities
    const total = Object.values(newMatrix[fromState]).reduce((sum, val) => sum + val, 0);
    for (const state in newMatrix[fromState]) {
      newMatrix[fromState][state] = (newMatrix[fromState][state] / total).toFixed(2);
    }
    
    setTransitionMatrix(newMatrix);
  };

  return (
    <div className="weather-states-container">
      <h1>Weather State Transitions</h1>
      
      <div className="matrix-editor">
        <h3>Transition Probability Matrix</h3>
        <table>
          <thead>
            <tr>
              <th>From\To</th>
              <th>Sunny</th>
              <th>Cloudy</th>
              <th>Rainy</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(transitionMatrix).map(([fromState, transitions]) => (
              <tr key={fromState}>
                <td>{fromState}</td>
                {Object.entries(transitions).map(([toState, prob]) => (
                  <td key={toState}>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="1"
                      value={prob}
                      onChange={(e) => updateProbability(fromState, toState, e.target.value)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="simulation-section">
        <button onClick={simulateWeather}>Run 7-Day Simulation</button>
        
        <LineChart width={800} height={300} data={predictions}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis type="category" domain={['Sunny', 'Cloudy', 'Rainy']} />
          <Tooltip />
          <Legend />
          <Line 
            type="stepAfter" 
            dataKey="state" 
            stroke="#8884d8" 
            name="Current State"
          />
          <Line
            type="stepAfter"
            dataKey="prediction"
            stroke="#82ca9d"
            name="Next State"
          />
        </LineChart>
      </div>

      <div className="historical-data">
        <h3>Historical Weather States</h3>
        <pre>
          {JSON.stringify(historicalData, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default WeatherStates;