import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PortfolioProvider } from './context/PortfolioContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Expertise from './components/Expertise'
import Studios from './components/Studios'
import Feedback from './components/Feedback'
import Contact from './components/Contact'
import AdminDashboard from './components/AdminDashboard'

function PortfolioPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Story />
      <Expertise />
      <Studios />
      <Feedback />
      <Contact />
    </>
  )
}

function App() {
  return (
    <PortfolioProvider>
      <Router>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </PortfolioProvider>
  )
}

export default App
