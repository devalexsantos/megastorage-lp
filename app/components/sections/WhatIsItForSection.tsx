import { SubTitle } from "../ui/SubTitle";
import { Title } from "../ui/Title";
import { Button } from "../ui/Button";
import { Layers, Paintbrush, RefreshCw, ShoppingBag, ShoppingCart, Warehouse } from "lucide-react";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";

export function WhatIsItForSection() {

  const features = [
    {
      title: "Estoques",
      icon: <Warehouse className="w-6 h-6 text-primary-900" />,
      description: "Um espaço na Mega Storage é muito inferior a um aluguel de galpões ou salas comerciais, aqui não existe cobrança de condomínio, IPTU e energia. Você tem total de liberdade para acessar seu box, onde só você tema acesso a ele de forma segura. Está precisando de espaço para seu estoque, vem para Mega, o melhor Self Storage em Salvador."
    },
    {
      title: "E-Commerce",
      icon: <ShoppingCart className="w-6 h-6 text-primary-900" />,
      description: "Não esquecemos também de vocês que trabalham com e-comerce , com um Uma excelente localização que pode ajudar na redução da logística, tendo um local de apoio com salas de reuniões e pontos de trabalho com acesso a internet. A Mega Storage é o seu Self Storage em Salvador."
    },
    {
      title: "Estoques Sazonais",
      icon: <RefreshCw className="w-6 h-6 text-primary-900" />,
      description: "Chegou final de ano? Precisa aumentar seus produtos? Vai fazer uma campanha promocional? Vai chegar uma nova importação? E agora? O que fazer? Onde armazenar os produtos com segurança? A Mega Storage tem a solução em ambientes limpos, arejados e vários tamanhos que se adeque a sua necessidade."
    },
    {
      title: "Organização",
      icon: <Layers className="w-6 h-6 text-primary-900" />,
      description: "A Mega Storage pode se transformar na extensão da sua casa ou escritório e, de uma vez por todas, acabar com o seu problema de falta de espaço e ajudá-lo na organização das suas coisas. Com instalações modernas, limpas, confortáveis e seguras, somos Self Storage em Salvador para você e sua empresa."
    },
    {
      title: "Reforma e Mudanças",
      icon: <Paintbrush className="w-6 h-6 text-primary-900" />,
      description: "Vai reformar e não sabe onde deixar seus móveis e/ou seus pertences? Não fique movendo seus móveis de um ambiente para outro, isso ´pode atrasar sua obra. Temos o espaço ideal para sua tranquilidade. Assim como acomodar todos os objetos de sua mudança."
    },
    {
      title: "Propagandistas e Representantes Comerciais",
      icon: <ShoppingBag className="w-6 h-6 text-primary-900" />,
      description: "Temos também a solução ideal para você que é Representante Comercial, assim como Propagandista da indústria Farmacêutica, aqui vocês podem guardar seus produtos, materiais de propaganda, estoque de amostras grátis. E tudo isso num ambiente limpo e arejado e uma excelente localização, sem contar com nosso espaço de trabalho e sala para reuniões que podem te ajudar nas tarefas diárias."
    }
  ]



  return (
    <section id="vantagens" className="w-full bg-white">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <Title>Para quem serve</Title>
        <SubTitle>Ideal para o que você precisa!</SubTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-start gap-4 p-6 border border-foreground rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-2">
                {feature.icon}
                <h3 className="text-lg font-semibold text-primary-900">{feature.title}</h3>
              </div>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Button label="Solicitar Orçamento"
            href="https://api.whatsapp.com/send?phone=557199643380&text=Ol%C3%A1%2C%20desejo%20reserver%20meu%20espa%C3%A7o!"
            target="_blank"
            color="green"
            icon={<WhatsAppIcon className="w-6 h-6 text-white" />}
          />
        </div>
      </div>
    </section>
  )
}
