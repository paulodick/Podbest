import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initLinkTracking } from './lib/tracking';

initLinkTracking();

createRoot(document.getElementById('root')!).render(<App />);
