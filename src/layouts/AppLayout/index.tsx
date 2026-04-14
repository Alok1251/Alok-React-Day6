import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useVpa } from '../../hooks/useVpa';
import Sidebar from './Sidebar';
import Header from './Header';
import ProfileModal from './ProfileModal';

/**
 * AppLayout — the main shell for all authenticated pages.
 * Composed of: Sidebar + Header + <Outlet /> + ProfileModal.
 */
const AppLayout = () => {
  const { selectedVpa } = useVpa();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className='flex h-screen overflow-hidden bg-gray-50'>
      <Sidebar open={sidebarOpen} />

      <div className='flex-1 flex flex-col overflow-hidden'>
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          onOpenProfile={() => setProfileOpen(true)}
        />
        <main className='flex-1 overflow-auto p-5'>
          <Outlet />
        </main>
      </div>

      {profileOpen && (
        <ProfileModal vpa={selectedVpa} onClose={() => setProfileOpen(false)} />
      )}
    </div>
  );
};

export default AppLayout;
