import { AuthProvider } from 'react-oidc-context';
import { RouterProvider } from 'react-router-dom';
import { userManager } from './auth/userManager';
import { router } from './router';
import { VpaProvider } from './context/VpaContext';

const App = () => {
  return (
    <AuthProvider userManager={userManager}>
      <VpaProvider>
        <RouterProvider router={router} />
      </VpaProvider>
    </AuthProvider>
  );
};

export default App;
