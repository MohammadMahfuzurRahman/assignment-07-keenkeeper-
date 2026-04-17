'use client'

import { useState, useEffect } from 'react'
import { FiPhone, FiMessageSquare, FiVideo } from 'react-icons/fi'

const getIcon = (type) => {
  switch (type) {
    case 'call':
      return <FiPhone className="text-blue-500" size={20} />
    case 'text':
      return <FiMessageSquare className="text-green-500" size={20} />
    case 'video':
      return <FiVideo className="text-purple-500" size={20} />
    default:
      return null
  }
}

export default function Timeline() {
  const [timeline, setTimeline] = useState([])
  const [filteredTimeline, setFilteredTimeline] = useState([])
  const [selectedFilter, setSelectedFilter] = useState('all')

  useEffect(() => {
    const savedTimeline = JSON.parse(localStorage.getItem('timeline') || '[]')
    const sorted = savedTimeline.sort((a, b) => new Date(b.date) - new Date(a.date))
    setTimeline(sorted)
    setFilteredTimeline(sorted)
  }, [])

  const handleFilter = (type) => {
    setSelectedFilter(type)
    if (type === 'all') {
      setFilteredTimeline(timeline)
    } else {
      setFilteredTimeline(timeline.filter(entry => entry.type === type))
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Timeline</h1>

      <div className="flex gap-2 mb-8 flex-wrap">
        {['all', 'call', 'text', 'video'].map((type) => (
          <button
            key={type}
            onClick={() => handleFilter(type)}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 capitalize ${
              selectedFilter === type
                ? `${
                    type === 'call'
                      ? 'bg-blue-500'
                      : type === 'text'
                      ? 'bg-green-500'
                      : type === 'video'
                      ? 'bg-purple-500'
                      : 'bg-primary'
                  } text-white`
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {type !== 'all' && (type === 'call' ? <FiPhone size={16} /> : type === 'text' ? <FiMessageSquare size={16} /> : <FiVideo size={16} />)}
            {type}
          </button>
        ))}
      </div>

      {filteredTimeline.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No interactions recorded yet. Start logging interactions from friend details!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTimeline.map((entry) => (
            <div key={entry.id} className="bg-white border-l-4 border-primary p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(entry.type)}
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900">{entry.title}</h3>
                  <p className="text-gray-600 text-sm">{entry.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}