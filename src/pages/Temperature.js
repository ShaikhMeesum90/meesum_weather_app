// pages/Temperature.js
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Papa from 'papaparse';

const Temperature = () => {
  const [data, setData] = useState([]);
  const [params, setParams] = useState({
    transition: 0.7,
    smoothing: 0.5
  });

  useEffect(() => {
    Papa.parse('/data/weather_data.csv', {
      download: true,
      header: true,
      complete: (results) => processData(results.data)
    });
  }, []);

  const processData = (rawData) => {
    const processed = rawData.map((d, i) => ({
      ...d,
      adjusted: i === 0 ? d.temperature : 
        (params.transition * rawData[i-1].temperature + 
         (1 - params.transition) * d.temperature)
    }));
    setData(processed);
  };

  return (
    <div className="page-container">
      <h1>Temperature Model</h1>
      
      <div className="controls">
        <label>
          Transition Factor:
          <input
            type="number"
            step="0.1"
            min="0"
            max="1"
            value={params.transition}
            onChange={e => {
              const newVal = parseFloat(e.target.value);
              setParams({...params, transition: newVal});
              processData(data);
            }}
          />
        </label>
      </div>

      <LineChart width={800} height={400} data={data}>
        <Line type="monotone" dataKey="temperature" stroke="#8884d8" />
        <Line type="monotone" dataKey="adjusted" stroke="#ff7300" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
};

export default Temperature;