import { useState } from 'react'
import Details from './pages/Details'
import FAQ from './pages/FAQ'
import Hero from './pages/Hero'
import Outcome from './pages/Outcome'
import RegistrationForm from './pages/RegistrationForm'

function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)

  function openRegistration() {
    setIsRegistrationOpen(true)
  }

  function closeRegistration() {
    setIsRegistrationOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <div className="announcement">
          <div>
            <strong>AI & Robotics Summer 2026 - Now Open!</strong>
            <span>Limited seats for ages 8-14. Early enrollments get priority access.</span>
          </div>
          <button type="button" onClick={openRegistration}>
            Enroll Now
          </button>
        </div>

        <nav className="navbar" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Kidrove home">
            <span>K</span>
            <span>i</span>
            <span>D</span>
            <span>Ai</span>
          </a>

          <div className="nav-links">
            <a href="#details">Workshop Details</a>
            <a href="#outcomes">Outcomes</a>
            <a href="#faq">FAQ</a>
            <button type="button" onClick={openRegistration}>
              Register
            </button>
          </div>

          <div className="nav-actions">
            <button type="button" aria-label="Search">
              Search
            </button>
            <button
              type="button"
              className="login-button"
              onClick={openRegistration}
            >
              Login
            </button>
          </div>
        </nav>
      </header>

      <main>
        <Hero onEnrollClick={openRegistration} />
        <Details />
        <Outcome />
        <FAQ />
        <RegistrationForm
          isOpen={isRegistrationOpen}
          onClose={closeRegistration}
          onOpen={openRegistration}
        />
      </main>
    </>
  )
}

export default App
