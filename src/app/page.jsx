'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Banner from '@/components/Banner'
import FriendCard from '@/components/FriendCard'
import SummaryCard from '@/components/SummaryCard'

export default function Home() {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const loadFriends = async () => {
      try {
        const response = await fetch('/api/friends')
        const data = await response.json()
        setFriends(data)
      } catch (error) {
        console.error('Error loading friends:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFriends()
  }, [])

  const summaryData = [
    {
      number: friends.length,
      label: 'Total Friends',
      icon: '👥'
    },
    {
      number: friends.filter(f => f.status === 'on-track').length,
      label: 'On Track',
      icon: '✅'
    },
    {
      number: friends.filter(f => f.status === 'overdue').length,
      label: 'Need Attention',
      icon: '⚠️'
    },
    {
      number: friends.length > 0 ? Math.ceil(friends.reduce((sum, f) => sum + f.days_since_contact, 0) / friends.length) : 0,
      label: 'Avg Days Since Contact',
      icon: '📊'
    }
  ]

  const handleFriendClick = (friendId) => {
    router.push(`/friend/${friendId}`)
  }

  return (
    <div>
      <Banner onAddFriend={() => alert('Add friend feature coming soon')} />

      <div className="max-w-7xl mx-auto px-4 -mt-12 mb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryData.map((item, index) => (
            <SummaryCard key={index} {...item} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Friends</h2>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-4 border-gray-300 border-t-primary animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading friends...</p>
            </div>
          </div>
        ) : friends.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No friends added yet. Add your first friend!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {friends.map((friend) => (
              <div
                key={friend.id}
                onClick={() => handleFriendClick(friend.id)}
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <FriendCard friend={friend} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}