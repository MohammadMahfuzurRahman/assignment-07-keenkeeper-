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

export default function FriendCard({ friend }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
      <div className="aspect-square overflow-hidden bg-gray-200">
        <img
          src={friend.picture}
          alt={friend.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-center mb-2">{friend.name}</h3>
        <p className="text-sm text-gray-600 text-center mb-3">
          {friend.days_since_contact} days since contact
        </p>
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {friend.tags.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="text-center">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(friend.status)}`}>
            {friend.status}
          </span>
        </div>
      </div>
    </div>
  )
}