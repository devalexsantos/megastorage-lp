export function Title({ children }: {
  children: React.ReactNode;
}) {
  return (
    <h1 className="text-4xl font-bold text-center text-base">
      {children}
    </h1>
  );
}
