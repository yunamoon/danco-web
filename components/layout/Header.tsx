import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-blue-500 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="font-bold text-xl">DANCO 🧶</h1>
        <nav className="space-x-4">
          <Link href="/projects">Projects</Link>
          <Link href="/calculators">Calculators</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/logs">Logs</Link>
        </nav>
      </div>
    </header>
  );
}
