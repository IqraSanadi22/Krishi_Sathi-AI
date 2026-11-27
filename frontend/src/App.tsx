import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import type { Language } from './types'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import DetectPage from './pages/DetectPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const [language, setLanguage] = useState<Language>('en')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="flex-1">
        <Routes>
          <Route path="/"       element={<HomePage language={language} />} />
          <Route path="/detect" element={<DetectPage language={language} />} />
          <Route path="/about"  element={<AboutPage language={language} />} />
          <Route path="*"       element={
            <div className="flex flex-col items-center justify-center min-h-96 text-center px-4">
              <h1 className="text-4xl font-bold text-gray-300 mb-4">404</h1>
              <p className="text-gray-500 mb-6">Page not found.</p>
              <a href="/" className="btn-primary">Go Home</a>
            </div>
          } />
        </Routes>
      </main>

      <Footer language={language} />
    </div>
  )
}
