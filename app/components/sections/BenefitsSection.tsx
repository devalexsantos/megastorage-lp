import Image from "next/image";
import { SubTitle } from "../ui/SubTitle";
import { Title } from "../ui/Title";
import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";

export function BenefitsSection() {
  return (
    <section id="beneficios" className="w-full bg-foreground">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <Title>Benefícios</Title>
        <SubTitle>Veja como é simples!</SubTitle>

        <div className="flex flex-col md:flex-row gap-10 mt-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <Image src="/beneficios-para-voce.jpg" alt="Benefícios para você" width={300} height={300} className="rounded-lg shadow-lg" />
            <SubTitle>Excelente para Você</SubTitle>
            <p className="text-base">
              Para quem está de mudança, vai viajar a trabalho ou para um intercâmbio, tem uma coleção que já não cabe mais em casa ou se o apartamento ficou pequeno? A Mega Storage é a melhor opção de Self Storage em Salvador.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 text-center">
            <Image src="/ideal-para-sua-empresa.jpg" alt="Benefícios para você" width={300} height={300} className="rounded-lg shadow-lg" />
            <SubTitle>Ideal para sua Empresa</SubTitle>
            <p className="text-base">
              Diversos tamanhos de boxes, segurança 24 horas e contrato sem burocracia. Possuímos espaços para grandes estoques ou somente um arquivo. Faça da mega Storage a extensão da sua empresa.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 text-center">
            <Image src="/perfeito-para-logistica.jpg" alt="Benefícios para você" width={300} height={300} className="rounded-lg shadow-lg" />
            <SubTitle>Perfeito para Logística</SubTitle>
            <p className="text-base">
              Diversos tamanhos de boxes, segurança 24 horas e contrato sem burocracia. Possuímos espaços para grandes estoques ou somente um arquivo. Faça da mega Storage a extensão da sua empresa.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Button label="Calcular Espaço" href="/calculadora" icon={<ArrowRight />} />
        </div>
      </div>
    </section>
  )
}
