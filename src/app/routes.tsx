import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { HowItWorks } from './pages/HowItWorks';
import { About } from './pages/About';
import { Pricing } from './pages/Pricing';
import { DesignSystem } from './pages/DesignSystem';
import { LexScan } from './pages/LexScan';
import { LexPlay } from './pages/LexPlay';
import { LaravelGuide } from './pages/LaravelGuide';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'features', Component: Features },
      { path: 'how-it-works', Component: HowItWorks },
      { path: 'about', Component: About },
      { path: 'pricing', Component: Pricing },
      { path: 'design-system', Component: DesignSystem },
      { path: 'lexscan', Component: LexScan },
      { path: 'lexplay', Component: LexPlay },
      { path: 'laravel-guide', Component: LaravelGuide },
    ],
  },
]);