import { Button } from "../ui/Button";
import { SubTitle } from "../ui/SubTitle";

export function WhatCanBeStored() {

  const canBeStored = [
    {
      title: "Móveis",
      description: "Os boxes acomodam muito bem móveis e acessórios de casa e escritórios. A opção é ideal para quem está reformando ou está em processo de mudança, assim como em viagens longas ou simplesmente para desocupar espaço enquanto estão em desuso O armazenamento dos móveis em um self storage é feito de forma segura, além disso, a All Storage dedetiza frequentemente todos os seus boxes, dando aos móveis mais vida útil. Tudo isso num box privativo.",
      image: "/what-can-be-stored/poltrona.png"
    },
    {
      title: "Estoque",
      description: "Ideal para empresários que trabalham com e-commerce e não têm muito espaço disponível para armazenar mercadorias e estoque. Outra opção bastante interessante é para lojistas que precisam de espaço na hora de guardar a remessa de mercadorias da próxima estação ou até mesmo organizar embalagens e possíveis brindes. Torna-se uma extensão do comércio sem utilizar o espaço físico do local, garantindo maior e melhor aproveitamento do ponto comercial, possibilitando redução de custos nas despesas.",
      image: "/what-can-be-stored/carrinho-de-mao.png"
    },
    {
      title: "Documentos",
      description: "De acordo com a legislação, é aconselhável guardar recibos e documentos de 5 a 10 anos, e nesse período muitas empresas optam por armazenar esse tipo de material em self storages, já que a quantidade costuma ser alta e ocupar muito espaço.",
      image: "/what-can-be-stored/caixa-de-entrada.png"
    },
    {
      title: "Objetos Pessoais",
      description: "No self storage é possível armazenar todo tipo de objeto pessoal: roupas, livros, brinquedos, enfeites, trabalhos escolares, recordações, equipamentos eletrônicos, equipamentos esportivos, documentos, coleções e até equipamentos de trabalho e hobbies com total segurança, porque só você terá a chave e o acesso aos seus objetos.",
      image: "/what-can-be-stored/lidar-com.png"
    }
  ]


  return (
    <section className="w-full bg-white">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <h1 className="text-4xl font-bold text-center text-base">
          O que <span className="text-primary-900">pode</span> ser armazenado em um Self Storage?
        </h1>
        <SubTitle>Mesmo sendo um aluguel de espaço, não é permitido o armazenamento de qualquer objeto, as empresas de self storage possui regulamentos e regras, para que nenhum objeto perigoso, que compromete a segurança de todos seja armazenado.</SubTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {canBeStored.map((item, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md flex flex-col items-center">
              <img src={item.image} alt={item.title} className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-700 text-center">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Button label="Solicitar Orçamento" href="/" color="green" />
        </div>

      </div>
    </section>
  )
}
