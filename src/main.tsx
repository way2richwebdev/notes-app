import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Workspace from './screens/Workspace/Workspace.tsx'
import Layout from './Layout/Layout.tsx';
import 'normalize.css';
import './styles/index.scss';
import '@fontsource-variable/inter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout>
      <Workspace />
    </Layout>
  </StrictMode>,
)
