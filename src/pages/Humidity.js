import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Papa from 'papaparse';

const Humidity = () => {
  const [data, setData] = useState([]);
  const [params, setParams] = useState({
    lowThreshold: 30,
    highThreshold: 70
  });

  useEffect(() => {
    Papa.parse('/data/weather_data.csv', {
      download: true,
      header: true,
      complete: (results) => processData(results.data)
    });
  }, []);

  const processData = (rawData) => {
    const processed = rawData.map(d => ({
      ...d,
      humidity: Number(d.humidity),
      humidityLevel: 
        d.humidity < params.lowThreshold ? 'Low' :
        d.humidity < params.highThreshold ? 'Medium' : 'High'
    }));
    setData(processed);
  };

  // Calculate distribution properly
  const distribution = data.reduce((acc, d) => {
    acc[d.humidityLevel] = (acc[d.humidityLevel] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page-container">
      <h1>Humidity Analysis</h1>
      
      <div className="controls">
        <label>
          Low Threshold (%):
          <input
            type="number"
            min="0"
            max="100"
            value={params.lowThreshold}
            onChange={e => {
              const newVal = Math.min(params.highThreshold - 1, parseInt(e.target.value));
              setParams({...params, lowThreshold: newVal});
              processData(data);
            }}
          />
        </label>

        <label>
          High Threshold (%):
          <input
            type="number"
            min={params.lowThreshold + 1}
            max="100"
            value={params.highThreshold}
            onChange={e => {
              const newVal = Math.max(params.lowThreshold + 1, parseInt(e.target.value));
              setParams({...params, highThreshold: newVal});
              processData(data);
            }}
          />
        </label>
      </div>

      <BarChart width={800} height={400} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="humidity" fill="#8884d8" name="Actual Humidity" />
      </BarChart>

      <div className="distribution">
        <h3>Humidity Level Distribution</h3>
        <pre>
          {JSON.stringify(distribution, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default Humidity;