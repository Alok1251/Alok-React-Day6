import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';
import { useNavigate } from 'react-router-dom';

const SsoLogout = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    auth.removeUser();
  }, [auth]);

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='text-center'>
        <p className='text-gray-700 font-medium'>You have been signed out.</p>
        <button
          onClick={() => navigate('/login', { replace: true })}
          className='mt-4 text-sm text-blue-600 hover:underline'
        >
          Sign in again
        </button>
      </div>
    </div>
  );
};

export default SsoLogout;
