export default function SummaryCard({ number, label, icon }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-3xl font-bold text-primary mb-1">{number}</div>
      <p className="text-gray-600 text-sm">{label}</p>
    </div>
  )
}