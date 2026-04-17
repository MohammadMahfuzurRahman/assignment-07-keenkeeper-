'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { FiPhone, FiMessageSquare, FiVideo, FiClock, FiTarget, FiCalendar, FiEdit2, FiArchive, FiTrash2, FiArrowLeft } from 'react-icons/fi'
import Toast from '@/components/Toast'

const getStatusColor = (status) => {
  switch (status) {
    case 'overdue':
      return 'bg-red-100 text-red-700'
    case 'almost due':
      return 'bg-yellow-100 text-yellow-700'
    case 'on-track':
      return 'bg-green-100 text-green-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

export default function FriendDetails() {
  const params = useParams()
  const router = useRouter()
  const [friend, setFriend] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const friendId = parseInt(params.id)

  useEffect(() => {
    const loadFriend = async () => {
      try {
        const response = await fetch('/api/friends')
        const friends = await response.json()
        const foundFriend = friends.find(f => f.id === friendId)
        
        if (foundFriend) {
          setFriend(foundFriend)
        } else {
          router.push('/not-found')
        }
      } catch (error) {
        console.error('Error loading friend:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFriend()
  }, [friendId, router])

  const handleQuickCheckIn = (type) => {
    const title = `${type.charAt(0).toUpperCase() + type.slice(1)} with ${friend.name}`
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    const existingTimeline = JSON.parse(localStorage.getItem('timeline') || '[]')
    const newEntry = {
      id: Date.now(),
      type,
      title,
      date,
      friendId: friend.id
    }
    existingTimeline.push(newEntry)
    localStorage.setItem('timeline', JSON.stringify(existingTimeline))

    setToast({
      message: `${type.charAt(0).toUpperCase() + type.slice(1)} with ${friend.name} added to timeline!`,
      type: 'success'
    })
    
    setTimeout(() => setToast(null), 3000)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-gray-300 border-t-primary animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading friend details...</p>
        </div>
      </div>
    )
  }

  if (!friend) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-600">Friend not found</p>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      {toast && <Toast message={toast.message} type={toast.type} />}

      <div className="max-w-6xl mx-auto px-4 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary mb-6 hover:underline"
        >
          <FiArrowLeft size={20} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="mb-6">
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="w-full aspect-square object-cover rounded-lg"
                />
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-2">{friend.name}</h1>
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(friend.status)}`}>
                  {friend.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {friend.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-600 text-sm mb-4">{friend.bio}</p>
              <p className="text-gray-600 text-sm mb-6">
                <strong>Email:</strong> {friend.email}
              </p>

              <div className="flex flex-col gap-3">
                <button className="flex items-center gap-2 w-full bg-blue-50 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                  <FiClock size={16} />
                  Snooze 2 Weeks
                </button>
                <button className="flex items-center gap-2 w-full bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg hover:bg-yellow-100 transition-colors text-sm">
                  <FiArchive size={16} />
                  Archive
                </button>
                <button className="flex items-center gap-2 w-full bg-red-50 text-red-700 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm">
                  <FiTrash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="flex justify-center mb-2">
                  <FiClock size={24} className="text-primary" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{friend.days_since_contact}</div>
                <p className="text-gray-600 text-sm">Days Since Contact</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="flex justify-center mb-2">
                  <FiTarget size={24} className="text-primary" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{friend.goal}</div>
                <p className="text-gray-600 text-sm">Goal (Days)</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="flex justify-center mb-2">
                  <FiCalendar size={24} className="text-primary" />
                </div>
                <div className="text-lg font-bold text-gray-900">{friend.next_due_date}</div>
                <p className="text-gray-600 text-sm">Next Due</p>
              </div>
            </div>

            {/* Relationship Goal */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Relationship Goal</h3>
                <button className="flex items-center gap-2 text-primary hover:opacity-70 text-sm transition-opacity">
                  <FiEdit2 size={16} />
                  Edit
                </button>
              </div>
              <p className="text-gray-600">
                Connect every <strong>{friend.goal} days</strong>
              </p>
            </div>

            {/* Quick Check-In */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Check-In</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => handleQuickCheckIn('call')}
                  className="flex-1 flex flex-col items-center gap-2 bg-white border-2 border-gray-300 px-6 py-4 rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  <FiPhone size={24} />
                  <span className="text-sm font-medium">Call</span>
                </button>
                <button
                  onClick={() => handleQuickCheckIn('text')}
                  className="flex-1 flex flex-col items-center gap-2 bg-white border-2 border-gray-300 px-6 py-4 rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  <FiMessageSquare size={24} />
                  <span className="text-sm font-medium">Text</span>
                </button>
                <button
                  onClick={() => handleQuickCheckIn('video')}
                  className="flex-1 flex flex-col items-center gap-2 bg-white border-2 border-gray-300 px-6 py-4 rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  <FiVideo size={24} />
                  <span className="text-sm font-medium">Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}