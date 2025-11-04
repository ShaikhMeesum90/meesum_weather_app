// pages/Simulation.js
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Papa from 'papaparse';

const Simulation = () => {
  const [baseData, setBaseData] = useState([]);
  const [simulatedData, setSimulatedData] = useState([]);
  const [params, setParams] = useState({
    days: 7,
    transitionProb: 0.3
  });

  useEffect(() => {
    Papa.parse('/data/weather_data.csv', {
      download: true,
      header: true,
      complete: (results) => {
        setBaseData(results.data.slice(0, params.days));
        generateSimulation(results.data);
      }
    });
  }, []);

  const generateSimulation = (data) => {
    const newData = data.slice(0, params.days).map((d, index) => {
      const prevTemp = index > 0 ? data[index-1].temperature : d.temperature;
      const newTemp = prevTemp * (1 - params.transitionProb) + 
                     d.temperature * params.transitionProb;
      
      return {
        ...d,
        simulated: Number(newTemp).toFixed(1)
      };
    });
    
    setSimulatedData(newData);
  };

  return (
    <div className="page-container">
      <h1>Weather Simulation</h1>
      
      <div className="controls">
        <label>
          Transition Probability:
          <input
            type="number"
            step="0.1"
            min="0"
            max="1"
            value={params.transitionProb}
            onChange={e => {
              const newVal = Math.min(1, Math.max(0, parseFloat(e.target.value)));
              setParams({...params, transitionProb: newVal});
              generateSimulation(baseData);
            }}
          />
        </label>
      </div>

      <LineChart width={800} height={400} data={simulatedData}>
        <Line type="monotone" dataKey="simulated" stroke="#ff7300" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
};

export default Simulation;