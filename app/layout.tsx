import type { Metadata } from 'next';
import { Header } from './components';
import './simple.css';
import './personal.css';
import './grants.css';
import './teaching.css';

export const metadata: Metadata = {
  title: 'Shu Ma',
  description: 'Shu Ma is a Research Assistant Professor at Hong Kong Baptist University, working in numerical analysis, scientific computing, and numerical methods for PDEs.',
  keywords: ['numerical analysis', 'scientific computing', 'numerical PDE', 'Navier–Stokes equations', 'finite element methods', 'structure-preserving methods', 'exponential integrators', 'computational fluid dynamics'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"><body><Header/><main>{children}</main></body></html>
  );
}
