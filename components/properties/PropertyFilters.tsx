'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export function PropertyFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    type: searchParams.get('type') || '',
    transactionType: searchParams.get('transactionType') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    areaMin: searchParams.get('areaMin') || '',
    areaMax: searchParams.get('areaMax') || '',
    rooms: searchParams.get('rooms') || '',
  })

  const [showAdvanced, setShowAdvanced] = useState(false)

  const applyFilters = () => {
    const params = new URLSearchParams()
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      }
    })
    
    router.push(`/oferty?${params.toString()}`)
  }

  const clearFilters = () => {
    setFilters({
      city: '',
      type: '',
      transactionType: '',
      priceMin: '',
      priceMax: '',
      areaMin: '',
      areaMax: '',
      rooms: '',
    })
    router.push('/oferty')
  }

  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Filtruj oferty</h2>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-[#00429d] hover:text-[#003080] text-sm font-medium"
        >
          {showAdvanced ? 'Ukryj filtry zaawansowane' : 'Pokaż więcej filtrów'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Lokalizacja */}
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
            Miasto
          </label>
          <select
            id="city"
            value={filters.city}
            onChange={(e) => updateFilter('city', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
          >
            <option value="">Wszystkie miasta</option>
            <option value="Warszawa">Warszawa</option>
            <option value="Kraków">Kraków</option>
            <option value="Wrocław">Wrocław</option>
            <option value="Poznań">Poznań</option>
            <option value="Gdańsk">Gdańsk</option>
            <option value="Łódź">Łódź</option>
            <option value="Katowice">Katowice</option>
          </select>
        </div>

        {/* Typ nieruchomości */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Typ nieruchomości
          </label>
          <select
            id="type"
            value={filters.type}
            onChange={(e) => updateFilter('type', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
          >
            <option value="">Wszystkie typy</option>
            <option value="APARTMENT">Mieszkanie</option>
            <option value="HOUSE">Dom</option>
            <option value="LAND">Działka</option>
            <option value="COMMERCIAL">Komercyjne</option>
          </select>
        </div>

        {/* Typ transakcji */}
        <div>
          <label htmlFor="transactionType" className="block text-sm font-medium text-gray-700 mb-2">
            Typ oferty
          </label>
          <select
            id="transactionType"
            value={filters.transactionType}
            onChange={(e) => updateFilter('transactionType', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
          >
            <option value="">Sprzedaż i wynajem</option>
            <option value="SALE">Sprzedaż</option>
            <option value="RENT">Wynajem</option>
          </select>
        </div>

        {/* Liczba pokoi */}
        <div>
          <label htmlFor="rooms" className="block text-sm font-medium text-gray-700 mb-2">
            Liczba pokoi
          </label>
          <select
            id="rooms"
            value={filters.rooms}
            onChange={(e) => updateFilter('rooms', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
          >
            <option value="">Dowolna</option>
            <option value="1">1 pokój</option>
            <option value="2">2 pokoje</option>
            <option value="3">3 pokoje</option>
            <option value="4">4 pokoje</option>
            <option value="5">5+ pokoi</option>
          </select>
        </div>
      </div>

      {/* Zaawansowane filtry */}
      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pt-4 border-t border-gray-200">
          {/* Cena od-do */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cena (zł)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Od"
                value={filters.priceMin}
                onChange={(e) => updateFilter('priceMin', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Do"
                value={filters.priceMax}
                onChange={(e) => updateFilter('priceMax', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
              />
            </div>
          </div>

          {/* Powierzchnia od-do */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Powierzchnia (m²)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Od"
                value={filters.areaMin}
                onChange={(e) => updateFilter('areaMin', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Do"
                value={filters.areaMax}
                onChange={(e) => updateFilter('areaMax', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00429d] focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}

      {/* Przyciski akcji */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={applyFilters}
          className="flex-1 bg-[#00429d] hover:bg-[#003080] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          Zastosuj filtry
        </button>
        <button
          onClick={clearFilters}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          Wyczyść
        </button>
      </div>

      {/* Aktywne filtry */}
      {Object.values(filters).some(v => v) && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Aktywne filtry:</p>
          <div className="flex flex-wrap gap-2">
            {filters.city && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.city}
                <button
                  onClick={() => updateFilter('city', '')}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
            {filters.type && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.type === 'APARTMENT' ? 'Mieszkanie' : filters.type === 'HOUSE' ? 'Dom' : filters.type === 'LAND' ? 'Działka' : 'Komercyjne'}
                <button
                  onClick={() => updateFilter('type', '')}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
            {filters.transactionType && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.transactionType === 'SALE' ? 'Sprzedaż' : 'Wynajem'}
                <button
                  onClick={() => updateFilter('transactionType', '')}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
            {filters.rooms && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.rooms} {filters.rooms === '1' ? 'pokój' : 'pokoje'}
                <button
                  onClick={() => updateFilter('rooms', '')}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
            {(filters.priceMin || filters.priceMax) && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.priceMin && `od ${parseInt(filters.priceMin).toLocaleString('pl-PL')} zł`}
                {filters.priceMin && filters.priceMax && ' - '}
                {filters.priceMax && `do ${parseInt(filters.priceMax).toLocaleString('pl-PL')} zł`}
                <button
                  onClick={() => {
                    updateFilter('priceMin', '')
                    updateFilter('priceMax', '')
                  }}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
            {(filters.areaMin || filters.areaMax) && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#00429d] text-white">
                {filters.areaMin && `od ${filters.areaMin} m²`}
                {filters.areaMin && filters.areaMax && ' - '}
                {filters.areaMax && `do ${filters.areaMax} m²`}
                <button
                  onClick={() => {
                    updateFilter('areaMin', '')
                    updateFilter('areaMax', '')
                  }}
                  className="ml-2 hover:text-gray-200"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
