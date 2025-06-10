import { Menu, Calculator } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";

export function MobileNav() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <div
          className="outline-none flex items-center gap-2 cursor-pointer p-2 border border-primary-900 rounded-lg"
        >
          <Menu className="w-6 h-6 text-primary-900" />
        </div>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="w-full flex flex-col bg-white text-base z-30 p-6 rounded-lg shadow-lg border border-primary-900 mt-4">
          <DropdownMenu.Item asChild>
            <Link href="/#como-funciona" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Como Funciona?
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/#beneficios" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Benefícios
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/#vantagens" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Vantagens
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/#diferenciais" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Diferenciais?
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/#o-que-pode-ser-armazenado" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              O que pode ser armazenado?
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/calculadora" className="w-full flex items-center gap-3 outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Calcular Espaço
              <Calculator className="w-5 h-5 inline-block mr-2" />
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item asChild>
            <Link href="/#duvidas" className="w-full outline-none hover:bg-foreground hover:text-primary-900 rounded p-2">
              Dúvidas
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
