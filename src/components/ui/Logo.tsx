import logo from '../../assets/logo.png';

const Logo = () => {
  return (
    <img
      src={logo}
      alt='Central Bank of India'
      className='h-8 w-auto object-contain'
    />
  );
};

export default Logo;
