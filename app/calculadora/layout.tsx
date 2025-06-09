export default function CalculadoraLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="w-full flex flex-col">
      <div className="mt-10">
        {children}
      </div>
    </main>
  )
}
