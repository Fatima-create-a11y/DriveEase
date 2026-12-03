
import { useState } from 'react'
import './ContactSection.css'

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: '',
    }))

    setSubmitted(false)
  }

  function validateForm() {
    const newErrors = {}

    const name = formData.name.trim()
    const email = formData.email.trim()
    const subject = formData.subject.trim()
    const message = formData.message.trim()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!name) {
      newErrors.name = 'Please enter your name.'
    } else if (name.length < 3) {
      newErrors.name = 'Name must contain at least 3 characters.'
    }

    if (!email) {
      newErrors.email = 'Please enter your email address.'
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!subject) {
      newErrors.subject = 'Please enter a subject.'
    } else if (subject.length < 5) {
      newErrors.subject = 'Subject must contain at least 5 characters.'
    }

    if (!message) {
      newErrors.message = 'Please enter your message.'
    } else if (message.length < 10) {
      newErrors.message = 'Message must contain at least 10 characters.'
    }

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validateForm()

    setErrors(validationErrors)
    setSubmitted(false)

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <p className="contact-label">WE ARE HERE FOR YOU</p>

          <h2>
            Let's Start a
            <span>Conversation.</span>
          </h2>

          <p className="contact-subtitle">
            Have a question or need help with your next journey?
            Our team is ready to help you make the right move.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact information */}
          <div className="contact-info-panel">

            <div className="contact-info-top">
              <span className="contact-number">
                01 / CONTACT DRIVE EASE
              </span>

              <h3>
                Your Journey.
                <span>Our Priority.</span>
              </h3>

              <p>
                Whether you need help choosing a vehicle, understanding
                the booking process or managing a rental, we're here
                to make things easier.
              </p>
            </div>

            <div className="contact-info-items">

              <div className="contact-info-item">
                <div className="contact-info-icon">✉</div>
                <div>
                  <h4>Email Support</h4>
                  <p>Questions about bookings and rentals</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">◷</div>
                <div>
                  <h4>Booking Assistance</h4>
                  <p>Help with vehicle selection and reservations</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">⌖</div>
                <div>
                  <h4>Visit Our Office</h4>
                  <p>Contact our team for pickup and return guidance</p>
                </div>
              </div>

            </div>

            <div className="contact-info-bottom">
              <span>DRIVE BEYOND LIMITS</span>
              <div className="contact-decoration">DRIVEEASE</div>
            </div>

          </div>

          {/* Contact form */}
          <div className="contact-form-panel">

            <div className="contact-form-heading">
              <span>02 / SEND US A MESSAGE</span>
              <h3>How can we help?</h3>
              <p>Fill out the form below and tell us what you need.</p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >

              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                  />

                  {errors.name && (
                    <span className="field-error">{errors.name}</span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>

                  <input
                    type="text"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                  />

                  {errors.email && (
                    <span className="field-error">{errors.email}</span>
                  )}
                </div>

              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is your message about?"
                  value={formData.subject}
                  onChange={handleChange}
                  className={errors.subject ? 'input-error' : ''}
                />

                {errors.subject && (
                  <span className="field-error">{errors.subject}</span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                ></textarea>

                {errors.message && (
                  <span className="field-error">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="contact-submit-button">
                Send Message
                <span>↗</span>
              </button>

              {submitted && (
                <p className="contact-success-message" role="status">
                  Thank you! Your form passed frontend validation.
                  Backend submission will be connected later.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection
