import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold mb-2">KeenKeeper</h3>
          <p className="text-gray-100">
            Your personal shelf of meaningful connections. Browse, find, and nurture the relationships that matter most.
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <FiFacebook size={24} />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <FiTwitter size={24} />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <FiInstagram size={24} />
          </a>
        </div>

        <div className="flex justify-center gap-6 text-sm text-gray-100 mb-8 flex-wrap">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookies</a>
        </div>

        <div className="text-center text-gray-300 text-sm">
          © 2026 KeenKeeper. All rights reserved.
        </div>
      </div>
    </footer>
  )
}