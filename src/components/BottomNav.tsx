import { Home, Briefcase, CheckSquare, Layers, MoreHorizontal } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/inicio', label: 'Início', icon: Home },
  { path: '/obras', label: 'Obras', icon: Briefcase },
  { path: '/tarefas', label: 'Tarefas', icon: CheckSquare },
  { path: '/toq', label: 'TOQ', icon: Layers },
  { path: '/mais', label: 'Mais', icon: MoreHorizontal },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex justify-around items-center px-4 pb-2 shadow-[-4px_-4px_10px_rgba(0,0,0,0.03)] safe-area-bottom">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 w-full h-full text-[10px] font-bold ${
              isActive ? 'bg-action-light text-action rounded-2xl' : 'text-inactive'
            }`
          }
        >
          <item.icon size={24} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
