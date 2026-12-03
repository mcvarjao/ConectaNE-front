import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col lg:flex-row font-sans text-slate-800">
      <Sidebar />

      <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[1600px] mx-auto">
          <Header />

          <div className="w-full min-w-0">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}