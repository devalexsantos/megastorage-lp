import { Calculator } from "../components/Calculator";

export default function Page() {
  return (
    <main className="w-full flex flex-col">
      <div className="mt-10 bg-primary-900 px-10 py-16">
        <h1 className="text-center text-2xl font-bold text-white">Calculadora de Espaço</h1>
        <p className="text-center mt-4 text-white">Com a nossa calculadora você descobre o tamanho do espaço ideal para as suas necessidades,</p>
      </div>
      <Calculator />
    </main>
  )
}
