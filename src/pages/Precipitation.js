// pages/Precipitation.js
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Papa from 'papaparse';

const Precipitation = () => {
  const [data, setData] = useState([]);
  const [params, setParams] = useState({ threshold: 0.2 });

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
      rain: d.precipitation > params.threshold ? 1 : 0
    }));
    setData(processed);
  };

  return (
    <div className="page-container">
      <h1>Precipitation Model</h1>
      
      <div className="controls">
        <label>
          Rain Threshold:
          <input
            type="number"
            step="0.05"
            min="0"
            max="1"
            value={params.threshold}
            onChange={e => {
              const newVal = parseFloat(e.target.value);
              setParams({...params, threshold: newVal});
              processData(data);
            }}
          />
        </label>
      </div>

      <BarChart width={800} height={400} data={data}>
        <Bar dataKey="precipitation" fill="#8884d8" />
        <Bar dataKey="rain" fill="#82ca9d" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
      </BarChart>
    </div>
  );
};

export default Precipitation;