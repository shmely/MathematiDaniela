import { useNavigate } from 'react-router-dom'
import { Calculator } from 'lucide-react'

function Home() {
  const navigate = useNavigate()

  const navigationButtons = [
    { path: '/even-odd', label: 'זוגי/אי-זוגי', emoji: '🔢' },
    { path: '/addition-subtraction', label: 'חיבור וחיסור', emoji: '➕➖' },
    { path: '/multiplication-division', label: 'כפל וחילוק', emoji: '✖️➗' },
    { path: '/vertical-calculation', label: 'חישוב במאונך', emoji: '📐' },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full text-center">
        {/* Title */}
        <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
          מתמטידניאלה
        </h1>
        
        {/* Abacus Icon */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-8 shadow-lg">
            <Calculator size={80} className="text-white" />
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {navigationButtons.map((button) => (
            <div key={button.path} className="flex flex-col gap-3">
              <button
                onClick={() => navigate(button.path)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95"
              >
                <div className="text-3xl mb-1">{button.emoji}</div>
                <div>{button.label}</div>
                <div className="text-sm mt-1 opacity-90">תרגול</div>
              </button>
              <button
                onClick={() => navigate(`${button.path}?quiz=true`)}
                className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95"
              >
                <div className="text-2xl mb-1">📝</div>
                <div>מבחן (20 שאלות)</div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home

