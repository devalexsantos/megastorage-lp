import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center ">
        <div className="p-3 bg-white rounded-lg">
          <Image
            src="/logo-mega-1.png"
            alt="Mega Storage Logo"
            width={199}
            height={146}
            priority
          />
        </div>
        <div className="flex flex-col gap-4 text-center font-[family-name:var(--font-geist-mono)]">
          <p>Nosso site está em manutenção para proporcionar uma melhor experiência para você!</p>
          <p>Enquanto isso por favor entre em contato conosco pelo telefone ou whatsapp:</p>
        </div>

        <div className="flex gap-4 items-center flex-col">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-green-700 text-white gap-2 hover:shadow-lg font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://wa.me/5571999643380"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>WhatsApp:</span>
            <span>(71) 99964-3380</span>
          </a>
          <span>Clique no botão acima para iniciar uma conversa no WhatsApp.</span>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <span>Mega Storage @ 2025</span>
      </footer>
    </div>
  );
}
