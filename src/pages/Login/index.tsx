import { useState } from 'react';
import { userManager } from '../../auth/userManager';
import logo from '../../assets/logo.png';
import loginImg from '../../assets/login-img.png';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      await userManager.signinRedirect();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to initiate login.');
      setIsLoading(false);
    }
  };

  return (
    <div className='h-screen bg-gray-100 flex flex-col overflow-hidden'>
      <div className='flex-1 flex items-center justify-center relative'>
        <img
          src={loginImg}
          alt=''
          aria-hidden
          className='absolute left-0 top-1/2 -translate-y-1/2 h-[88%] max-h-125 -translate-x-[10%] pointer-events-none'
        />

        <div className='relative z-10 bg-white shadow-md rounded w-70 px-8 py-7 flex flex-col gap-5'>
          <div className='flex justify-center'>
            <img
              src={logo}
              alt='Central Bank of India'
              className='w-full max-w-45 h-auto object-contain'
            />
          </div>

          <h1 className='text-center text-[15px] font-bold text-gray-900 -mt-1'>
            Login to your Account
          </h1>

          {error && (
            <p className='text-[11px] text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1 text-center'>
              {error}
            </p>
          )}

          <button
            type='button'
            onClick={handleLogin}
            disabled={isLoading}
            className='w-full cursor-pointer bg-[#1565C0] hover:bg-[#1251a3] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[12.5px] font-semibold py-1.75 transition-colors duration-150 rounded'
          >
            {isLoading ? (
              <span className='flex items-center justify-center gap-2'>
                <span className='w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                Redirecting...
              </span>
            ) : (
              'Login'
            )}
          </button>
        </div>
      </div>

      <div className='py-3 flex items-center justify-center gap-4 shrink-0'>
        <button type='button' className='text-[11px] text-gray-500 hover:text-gray-700 underline'>
          Terms and Conditions
        </button>
        <span className='text-gray-300 text-[10px]'>|</span>
        <button type='button' className='text-[11px] text-gray-500 hover:text-gray-700 underline'>
          Privacy Policy
        </button>
        <span className='text-gray-300 text-[10px]'>|</span>
        <button type='button' className='text-[11px] text-gray-500 hover:text-gray-700 underline'>
          CA Privacy Notice
        </button>
      </div>
    </div>
  );
};

export default Login;
