const outcomes = [
  'Understand basic AI concepts with kid-friendly examples and mini projects.',
  'Build logic for robots using sequencing, conditions, loops, and events.',
  'Explore sensors, motors, automation, and real-world robotics workflows.',
  'Create simple AI-powered ideas such as smart assistants and recognition demos.',
  'Improve problem solving, computational thinking, and project presentation skills.',
  'Complete a final showcase project to share with family and mentors.',
]

function Outcome() {
  return (
    <section className="section outcomes-section" id="outcomes">
      <div className="section-heading">
        <p className="eyebrow">Learning outcomes</p>
        <h2>What students will learn</h2>
      </div>

      <div className="outcome-list">
        {outcomes.map((outcome, index) => (
          <article className="outcome-item" key={outcome}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{outcome}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Outcome
