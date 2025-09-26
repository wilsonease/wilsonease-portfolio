'use client'

import { useState } from 'react'
import { Send, CheckCircle, X } from 'lucide-react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false
  })

  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    
    // Clear error when user starts typing
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: false
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form
    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim(),
      message: !formData.message.trim()
    }
    
    setErrors(newErrors)
    
    // If no errors, submit form
    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setIsSubmitting(true)
      try {
        // Use Web3Forms (free service that sends emails directly)
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            access_key: '53ada569-2baa-47ab-adb3-9b93c01f36b7',
            name: formData.name,
            email: formData.email,
            message: formData.message,
            to: 'wilsonease@gmail.com',
            subject: `New Contact Form Message from ${formData.name}`,
            from_name: 'Portfolio Contact Form',
            replyto: formData.email
          })
        })

        const result = await response.json()
        
        if (result.success) {
          setFormData({ name: '', email: '', message: '' })
          setShowConfirmation(true)
          setTimeout(() => setShowConfirmation(false), 5000) // Hide after 5 seconds
        } else {
          throw new Error('Failed to send message')
        }
        
      } catch (error) {
        console.error('Error sending email:', error)
        alert('Sorry, there was an error sending your message. Please try again or contact me directly.')
      } finally {
        setIsSubmitting(false)
        
        // Fallback to mailto if API fails
        const subject = encodeURIComponent(`New Contact Form Message from ${formData.name}`)
        const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
        `)
        
        const mailtoLink = `mailto:wilsonease@gmail.com?subject=${subject}&body=${body}`
        window.open(mailtoLink, '_self')
        
        alert('Message will be sent through your email client. Please send it from there.')
      }
    }
  }

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-lg font-bold uppercase tracking-wider mb-1" style={{ color: '#228be6' }}>CONTACT</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight whitespace-nowrap">
            Interested in working together? Let's talk!
          </h2>
        </div>

        {/* Contact Form Container */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 shadow-2xl" style={{ backgroundColor: 'rgba(51,154,240,0.8)' }}>
            <h3 className="text-3xl font-bold mb-8 text-center text-white">Contact Me</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name Input */}
              <div className="flex justify-center">
                <div className="relative w-3/4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-b-2 border-[#357ABD] text-black font-medium focus:outline-none focus:border-white transition-colors duration-200 peer"
                    style={{ backgroundColor: 'rgba(231,245,255,0.8)' }}
                  />
                  <label 
                    className={`absolute left-4 transition-all duration-200 pointer-events-none font-bold ${
                      formData.name 
                        ? 'text-sm text-black -top-5' 
                        : 'text-black text-base top-2 peer-focus:text-sm peer-focus:text-black peer-focus:-top-5'
                    }`}
                  >
                    Name:
                  </label>
                  {errors.name && (
                    <div className="mt-2 px-3 py-2 bg-red-50 border-l-4 border-red-400 shadow-sm">
                      <p className="text-red-700 text-sm font-medium flex items-center">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        Please include your name
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Email Input */}
              <div className="flex justify-center">
                <div className="relative w-3/4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-b-2 border-[#357ABD] text-black font-medium focus:outline-none focus:border-white transition-colors duration-200 peer"
                    style={{ backgroundColor: 'rgba(231,245,255,0.8)' }}
                  />
                  <label 
                    className={`absolute left-4 transition-all duration-200 pointer-events-none font-bold ${
                      formData.email 
                        ? 'text-sm text-black -top-5' 
                        : 'text-black text-base top-2 peer-focus:text-sm peer-focus:text-black peer-focus:-top-5'
                    }`}
                  >
                    Email:
                  </label>
                  {errors.email && (
                    <div className="mt-2 px-3 py-2 bg-red-50 border-l-4 border-red-400 shadow-sm">
                      <p className="text-red-700 text-sm font-medium flex items-center">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        Please include your email
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Message Textarea */}
              <div className="flex justify-center">
                <div className="w-3/4">
                  <textarea
                    name="message"
                    placeholder="Type your message here..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border-b-2 border-[#357ABD] placeholder-gray-500 text-black font-medium resize-none focus:outline-none focus:border-white transition-colors duration-200"
                    style={{ backgroundColor: 'rgba(231,245,255,0.8)' }}
                  />
                  {errors.message && (
                    <div className="mt-2 px-3 py-2 bg-red-50 border-l-4 border-red-400 shadow-sm">
                      <p className="text-red-700 text-sm font-medium flex items-center">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        Please include your message
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 flex justify-center">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`font-bold py-2 px-15 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg transform ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-[#228be6] hover:bg-[#2A5F99] text-white hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  <span>{isSubmitting ? 'SENDING...' : 'SEND'}</span>
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Beautiful Confirmation Message */}
        {showConfirmation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto transform animate-in fade-in duration-300 scale-in">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Thank you for reaching out! I've received your message and will get back to you as soon as possible.
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="bg-[#228be6] hover:bg-[#1a6bb8] text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
                  >
                    <span>Great!</span>
                  </button>
                </div>
              </div>
              <button
                onClick={() => setShowConfirmation(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
