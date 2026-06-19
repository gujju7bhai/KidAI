function Hero({ onEnrollClick }) {
  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-scene">
          <div className="sun"></div>
          <div className="cloud cloud-one"></div>
          <div className="cloud cloud-two"></div>
          <div className="palm palm-left"></div>
          <div className="palm palm-right"></div>

          <div className="hero-sign">
            <span>AI & Robotics</span>
            <strong>Summer Workshop</strong>
            <em>4 weeks online</em>
          </div>

          <div className="robot-buddy">
            <div className="robot-antenna"></div>
            <div className="robot-face">
              <i></i>
              <i></i>
            </div>
            <div className="robot-smile"></div>
          </div>

          <div className="workshop-map">
            <strong>Students build</strong>
            <span>Smart bots</span>
            <span>AI ideas</span>
            <span>Sensor logic</span>
          </div>

          <div className="hero-copy">
            <p>Online live workshop for kids aged 8-14</p>
            <h1>Build, code, and imagine with AI</h1>
            <button
              type="button"
              className="button hero-button"
              onClick={onEnrollClick}
            >
              Enroll Now
            </button>
          </div>
        </div>
      </section>

      <div className="category-rail" aria-label="Workshop categories">
        <a className="category-pill active" href="#details">
          Handpicked Workshop
        </a>
        <a className="category-pill" href="#outcomes">
          AI Learning Outcomes
        </a>
        <a className="category-pill" href="#details">
          Robotics Projects
        </a>
        <a className="category-pill" href="#faq">
          Parent FAQ
        </a>
        <button
          type="button"
          className="category-pill"
          onClick={onEnrollClick}
        >
          Online Registration
        </button>
      </div>
    </>
  )
}

export default Hero
