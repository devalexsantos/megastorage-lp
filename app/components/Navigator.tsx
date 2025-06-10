import Link from 'next/link';
import Image from 'next/image';
import { SolutionsDropdown } from './SolutionsDropdown';
import { MobileNav } from './MobileNav';

export function Navigator() {
  return (
    <div className="w-full shadow-lg p-4 z-10 bg-white fixed">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-6xl flex justify-between">
          <Link href="/" className="flex items-center">
            <Image src="/logo-mega-300.png" alt="Logo Mega Storage" width={300} height={65} />
          </Link>

          <nav className="hidden md:flex w-full justify-end">
            <ul className="flex items-center justify-end gap-3 text-primary-900">
              <li><Link href="/#como-funciona">Como Funciona?</Link></li>
              <li><SolutionsDropdown /></li>
              <li><Link href="/calculadora">Calcular Espaço</Link></li>
              <li><Link href="/#duvidas">Dúvidas</Link></li>
              <li><Link href="#contato">Contato</Link></li>
            </ul>
          </nav>
          <div className="flex items-center md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </div>
  )
}
