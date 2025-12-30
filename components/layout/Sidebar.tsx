import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-50 p-4 border-r">
      <ul className="space-y-2">
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/calculators">Calculators</Link></li>
        <li><Link href="/guides">Guides</Link></li>
        <li><Link href="/logs">Logs</Link></li>
      </ul>
    </aside>
  );
}
