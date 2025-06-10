export function SubTitle({ children }: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="text-lg font-semibold text-center text-base">
      {children}
    </h2>
  );
}
