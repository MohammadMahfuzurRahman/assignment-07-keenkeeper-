'use client'

import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

export default function Stats() {
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    const savedTimeline = JSON.parse(localStorage.getItem('timeline') || '[]')

    const counts = {
      call: savedTimeline.filter(t => t.type === 'call').length,
      text: savedTimeline.filter(t => t.type === 'text').length,
      video: savedTimeline.filter(t => t.type === 'video').length,
    }

    const data = [
      { name: 'Call', value: counts.call },
      { name: 'Text', value: counts.text },
      { name: 'Video', value: counts.video },
    ]

    setChartData(data)
  }, [])

  const COLORS = ['#3b82f6', '#10b981', '#a855f7']

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-12">Friendship Analytics</h1>

      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">By Interaction Type</h2>

        {chartData.some(d => d.value > 0) ? (
          <div className="w-full h-96 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No interaction data yet. Start logging interactions to see analytics!</p>
          </div>
        )}
      </div>
    </div>
  )
}