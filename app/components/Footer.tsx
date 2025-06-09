import Link from "next/link";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { Mail } from "lucide-react";
import GoogleMapEmbed from "./GoogleMapEmbed";

export function Footer() {

  const date = new Date();
  const year = date.getFullYear();

  return (
    <footer id="contato" className="w-full bg-primary-900 text-white flex flex-col">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <h1 className="text-4xl font-bold text-white text-base text-center">
          Como podemos te ajudar?
        </h1>
        <h2 className="text-lg font-semibold text-center text-white max-w-xl">
          Entre em contato agora conosco através de nossos canais de atendimento. Será um prazer te ajudar!
        </h2>
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8">
          <Link
            href="https://api.whatsapp.com/send?phone=557199643380&text=Ol%C3%A1%2C%20desejo%20reserver%20meu%20espa%C3%A7o!"
            className="flex flex-col gap-3 cursor-pointer items-center"
          >
            <WhatsAppIcon className="w-16 h-16 text-white" />
            <span className="font-semibold">(71) 99964-3380</span>
          </Link>
          <Link
            href="https://api.whatsapp.com/send?phone=557199643380&text=Ol%C3%A1%2C%20desejo%20reserver%20meu%20espa%C3%A7o!"
            className="flex flex-col gap-3 cursor-pointer items-center"
          >
            <Mail className="w-16 h-16 text-white" />
            <span className="font-semibold">(71) 99964-3380</span>
          </Link>
        </div>
      </div>
      <div className="m-auto w-full max-w-5xl text-base flex flex-col items-center gap-4 px-8 rounded-lg">
        <div className="w-full flex flex-col md:flex-row items-start gap-4">
          <div className="w-full flex flex-col gap-4 bg-white rounded-lg p-8">
            <h3 className="text-xl font-bold">Mega Storage</h3>
            <span className="font-bold">Endereço</span>
            <ul className="text-sm">
              <li>Av Jequitaia, 104</li>
              <li>Água de Meninos</li>
              <li>Salvador/BA</li>
              <li>CEP: 40411-120</li>
            </ul>
            <div className="flex flex-col gap-1">
              <span className="font-bold">Telefone</span>
              <span>(71) 99964-3380</span>
            </div>
          </div>

          <div className="w-full flex flex-col gap-4 bg-white rounded-lg p-8">
            <h3 className="text-xl font-bold">All Storage</h3>
            <span className="font-bold">Endereço</span>
            <ul className="text-sm">
              <li>Av Gonçalo Rolemberg Leite, 278</li>
              <li>Pereira Lobo</li>
              <li>Aracaju/SE</li>
              <li>CEP: 49052-225</li>
            </ul>
            <div className="flex flex-col gap-1">
              <span className="font-bold">Telefone</span>
              <span>(79) 99878-1271</span>
            </div>
          </div>

          <div className="w-full flex flex-col gap-4 border border-white border-2 rounded-lg bg-primary-700 p-8 text-white">
            <h3 className="text-xl font-bold">Horários de Funcionamento</h3>
            <span className="font-bold">Segunda a Sexta</span>
            <ul className="text-sm">
              <li>– 8:00h ás 11:00h</li>
              <li>– 13:00h ás 17:00h</li>
            </ul>
            <span className="font-bold">Sábado e Domingo</span>
            <ul className="text-sm">
              <li>– 8:00h ás 12:00h</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="m-auto w-full max-w-5xl text-base flex flex-col items-center gap-4 rounded-lg bg-white mt-10 overflow-hidden mb-8">
        <GoogleMapEmbed className="w-full" />
      </div>
      <div className="flex items-center justify-center bg-primary-700 p-4 text-sm">
        <span className="text-white">
          Mega Storage &copy; {year} - Todos os direitos reservados.
        </span>
      </div>
    </footer>
  )
}
