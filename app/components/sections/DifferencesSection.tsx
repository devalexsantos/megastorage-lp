import { SubTitle } from "../ui/SubTitle";
import { Title } from "../ui/Title";
import { Button } from "../ui/Button";
import { ArrowRight, Boxes, Cctv, LampDesk, ReceiptText, UsersRound, Wifi } from "lucide-react";

export function DifferencesSection() {
  const differences = [
    {
      title: "Vigilância 24h",
      icon: <Cctv className="w-6 h-6 text-primary-900" />
    },
    {
      title: "Wi-Fi",
      icon: <Wifi className="w-6 h-6 text-primary-900" />
    },
    {
      title: "Salas de Reunião",
      icon: <UsersRound className="w-6 h-6 text-primary-900" />
    },
    {
      title: "Pontos para Trabalho",
      icon: <LampDesk className="w-6 h-6 text-primary-900" />
    },
    {
      title: "Boxes individuais de 1m² até 53m²",
      icon: <Boxes className="w-6 h-6 text-primary-900" />
    },
    {
      title: "Contratos mensais e sem multa de rescisão",
      icon: <ReceiptText className="w-6 h-6 text-primary-900" />
    }
  ]


  return (
    <section id="diferenciais" className="w-full bg-foreground">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <Title>Diferenciais</Title>
        <SubTitle>Somos o melhor Self Storage em Salvador!</SubTitle>

        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6">
          {differences.map((difference, index) => (
            <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md w-full md:w-1/3">
              <div className="flex items-center justify-center">
                {difference.icon}
              </div>
              <span className="text-lg font-semibold text-base">{difference.title}</span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Button label="Reservar meu espaço agora!" href="#contato" icon={<ArrowRight />} />
        </div>
      </div>
    </section>
  )
}
