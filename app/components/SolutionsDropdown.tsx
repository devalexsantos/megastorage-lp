import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";

export function SolutionsDropdown() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="outline-none flex items-center gap-2 cursor-pointer">
        <span>Soluções</span>
        <ChevronDown className="w-4 h-4 text-primary-900" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="w-full flex flex-col bg-white text-base z-30 p-6 rounded-lg shadow-lg border border-primary-900 mt-4">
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
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
