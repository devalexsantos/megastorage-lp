import { WhatsAppIcon } from "../../icons/WhatsAppIcon";
import { Button } from "../../ui/Button";

export function Slide1() {
  return (
    <div className="flex w-full bg-primary-700 items-center justify-center h-full text-white py-8 px-14">
      <div className="max-w-6xl flex flex-col gap-8">
        <h1 className="text-5xl font-bold">Para sua empresa</h1>
        <div className="flex flex-col">
          <p>Nós temos a solução ideal para você sua empresa.</p>
          <p className="max-w-lg">Faça um orçamento no melhor Self Storage de Salvador agora de forma simples, prática e descomplicada.</p>
        </div>
        <div>
          <Button
            label="Solicite um Orçamento"
            href="https://api.whatsapp.com/send?phone=557199643380&text=Ol%C3%A1%2C%20desejo%20reserver%20meu%20espa%C3%A7o!"
            target="_blank"
            color="green"
            icon={<WhatsAppIcon className="w-6 h-6 text-white" />}
          />
        </div>
      </div>
    </div>
  );
}
