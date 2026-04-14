import { useEffect, useRef, useState } from 'react';
import { useAuth } from 'react-oidc-context';
import { Menu } from 'lucide-react';
import Logo from '../../components/ui/Logo';

interface HeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenProfile: () => void;
}

const Header = ({ sidebarOpen, onToggleSidebar, onOpenProfile }: HeaderProps) => {
  const auth = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const userName =
    (auth.user?.profile.name as string) ??
    (auth.user?.profile.preferred_username as string) ??
    'User';

  const picture = auth.user?.profile.picture as string | undefined;

  const initials = userName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className='shrink-0 bg-white border-b border-gray-300 py-4 flex items-center justify-between px-4'>
      <div className='flex items-center gap-4'>
        <button
          onClick={onToggleSidebar}
          className='text-gray-500 hover:text-gray-700 p-0.5'
          aria-label='Toggle sidebar'
        >
          <Menu size={18} />
        </button>
        {!sidebarOpen && <Logo />}
      </div>

      <div className='relative' ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen((v) => !v)}
          className='flex items-center gap-2 hover:opacity-80 transition-opacity'
        >
          {picture ? (
            <img src={picture} alt={userName} className='w-7 h-7 rounded-full object-cover' />
          ) : (
            <div className='w-7 h-7 rounded-full bg-[#1565C0] flex items-center justify-center text-white text-[12px] font-bold select-none'>
              {initials}
            </div>
          )}
          <span className='text-[14px] text-gray-700 font-medium'>{userName}</span>
        </button>

        {dropdownOpen && (
          <div className='absolute right-0 top-full mt-2 w-44 bg-white rounded shadow-lg border border-gray-100 py-1 z-50'>
            <div className='flex items-center gap-2.5 px-4 py-2.5 border-b border-gray-100'>
              {picture ? (
                <img src={picture} alt={userName} className='w-8 h-8 rounded-full object-cover shrink-0' />
              ) : (
                <div className='w-8 h-8 rounded-full bg-[#1565C0] flex items-center justify-center text-white text-[13px] font-bold shrink-0'>
                  {initials}
                </div>
              )}
              <span className='text-[14px] font-semibold text-gray-800 truncate'>{userName}</span>
            </div>
            <button
              onClick={() => { setDropdownOpen(false); onOpenProfile(); }}
              className='w-full text-left px-4 py-2.5 text-[14px] text-gray-700 hover:bg-gray-50 transition-colors'
            >
              View Profile
            </button>
            <button
              onClick={() => auth.removeUser()}
              className='w-full text-left px-4 py-2.5 text-[14px] text-red-500 hover:bg-gray-50 transition-colors'
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
