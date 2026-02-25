import React, { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const YearlyReport = () => {

    const[data, setData]=useState([]);
   useEffect(() => {
    async function fetchData() {
      const res = await fetch('http://localhost:8080/api/revenue/yearly', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      const json = await res.json();
      setData(json);
    }
    fetchData();
  }, []);
  return (
    <div>

     <div style={{ width: '100%', height: 400 }}>
      <h2>Yearly Revenue Report</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="2 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#4ec73bff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
    </div>
  )
}

export default YearlyReport