import { useState } from 'react'

function Accordion({ answer, index, question }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <article className={`faq-item ${isOpen ? 'is-open' : ''}`}>
      <button
        className="faq-question"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="faq-title">{question}</span>
        <span className="faq-toggle" aria-hidden="true">
        </span>
      </button>
      <div className="faq-answer-wrap" aria-hidden={!isOpen}>
        <p className="faq-answer">{answer}</p>
      </div>
    </article>
  )
}

export default Accordion
