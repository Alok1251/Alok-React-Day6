import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileBarChart2,
  QrCode,
  Globe,
} from 'lucide-react';
import logo from '../../../assets/logo.png';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: FileBarChart2, label: 'Transaction Reports' },
  { to: '/qr', icon: QrCode, label: 'QR Details' },
  { to: '/language', icon: Globe, label: 'Language Update' },
];

interface SidebarProps {
  open: boolean;
}

const Sidebar = ({ open }: SidebarProps) => (
  <aside
    className={`${open ? 'w-60' : 'w-0'} shrink-0 bg-white border-r border-gray-200 flex flex-col overflow-hidden transition-[width] duration-200`}
  >
    <div className='px-3 py-3 border-b border-gray-100'>
      <img
        src={logo}
        alt='Central Bank of India'
        className='w-full h-auto object-contain'
      />
    </div>

    <nav className='flex-1 pt-1'>
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex items-center gap-2.5 pl-3 pr-2 py-4 text-sm font-medium border-l-2 transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-blue-50 text-[#1565C0] border-[#1565C0]'
                : 'text-gray-500 border-transparent hover:bg-gray-50 hover:text-gray-700'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={14}
                className={
                  isActive ? 'text-[#1565C0] shrink-0' : 'text-gray-400 shrink-0'
                }
              />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
