import Logo from './Logo';

/** Moldura comum das telas públicas (login, cadastro, recuperação de senha). */
export default function AuthShell({ titulo, subtitulo, largura = 'sm:max-w-md', children }) {
  return (
    <main className="min-h-screen bg-cream flex flex-col justify-center py-10 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        <Logo className="h-32 w-auto mx-auto" />
        <h1 className="mt-4 text-2xl font-extrabold text-primary-600 tracking-tight">{titulo}</h1>
        {subtitulo && <p className="mt-1 text-sm text-slate-600">{subtitulo}</p>}
      </div>
      <div className={`mt-6 sm:mx-auto sm:w-full ${largura} px-4`}>
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-2xl sm:px-10">
          {children}
        </div>
      </div>
    </main>
  );
}