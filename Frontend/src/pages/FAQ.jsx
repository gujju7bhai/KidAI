import Accordion from '../components/Accordion'

const faqs = [
  {
    question: 'Does my child need previous coding experience?',
    answer:
      'No. The workshop starts with beginner-friendly concepts and gradually moves into guided AI and robotics projects.',
  },
  {
    question: 'What device is required for the online classes?',
    answer:
      'A laptop or desktop with a stable internet connection is recommended. A tablet can work for viewing, but project work is easier on a computer.',
  },
  {
    question: 'Will students receive support during the workshop?',
    answer:
      'Yes. Students get live guidance during sessions, practice activities, and help while completing their final project.',
  },
]

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="section-heading">
        <p className="eyebrow">FAQ</p>
        <h2>Questions before enrolling</h2>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <Accordion key={faq.question} index={index} {...faq} />
        ))}
      </div>
    </section>
  )
}

export default FAQ
