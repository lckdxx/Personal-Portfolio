import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import ScrollToHash from './components/routing/ScrollToHash.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectPlaceholderPage from './pages/ProjectPlaceholderPage.jsx'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-page text-foreground">
        <Navbar />
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects/hazora"
            element={<ProjectPlaceholderPage title="HAZORA" />}
          />
          <Route
            path="/projects/far-robotics"
            element={<ProjectPlaceholderPage title="F.A.R. Robotics" />}
          />
          <Route
            path="*"
            element={<ProjectPlaceholderPage title="Page not found" notFound />}
          />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
