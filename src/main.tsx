import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import Workspace from './Workspace.tsx'
import Layout from './Layout/Layout.tsx';
=======
import App from './App.tsx'
>>>>>>> 02d9a3df0531fcab76fb327d56a6c4ddfe4c5cb4
import 'normalize.css';
import './styles/index.scss';
import '@fontsource-variable/inter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
<<<<<<< HEAD
    <Layout>
      <Workspace />
    </Layout>
=======
    <App />
>>>>>>> 02d9a3df0531fcab76fb327d56a6c4ddfe4c5cb4
  </StrictMode>,
)
