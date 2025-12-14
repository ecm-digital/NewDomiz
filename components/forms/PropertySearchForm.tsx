'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export function PropertySearchForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    location: 'Warszawa',
    propertyType: 'all',
    priceRange: 'any',
    areaRange: 'any',
    rooms: 'any',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Build search params
    const params = new URLSearchParams()
    
    if (formData.location && formData.location !== '') {
      params.set('city', formData.location)
    }
    
    if (formData.propertyType && formData.propertyType !== 'all') {
      params.set('type', formData.propertyType)
    }
    
    if (formData.priceRange && formData.priceRange !== 'any') {
      if (formData.priceRange.startsWith('800000')) {
        // "Powyżej 800 000 zł"
        params.set('priceMin', '800000')
      } else {
        const [min, max] = formData.priceRange.split('-').map(v => v.trim())
        if (min) params.set('priceMin', min.replace(/\s/g, ''))
        if (max) params.set('priceMax', max.replace(/\s/g, ''))
      }
    }

    if (formData.areaRange && formData.areaRange !== 'any') {
      if (formData.areaRange.startsWith('150')) {
        // "Powyżej 150 m²"
        params.set('areaMin', '150')
      } else {
        const [min, max] = formData.areaRange.split('-').map(v => v.trim())
        if (min) params.set('areaMin', min)
        if (max) params.set('areaMax', max)
      }
    }

    if (formData.rooms && formData.rooms !== 'any') {
      params.set('rooms', formData.rooms)
    }
    
    // Navigate to properties page with search params
    router.push(`/oferty?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
        <div className="space-y-2">
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Lokalizacja
          </label>
          <select
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full h-14 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent text-gray-900 bg-white text-base appearance-none cursor-pointer"
          >
            <option value="Warszawa">Warszawa</option>
            <option value="Kraków">Kraków</option>
            <option value="Wrocław">Wrocław</option>
            <option value="Poznań">Poznań</option>
            <option value="Gdańsk">Gdańsk</option>
            <option value="Łódź">Łódź</option>
            <option value="Katowice">Katowice</option>
            <option value="">Wszystkie miasta</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-2">
            Typ nieruchomości
          </label>
          <select
            id="propertyType"
            value={formData.propertyType || 'all'}
            onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
            className="w-full h-14 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent text-gray-900 bg-white text-base appearance-none cursor-pointer"
          >
            <option value="all">Wszystkie typy</option>
            <option value="APARTMENT">Mieszkanie</option>
            <option value="HOUSE">Dom</option>
            <option value="LAND">Działka</option>
            <option value="COMMERCIAL">Komercyjne</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700 mb-2">
            Zakres cenowy
          </label>
          <select
            id="priceRange"
            value={formData.priceRange || 'any'}
            onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
            className="w-full h-14 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent text-gray-900 bg-white text-base appearance-none cursor-pointer"
          >
            <option value="any">Dowolny</option>
            <option value="0 - 300000">Do 300 000 zł</option>
            <option value="300000 - 500000">300 000 - 500 000 zł</option>
            <option value="500000 - 800000">500 000 - 800 000 zł</option>
            <option value="800000">Powyżej 800 000 zł</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="areaRange" className="block text-sm font-medium text-gray-700 mb-2">
            Powierzchnia
          </label>
          <select
            id="areaRange"
            value={formData.areaRange || 'any'}
            onChange={(e) => setFormData({ ...formData, areaRange: e.target.value })}
            className="w-full h-14 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent text-gray-900 bg-white text-base appearance-none cursor-pointer"
          >
            <option value="any">Dowolna</option>
            <option value="0 - 50">Do 50 m²</option>
            <option value="50 - 75">50 - 75 m²</option>
            <option value="75 - 100">75 - 100 m²</option>
            <option value="100 - 150">100 - 150 m²</option>
            <option value="150">Powyżej 150 m²</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="rooms" className="block text-sm font-medium text-gray-700 mb-2">
            Liczba pokoi
          </label>
          <select
            id="rooms"
            value={formData.rooms || 'any'}
            onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
            className="w-full h-14 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent text-gray-900 bg-white text-base appearance-none cursor-pointer"
          >
            <option value="any">Dowolna</option>
            <option value="1">1 pokój</option>
            <option value="2">2 pokoje</option>
            <option value="3">3 pokoje</option>
            <option value="4">4 pokoje</option>
            <option value="5">5+ pokoi</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-[#00429d] hover:bg-[#003080] text-white font-semibold py-4 px-6 rounded-lg text-lg transition-colors duration-200 shadow-lg"
      >
        Szukaj nieruchomości
      </button>
    </form>
  )
}

