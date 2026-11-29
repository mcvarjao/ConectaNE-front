import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

/** Estrutura das telas autenticadas: menu lateral + cabeçalho + conteúdo da rota. */
export default function Layout() {
  return (
    <div className="min-h-screen bg-cream flex flex-col md:flex-row text-slate-800">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Header />
        <Outlet />
      </main>
    </div>
  );
}