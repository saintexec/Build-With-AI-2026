import Link from 'next/link';
import { Activity, Share2, Sparkles, Layers } from 'lucide-react';

const navItems = [
  { name: 'Activity Feed', href: '/', icon: Activity },
  { name: 'Ecosystem Graph', href: '/ecosystem', icon: Share2 },
  { name: 'Smart Matching', href: '/matching', icon: Sparkles },
  { name: 'Programmes', href: '/programmes', icon: Layers },
];

export default function Sidebar() {
  return (
    <div className="fixed inset-y-0 left-0 w-60 bg-slate-900 text-slate-300 flex flex-col">
      <div className="flex items-center h-16 px-6 font-bold text-xl text-white border-b border-slate-800">
        LinkMind
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-800 hover:text-white transition-colors group"
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0 text-slate-400 group-hover:text-white" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
