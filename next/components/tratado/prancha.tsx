// Prancha = uma seção do "Tratado": nota técnica na margem + coluna de leitura.
export function Prancha({
  id,
  nota,
  className = "",
  children,
}: {
  id?: string;
  /** texto da margem (mono, maiúsculas); fica fixo ao rolar no desktop */
  nota: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`tr-prancha ${className}`}>
      <div className="tr-grade">
        <aside className="tr-nota">{nota}</aside>
        <div>{children}</div>
      </div>
    </section>
  );
}
