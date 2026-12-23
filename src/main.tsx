import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Workspace from './Modules/Workspace/Workspace.tsx';
import 'normalize.css';
import './styles/index.scss';
import '@fontsource-variable/inter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Workspace/>
  </StrictMode>,
)
