import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';
import { useNavigate } from 'react-router-dom';

const Callback = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.isLoading && auth.isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [auth.isLoading, auth.isAuthenticated, navigate]);

  if (auth.error) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-50'>
        <div className='text-center'>
          <p className='text-red-600 font-medium'>Authentication failed</p>
          <p className='text-sm text-gray-500 mt-1'>{auth.error.message}</p>
          <button
            onClick={() => navigate('/login', { replace: true })}
            className='mt-4 text-sm text-blue-600 underline'
          >
            Return to login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='flex flex-col items-center gap-3'>
        <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin' />
        <p className='text-sm text-gray-500'>Completing sign in...</p>
      </div>
    </div>
  );
};

export default Callback;
