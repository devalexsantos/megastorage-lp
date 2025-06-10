import { Button } from "../ui/Button";
import { Calculator } from "lucide-react";

export function CalculateYourSpace() {

  return (
    <section className="w-full bg-primary-900">
      <div className="m-auto w-full grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center items-center gap-4 h-auto px-6 py-8">
          <div className="flex flex-col items-center md:items-left gap-4 text-white max-w-md">
            <h1 className="text-4xl font-bold text-center text-white">
              Calcule seu espaço
            </h1>

            <p className="text-center">
              Calcule de forma simples e intuitiva o espaço ideal para o que você precisa. Conheça a nossa Calculadora de Espaço.
            </p>

            <div>
              <Button label="Calcular Espaço" href="/calculadora" color="white" icon={<Calculator />} />
            </div>
          </div>
        </div>
        <div className="h-[450px] overflow-hidden bg-[url(/banner-calcular-espaco.jpg)] bg-no-repeat bg-cover" />
      </div>
    </section>
  )
}
