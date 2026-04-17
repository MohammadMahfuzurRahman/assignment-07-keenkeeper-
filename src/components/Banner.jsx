import { FiPlus } from 'react-icons/fi'

export default function Banner({ onAddFriend }) {
  return (
    <div className="bg-white border-b py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Friends to keep close in your life
        </h1>
        <p className="text-gray-600 mb-6">
          Our personal shelf of meaningful connections. Discover, find, and nurture the relationships that matter most.
        </p>
        <button
          onClick={onAddFriend}
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
        >
          <FiPlus size={20} />
          Add a Friend
        </button>
      </div>
    </div>
  )
}