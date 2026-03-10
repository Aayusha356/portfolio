import React, { useState } from 'react'
import { Send } from 'lucide-react'
import aayusha from '../assets/aayusha.png'

const INITIAL_FORM_DATA = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
}

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: 'idle', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: 'idle', message: '' })

    try {
      const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '/api/send'

      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          source: 'portfolio-contact-page',
        }),
      })

      if (!response.ok) {
        if (response.status === 404 && contactEndpoint === '/api/send') {
          throw new Error(
            'API route /api/send was not found. Run with `vercel dev` locally or deploy to Vercel.',
          )
        }

        let errorMessage = 'Failed to send message. Please try again.'

        try {
          const result = await response.json()
          if (result?.errors?.[0]?.message) {
            errorMessage = result.errors[0].message
          } else if (result?.error) {
            errorMessage = result.error
          }
        } catch {
          // Ignore JSON parse errors and use fallback message.
        }

        throw new Error(errorMessage)
      }

      setSubmitStatus({
        type: 'success',
        message: 'Thanks for reaching out! Your message has been sent.',
      })
      setFormData(INITIAL_FORM_DATA)
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 border focus:border-orange-500 ${
    darkMode
      ? 'bg-gray-700/60 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-700'
      : 'bg-gray-100 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
  }`

  return (
    <section
      id="contact"
      className={`min-h-screen py-20 px-4 sm:px-6 flex flex-col items-center justify-center ${
        darkMode ? '' : 'bg-gray-50'
      }`}
    >
      {/* Header */}
      <div className="text-center mb-14" data-aos="fade-up">
        <h2
          className={`text-4xl sm:text-5xl font-bold mb-3 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Get In{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            Touch
          </span>
        </h2>
        <p
          className={`text-base sm:text-lg ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          Let's discuss your project
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Illustration */}
        <div
          className="flex justify-center lg:justify-end"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <img
            src={aayusha}
            alt="Contact illustration"
            loading="lazy"
            decoding="async"
            className="w-[22rem] sm:w-[27rem] lg:w-[31rem] xl:w-[36rem] object-contain drop-shadow-2xl"
          />
        </div>

        {/* Form Card */}
        <div
          data-aos="fade-left"
          data-aos-delay="300"
          className={`w-full rounded-2xl p-6 sm:p-8 border ${
            darkMode
              ? 'bg-gray-800/60 border-gray-700'
              : 'bg-white border-gray-200 shadow-xl'
          }`}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
                disabled={isSubmitting}
                className={inputClass}
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
                disabled={isSubmitting}
                className={inputClass}
              />
            </div>

            {/* Email */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              disabled={isSubmitting}
              className={inputClass}
            />

            {/* Phone */}
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              disabled={isSubmitting}
              className={inputClass}
            />

            {/* Message */}
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              disabled={isSubmitting}
              className={`${inputClass} resize-none`}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            {submitStatus.type !== 'idle' && (
              <p
                className={`text-sm text-center ${
                  submitStatus.type === 'success' ? 'text-green-500' : 'text-red-500'
                }`}
                aria-live="polite"
              >
                {submitStatus.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

