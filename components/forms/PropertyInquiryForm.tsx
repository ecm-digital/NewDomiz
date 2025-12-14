'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

interface PropertyInquiryFormProps {
  propertyId: string
}

export const PropertyInquiryForm: React.FC<PropertyInquiryFormProps> = ({ propertyId }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    gdpr: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          propertyId,
          type: 'INQUIRY',
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          gdpr: false,
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        label="Imię i nazwisko"
        required
        placeholder="Jan Kowalski"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <Input
        name="email"
        type="email"
        label="Email"
        required
        placeholder="jan@example.com"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <Input
        name="phone"
        type="tel"
        label="Telefon"
        placeholder="+48 123 456 789"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Wiadomość
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d]"
          placeholder="Twoja wiadomość..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>
      <div className="flex items-start">
        <input
          type="checkbox"
          id="gdpr"
          name="gdpr"
          required
          checked={formData.gdpr}
          onChange={(e) => setFormData({ ...formData, gdpr: e.target.checked })}
          className="mt-1 mr-2"
        />
        <label htmlFor="gdpr" className="text-sm text-gray-600">
          Akceptuję{' '}
          <a href="/polityka-prywatnosci" className="text-[#00429d] hover:underline">
            politykę prywatności
          </a>
        </label>
      </div>
      {submitStatus === 'success' && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
          Zapytanie zostało wysłane! Skontaktujemy się z Tobą wkrótce.
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
          Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie.
        </div>
      )}
      <Button
        type="submit"
        variant="primary"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Wysyłanie...' : 'Wyślij zapytanie'}
      </Button>
    </form>
  )
}

