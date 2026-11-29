/** Grupo de botões de seleção (um ou vários), usado para setores e estágios. */
export default function CampoOpcoes({ legenda, ajuda, opcoes, valor, onChange, multiplo = true }) {
  const alternar = (opcao) => {
    if (!multiplo) return onChange(valor.includes(opcao) ? [] : [opcao]);
    onChange(valor.includes(opcao) ? valor.filter((v) => v !== opcao) : [...valor, opcao]);
  };

  return (
    <fieldset>
      <legend className="block text-sm font-medium text-slate-700">{legenda}</legend>
      {ajuda && <p className="text-xs text-slate-500 mt-0.5">{ajuda}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {opcoes.map((opcao) => {
          const ativo = valor.includes(opcao);
          return (
            <button
              key={opcao}
              type="button"
              aria-pressed={ativo}
              onClick={() => alternar(opcao)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                ativo
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {opcao}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}