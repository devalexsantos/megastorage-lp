import { Button } from "../../ui/Button";

export function Slide2() {
  return (
    <div className="flex w-full bg-primary-900 items-center justify-center h-full text-white py-8 px-14">
      <div className="max-w-6xl flex flex-col gap-8">
        <h1 className="text-5xl font-bold">Para sua casa</h1>
        <div className="flex flex-col">
          <p>Nós temos a solução ideal para sua falta de espaço.</p>
          <p className="max-w-lg">Faça um orçamento agora e de forma simples, prática e descomplicada.</p>
        </div>
        <div>
          <Button label="Solicite um Orçamento" href="/" color="green" />
        </div>
      </div>
    </div>
  );
}
