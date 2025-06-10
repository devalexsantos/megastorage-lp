import { Button } from "../ui/Button";
import { SubTitle } from "../ui/SubTitle";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";

export function WhatCannotBeStored() {

  const cannotBeStored = [
    {
      title: "Objetos Inflamáveis",
      description: "Mesmo tendo sistema de combate ao incêndio, empresas como a Mega Storage não permitem o armazenamento desse tipo de objeto, para que a segurança fique em 1º lugar, tanto das pessoas, quanto dos itens que estão armazenados em nossos boxes.",
      image: "/what-cannot-be-stored/inflamavel.png"
    },
    {
      title: "Plantas",
      description: "Elas são seres vivos, por isso, a solução de self storage não é a ideal para a sobrevivência dela, pois os boxes são fechados e não possuem a luz solar.",
      image: "/what-cannot-be-stored/plantas.png",
    },
    {
      title: "Alimentos Perecíveis",
      description: "Por conta de seu prazo de validade, se fossem armazenados em boxes, atrairiam roedores, mesmo em boxes como os da Mega Storage, que são frequentemente dedetizados.",
      image: "/what-cannot-be-stored/alimentos-pereciveis.png"
    },
    {
      title: "Medicamentos",
      description: "Para não alterar sua composição, os medicamentos possuem regras para o seu armazenamento, no qual o self storage não é o adequado.",
      image: "/what-cannot-be-stored/medicamentos.png"
    },
    {
      title: "Produtos Tóxicos e Químicos",
      description: "Produtos como de limpeza não são permitidos armazenar, pois podem comprometer a segurança dos objetos que também estão armazenados e das pessoas.",
      image: "/what-cannot-be-stored/produtos-toxicos.png"
    }
  ]


  return (
    <section className="w-full bg-white text-base">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <h1 className="text-4xl font-bold text-center text-base">
          O que <span className="text-primary-900">não pode</span> ser armazenado em um Self Storage?
        </h1>
        <SubTitle>As empresas de self storage não permitem o armazenamento de alguns itens em seus boxes pois podem comprometer a segurança de funcionários da própria empresa e também danificar todos os objetos que estão armazenados. São eles:</SubTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {cannotBeStored.map((item, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md flex flex-col items-center">
              <img src={item.image} alt={item.title} className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-700 text-center">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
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
