import Link from 'next/link'
import { FiHome } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-primary/80">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl mb-6">Page not found</p>
        <p className="text-lg mb-8 opacity-90">Sorry, we couldn't find the page you're looking for.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
        >
          <FiHome size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}