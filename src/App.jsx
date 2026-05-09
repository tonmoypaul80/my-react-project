import { useState } from 'react'

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center transition-all duration-500">
       
        {/* ডার্ক মোড টগল বাটন */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mb-8 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition-colors"
        >
          {darkMode ? "☀️ Light Mode Tonmoy" : "🌙 Dark Mode"}
        </button>

        {/* প্রোফাইল কার্ড */}
        <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-2xl max-w-sm text-center border border-gray-200 dark:border-gray-700">
          <img
            className="w-32 h-32 rounded-full mx-auto border-4 border-blue-500 shadow-md"
            src="https://dicebear.com"
            alt="Profile"
          />
          <h1 className="mt-6 text-3xl font-bold text-gray-800 dark:text-white">Your Name</h1>
          <p className="text-blue-600 dark:text-blue-400 font-medium mt-2">React Developer</p>
         
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm">
            I build fast, responsive, and modern web applications using React and Tailwind CSS.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 rounded-md text-xs font-bold">REACT</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200 rounded-md text-xs font-bold">VITE</span>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200 rounded-md text-xs font-bold">CI/CD</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App