import { ArrowRight, KeyRound, Package2, Phone } from "lucide-react";
import { SubTitle } from "../ui/SubTitle";
import { Title } from "../ui/Title";
import { Button } from "../ui/Button";

export function VideoSection() {
  return (
    <section id="como-funciona" className="w-full flex flex-col justify-center items-center gap-4 py-16 px-4">
      <Title>O melhor Self Storage em Salvador!</Title>
      <SubTitle>Assista o vídeo abaixo e veja como funciona</SubTitle>
      <iframe
        className="w-full h-[300px] md:h-[500px]"
        src="https://player.vimeo.com/video/609797958"
        width="100%"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        title="Vimeo Video"
      ></iframe>
      <div className="w-full flex flex-col md:flex-row justify-center items-center gap-8 mt-0 md:mt-8">
        <div className="flex flex-col gap-4 items-center">
          <span className="rounded-full bg-primary-900 p-3">
            <Package2 className="w-8 h-8 text-white" />
          </span>
          <SubTitle>Separe o que você precisa guardar</SubTitle>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <span className="rounded-full bg-primary-900 p-3">
            <Phone className="w-8 h-8 text-white" />
          </span>
          <SubTitle>Entre em contato e escolha seu box</SubTitle>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <span className="rounded-full bg-primary-900 p-3">
            <KeyRound className="w-8 h-8 text-white" />
          </span>
          <SubTitle>Armazene, tranque e leve a chave!</SubTitle>
        </div>
      </div>
      <div className="mt-6">
        <Button href="/calculadora" label="Calcular Espaço" icon={<ArrowRight />} />
      </div>
    </section>
  )
}
