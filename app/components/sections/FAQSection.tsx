import styles from "./FAQSection.module.css";
import { Title } from "../ui/Title";
import { Button } from "../ui/Button";
import { Calculator, ChevronRight } from "lucide-react";
import { Accordion } from "radix-ui";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@radix-ui/react-accordion";

export function FAQSection() {
  const faq = [
    {
      title: "QUE TIPOS DE MÓVEIS POSSO ARMAZENAR NA MEGA STORAGE?",
      content: `
       <p>Todos os tipos de móveis, tais como armários, armários de cozinha, cristaleiras, camas, berços, cômodas, poltronas, sofás, mesas, cadeiras, racks, escrivaninhas, balcões, prateleiras, etc.</p>
       <p>Os móveis são considerados itens essenciais na composição de uma residência ou empresa. Geralmente selecionados pelo gosto dos proprietários, muitas vezes é criada uma relação de carinho e de cautela, em que tais itens da decoração recebem cuidados específicos para contar com uma longa vida útil.</p>
       <p>Quando o assunto é mudança ou reformas que precisam de mais locais disponíveis dentro do ambiente, é necessário ter espaços que proporcionem a devida proteção para os seus pertences. Sendo assim, o self storage vêm se tornando cada vez mais populares pelo Brasil. Este tipo de serviço pode atender a solicitação de armazenar até mesmo os mobiliários completos de uma grande casa ou empresa.</p>
       <p>Seja para quando se precisa armazenar móveis em casos de falta de espaço dentro do lar, para proteger os itens durante uma reforma ou mudança ou, até mesmo, para guardar os móveis recebidos de presente para auxiliar no início de uma nova vida após o casamento, tal serviço é ideal – e nada melhor que contar com uma empresa especializada, de renome e qualificada, que transmita confiança aos seus clientes.</p>
       <p>O trabalho de self storage em Salvador pode ser encontrado aqui na Mega Storage, que apresenta todas as características que garantem veracidade nas funções oferecidas e tranquilidade a todos os contratantes.</p>
      `
    },
    {
      title: "QUALQUER EMPRESA PODE UTILIZAR O SELF STORAGE?",
      content: `
        <p>Sim, qualquer empresa. Um responsável fica com a chave e o acesso fica disponível a ele ou a quem ele determinar.
          Os itens de estoque podem variar e também podem ser armazenados com o que mais a empresa preferir (mobiliário, materiais promocionais, arquivo morto, documentos, eletrônicos, etc).
        </p>
        <p>
          Comércio e indústrias de todos os tipos precisam de espaço disponível para estocar seus produtos, ao mesmo tempo é necessário que tenham acesso a tais itens de maneira prática e rápida. Quando o ambiente que compõe as empresas não é suficiente é hora de procurar a Mega Storage que é especialista no serviço de guarda estoque sempre primando pela qualidade e reconhecimento de seus serviços.
        </p>
        <p>
          Para auxiliar e garantir a eficácia das empresas do ramo de vendas, importação e exportação, que precisam de agilidade e praticidade para realizar e concretizar suas operações de negócios, o contrato de um guarda estoque é uma opção bem vinda. Além disso, o serviço auxilia também na organização, ajudando as empresas a ficarem em ordem com seus produtos.
        </p>
        <p>
          A empresa que oferece o serviço de guarda estoque em Salvador e que garante todas essas características estabelecidas sejam concretizadas é a Mega Storage. A companhia entende que as empresas estão em busca de cada vez mais eficiência para o devido crescimento e em busca de alternativas que as tornem mais competitivas e lucrativas. Os contratantes devem ficar tranquilos com a eficácia da Mega Storage, que é certa.
        </p>
      `
    },
    {
      title: "É SEGURO GUARDAR DOCUMENTOS NA MEGA STORAGE?",
      content: `
        <p>
          Extremamente seguro. Contamos com monitoramento 24 horas, seguradora, portaria e além disso o autoarmazenamento permite que a segurança seja ainda maior, pois cada cliente possui sua própria chave e gerencia sua própria entrada.
        </p>
        <p>
          As empresas, independente do ramo que seguem, possuem arquivos e documentos importantes que compõe a estrutura de trabalho da companhia. Tais materiais devem ser guardados com o maior cuidado, sem danos ou extravios, porém, nem sempre o espaço no local de trabalho suporta armazenar tantos papéis. E é justamente trabalhando com a solução nesse tipo de situação que as empresas devem optar pelos serviços de guarda documentos e guarda volumes que a Mega Storage tem para oferecer.
        </p>
        <p>
          O serviço é ideal para escritórios que são mais compactos e contam com espaço físico reduzido, ou, então para pessoas que trabalham na forma de home office, uma vez que as duas situações tendem a não ter tanta capacidade para guardar tanto documento. Por isso é importante realizar um contrato para armazenar os papéis importantes – esta atitude evita danos no material uma vez que são armazenados de forma correta livre de umidade, insetos e principalmente com segurança.
        </p>
        <p>
          Na capital baiana esse tipo de serviço pode ser encontrado aqui na Mega Storage, que é especializada e plenamente qualificada na guarda documentos e guarda arquivos na Bahia. Este é um investimento que com certeza, vale a pena.
        </p>
    `
    },
    {
      title: "DICAS DE ARMAZENAMENTO NA MEGA STORAGE",
      content: `
      <strong>Organização otimizada</strong>
      <p>Deixe os objetos que você utiliza com mais frequência em um lugar mais acessível dentro do box e com maior visibilidade, desta forma você poderá otimizar seu tempo.</p>
      <strong>Espaço para transitar</strong>
      <p>Procure encostar os pertences nas bordas dos boxes, pois assim você terá mais espaço para transitar e mover objetos dentro da unidade de armazenamento.</p>
      <strong>Limpeza do box</strong>
      <p>Iremos entregar um espaço limpo e seco a você. Para que seus objetos sejam mantidos de forma intacta é importante fazer uma manutenção na limpeza caso você utilize o box individual por um tempo mais longo.</p>
      <strong>Embale o que puder</strong>
      <p>Mesmo nosso self storage sendo arejado e limpo, indicamos que os objetos sejam separados por embalagens para facilitar pequenas logísticas, para que sejam mantidos da mesma maneira que quando foram levados ao guarda móveis, etc.</p>
      <strong>Identifique itens</strong>
      <p>Na hora de embalar seus objetos que ficaram armazenados no self storage, lembre-se de identificar com nomes nas caixas, ou em plásticos a que se refere, pois isso ajudará muito quando você for carregá-los para o box de armazenamento, quando tiver que buscar alguns dos objetos e também quando for buscar.</p>
      <strong>Itens mais pesados embaixo</strong>
      <p>Comece guardando os itens mais pesados embaixo para que a sustentação seja melhor. Além disso os itens mais leves tendem a ser mais frágeis e esta organização também influenciará na boa conservação de seus itens.</p>
`
    }
  ]


  return (
    <section id="duvidas" className="w-full bg-foreground">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <Title>Perguntas Frequentes</Title>

        <Accordion.Root
          className="w-full space-y-2"
          type="single"
          collapsible
        >
          {faq.map((item, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger className={`${styles.AccordionTrigger}`} asChild>
                <div className="w-full flex items-center gap-2 p-4 font-semibold rounded-lg cursor-pointer">
                  <ChevronRight className={styles.AccordionChevron} aria-hidden />
                  {item.title}
                </div>
              </AccordionTrigger>
              <AccordionContent asChild>
                <div className="bg-white rounded-lg text-base p-4 mt-2 flex flex-col gap-3" dangerouslySetInnerHTML={{ __html: item.content }} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion.Root>

        <div className="mt-8">
          <Button label="Calcular Espaço" href="/calculadora" icon={<Calculator />} />
        </div>
      </div>
    </section>
  )
}
