type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="bg-primary text-white p-6 h-auto flex items-center justify-between">
      <h1 className="text-xl font-bold tracking-tight">{title}</h1>
    </header>
  );
}
