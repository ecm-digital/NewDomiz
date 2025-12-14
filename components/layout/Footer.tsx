import Link from 'next/link'
import { Button } from '../ui/Button'

export const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Social */}
          <div>
            <h3 className="text-2xl font-bold text-[#00429d] mb-4">New Domiz</h3>
            <p className="text-gray-600 mb-4">
              Twoja zaufana agencja nieruchomości
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Nawigacja</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-600 hover:text-[#00429d]">Strona główna</Link></li>
              <li><Link href="/oferty" className="text-gray-600 hover:text-[#00429d]">Oferty</Link></li>
              <li><Link href="/o-nas" className="text-gray-600 hover:text-[#00429d]">O nas</Link></li>
              <li><Link href="/kontakt" className="text-gray-600 hover:text-[#00429d]">Kontakt</Link></li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Rodzaje nieruchomości</h4>
            <ul className="space-y-2">
              <li><Link href="/oferty?type=APARTMENT" className="text-gray-600 hover:text-[#00429d]">Mieszkania</Link></li>
              <li><Link href="/oferty?type=HOUSE" className="text-gray-600 hover:text-[#00429d]">Domy</Link></li>
              <li><Link href="/oferty?type=LAND" className="text-gray-600 hover:text-[#00429d]">Działki</Link></li>
              <li><Link href="/oferty?type=COMMERCIAL" className="text-gray-600 hover:text-[#00429d]">Komercyjne</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Kontakt</h4>
            <ul className="space-y-2 text-gray-600">
              <li>Email: kontakt@newdomiz.pl</li>
              <li>Telefon: +48 123 456 789</li>
            </ul>
            <Button variant="primary" size="sm" className="mt-4">
              Bezpłatna wycena
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} New Domiz. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/polityka-prywatnosci" className="text-gray-600 hover:text-[#00429d] text-sm">
              Polityka prywatności
            </Link>
            <Link href="/regulamin" className="text-gray-600 hover:text-[#00429d] text-sm">
              Regulamin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

