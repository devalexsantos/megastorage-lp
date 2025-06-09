import Image from 'next/image';
import Carousel from './Carousel/Carousel';
import { SolutionsDropdown } from './SolutionsDropdown';

export function Header() {

  return (
    <header className="w-full flex flex-col">
      <div className="w-full shadow-lg p-4 z-10 bg-white">
        <div className="w-full flex justify-center">
          <div className="w-full max-w-6xl flex justify-between">
            <Image src="/logo-mega-300.png" alt="Logo Mega Storage" width={300} height={65} />

            <nav className="hidden md:flex w-full justify-end">
              <ul className="flex items-center justify-end gap-3 text-primary-900">
                <li>Sobre Nós</li>
                <li>Como Funciona?</li>
                <li><SolutionsDropdown /></li>
                <li>Calcular Espaço</li>
                <li>Dúvidas</li>
                <li>Contato</li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div className="w-full mt-[-20px]">
        <Carousel />
      </div>
    </header>
  )
}
