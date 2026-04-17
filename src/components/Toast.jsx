export default function Toast({ message, type = 'success' }) {
  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500'
  const textColor = 'text-white'

  return (
    <div className={`fixed bottom-4 right-4 ${bgColor} ${textColor} px-6 py-3 rounded-lg shadow-lg animate-fade-in-out z-50`}>
      {message}
    </div>
  )
}