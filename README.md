# ConectaNE — Front-end

Interface web da plataforma **ConectaNE**, desenvolvida para fortalecer o ecossistema de inovação do Nordeste por meio da conexão inteligente (*matchmaking*) entre startups e investidores-anjo.

---

## Sobre o Projeto

O **ConectaNE** nasce com o propósito de reduzir a informalidade e os ruídos na articulação entre empreendedores e investidores na região Nordeste. Esta aplicação corresponde à camada de front-end do sistema, oferecendo uma interface moderna, responsiva e intuitiva para cadastro, visualização de perfis e acompanhamento de recomendações de conexão.

> Projeto desenvolvido no âmbito do Projeto Integrador (PI) do curso de **Análise e Desenvolvimento de Sistemas** — **Faculdade Senac Pernambuco**.

---

## Tecnologias Utilizadas

* **React** — Biblioteca principal para construção da interface de usuário
* **Vite** — Ferramenta de build e servidor de desenvolvimento rápido
* **JavaScript (ES6+)** — Linguagem base da aplicação
* **ESLint** — Padronização e qualidade de código

---

## Estrutura de Pastas

```text
ConectaNE-front/
├── public/              # Arquivos estáticos e recursos públicos
├── src/                 # Código-fonte da aplicação (páginas, componentes, serviços e testes)
├── .gitignore           # Arquivos e pastas ignorados pelo Git
├── eslint.config.js     # Configurações de lint do projeto
├── index.html           # Ponto de entrada HTML da aplicação
├── package.json         # Dependências e scripts do projeto
└── vite.config.js       # Configurações do Vite
```

---

## Como Executar o Projeto Localmente

### Pré-requisitos
* [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
* Gerenciador de pacotes (`npm` ou `yarn`)

### Passo a passo

1. **Clone o repositório:**
```bash
git clone [https://github.com/mcvarjao/ConectaNE-front.git](https://github.com/mcvarjao/ConectaNE-front.git)
```

2. **Acesse a pasta do projeto:**
```bash
cd ConectaNE-front
```

3. **Instale as dependências:**
```bash
npm install
```

4. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

5. **Acesse no navegador:**
Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local em modo de desenvolvimento |
| `npm run build` | Gera a versão otimizada para produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente o build de produção |
| `npm run lint` | Executa a verificação de estilo e qualidade com ESLint |

---

## Equipe de Desenvolvimento

Projeto construído de forma colaborativa pela equipe **ConectaNE** (ADS — Faculdade Senac PE):

* **Maria Clara Varjão** — [@mcvarjao](https://github.com/mcvarjao)
* **Carolina Santos** —
* **Carlos Machado** — [@Devcarlosmachado](https://github.com/Devcarlosmachado)
* **Juliana Pelozo** — [@JulianaPelozo](https://github.com/JulianaPelozo)
* **Luiz Felipe Moraes** — [@LuizFelipeMoreasSantos](https://github.com/LuizFelipeMoreasSantos)
* **Saulo Lucena** —
* **Saulo Monteiro** —
* **Victor Militino** — 

---

## Licença

Este projeto foi desenvolvido para fins acadêmicos no curso de Análise e Desenvolvimento de Sistemas da Faculdade Senac Pernambuco.
