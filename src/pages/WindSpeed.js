import React, { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts';
import Papa from 'papaparse';

const WindSpeed = () => {
  const [data, setData] = useState([]);
  const [params, setParams] = useState({
    mean: 10,
    stdDev: 2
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
      windSpeed: parseFloat(d.wind_speed),
      simulated: params.mean + (Math.random() * params.stdDev * 2 - params.stdDev)
    }));
    setData(processed);
  };

  return (
    <div className="page-container">
      <h1>Wind Speed Analysis</h1>
      
      <div className="controls">
        <label>
          Mean Speed (mph):
          <input
            type="number"
            step="0.5"
            min="0"
            value={params.mean}
            onChange={e => {
              const newVal = Math.max(0, parseFloat(e.target.value));
              setParams({...params, mean: newVal});
              processData(data);
            }}
          />
        </label>

        <label>
          Standard Deviation:
          <input
            type="number"
            step="0.1"
            min="0"
            value={params.stdDev}
            onChange={e => {
              const newVal = Math.max(0, parseFloat(e.target.value));
              setParams({...params, stdDev: newVal});
              processData(data);
            }}
          />
        </label>
      </div>

      <ScatterChart width={800} height={400} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid />
        <XAxis type="number" dataKey="windSpeed" name="Actual Speed" unit="mph" />
        <YAxis type="number" dataKey="simulated" name="Simulated Speed" unit="mph" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name="Wind Speeds" data={data} fill="#8884d8" />
        <ReferenceLine y={params.mean} stroke="red" label="Mean" />
        <ReferenceLine x={params.mean} stroke="red" label="Mean" />
      </ScatterChart>
    </div>
  );
};

export default WindSpeed;