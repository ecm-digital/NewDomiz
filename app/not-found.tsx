import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Strona nie została znaleziona
      </h2>
      <p className="text-gray-600 mb-8">
        Przepraszamy, strona której szukasz nie istnieje.
      </p>
      <Link href="/">
        <Button variant="primary" size="lg">
          Wróć do strony głównej
        </Button>
      </Link>
    </div>
  )
}

