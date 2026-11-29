import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import { normalizar, formatarMoeda } from '../utils/formatadores';

describe('Suíte de Testes Automatizados - ConectaNE', () => {
  beforeEach(() => {
    // Isola o estado entre os testes limpando o storage e resetando a URL
    localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  // =========================================================================
  // 1. UTILITÁRIOS E FORMATAÇÃO (RF05)
  // =========================================================================
  it('deve normalizar textos removendo acentos e convertendo para minúsculas', () => {
    expect(normalizar('Sertão Bio - Ceará')).toBe('sertao bio - ceara');
    expect(formatarMoeda(500000)).toContain('500.000,00');
  });

  // =========================================================================
  // 2. AUTENTICAÇÃO E SESSÃO (RF01 / RNF01)
  // =========================================================================
  it('deve exibir erro ao tentar fazer login com senha incorreta', async () => {
    render(<App />);

    const inputEmail = screen.getByLabelText(/e-mail/i);
    const inputSenha = screen.getByLabelText(/senha/i);
    const botaoEntrar = screen.getByRole('button', { name: /entrar/i });

    fireEvent.change(inputEmail, { target: { value: 'marina@invest.com' } });
    fireEvent.change(inputSenha, { target: { value: 'senhaerrada' } });
    fireEvent.click(botaoEntrar);

    await waitFor(() => {
      expect(screen.getByText(/credenciais inválidas/i)).toBeInTheDocument();
    });
  });

  it('deve realizar login com sucesso e salvar a sessão do usuário', async () => {
    render(<App />);

    const inputEmail = screen.getByLabelText(/e-mail/i);
    const inputSenha = screen.getByLabelText(/senha/i);
    const botaoEntrar = screen.getByRole('button', { name: /entrar/i });

    fireEvent.change(inputEmail, { target: { value: 'marina@invest.com' } });
    fireEvent.change(inputSenha, { target: { value: '12345678' } });
    fireEvent.click(botaoEntrar);

    await waitFor(() => {
      const sessaoSalva = JSON.parse(localStorage.getItem('@ConectaNE:currentUser'));
      expect(sessaoSalva).not.toBeNull();
      expect(sessaoSalva.email).toBe('marina@invest.com');
    });
  });

  // =========================================================================
  // 3. CADASTRO DE NOVO USUÁRIO (RF01)
  // =========================================================================
  it('deve navegar para o cadastro e bloquear e-mail já existente', async () => {
    render(<App />);

    const linkCriarConta = screen.getByRole('link', { name: /criar conta/i });
    fireEvent.click(linkCriarConta);

    await waitFor(() => {
      expect(screen.getByText(/criar conta/i)).toBeInTheDocument();
    });

    const inputEmail = screen.getByLabelText(/e-mail/i);
    fireEvent.change(inputEmail, { target: { value: 'marina@invest.com' } });

    const camposTexto = screen.getAllByRole('textbox');
    camposTexto.forEach((campo) => {
      if (!campo.value) {
        fireEvent.change(campo, { target: { value: 'Teste Projeto' } });
      }
    });

    const camposSenha = document.querySelectorAll('input[type="password"]');
    camposSenha.forEach((campo) => {
      fireEvent.change(campo, { target: { value: '12345678' } });
    });

    const form = inputEmail.closest('form');
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByText(/já existe uma conta/i)).toBeInTheDocument();
    });
  });

  // =========================================================================
  // 4. MATCHMAKING E COMPATIBILIDADES (RF04 e RF06)
  // =========================================================================
  it('deve filtrar compatibilidades de alta afinidade (+85%)', async () => {
    localStorage.setItem(
      '@ConectaNE:currentUser',
      JSON.stringify({
        id: '1',
        nome: 'Marina Lima',
        email: 'marina@invest.com',
        role: 'INVESTIDOR',
      })
    );
    window.history.pushState({}, '', '/compatibilidades');

    render(<App />);

    expect(screen.getByText('Sertão Bio')).toBeInTheDocument();
    expect(screen.getByText('VivaSertão')).toBeInTheDocument();

    const botaoAltaAfinidade = screen.getByRole('button', { name: /alta afinidade/i });
    fireEvent.click(botaoAltaAfinidade);

    expect(screen.getByText('Sertão Bio')).toBeInTheDocument();
    expect(screen.queryByText('VivaSertão')).not.toBeInTheDocument();
  });

  it('deve permitir manifestar interesse em uma conexão compatível (RF06)', async () => {
    localStorage.setItem(
      '@ConectaNE:currentUser',
      JSON.stringify({
        id: '1',
        nome: 'Marina Lima',
        email: 'marina@invest.com',
        role: 'INVESTIDOR',
      })
    );
    window.history.pushState({}, '', '/compatibilidades');

    render(<App />);

    const botoesInteresse = screen.getAllByRole('button', { name: /tenho interesse/i });
    expect(botoesInteresse.length).toBeGreaterThan(0);

    fireEvent.click(botoesInteresse[0]);

    expect(screen.getByText(/interesse enviado/i)).toBeInTheDocument();
  });

  // =========================================================================
  // 5. BUSCA E FILTRAGEM NA ABA DESCOBRIR (RF05)
  // =========================================================================
  it('deve filtrar resultados na aba Descobrir ao selecionar um setor e tipo de perfil', async () => {
    localStorage.setItem(
      '@ConectaNE:currentUser',
      JSON.stringify({
        id: '1',
        nome: 'Marina Lima',
        email: 'marina@invest.com',
        role: 'INVESTIDOR',
      })
    );
    window.history.pushState({}, '', '/descobrir');

    render(<App />);

    // 1. Verifica se o título da página Descobrir carregou
    expect(screen.getByRole('heading', { name: /descobrir/i })).toBeInTheDocument();

    // 2. Testa a troca de aba de tipo de perfil para "Investidores"
    const botaoInvestidores = screen.getByRole('button', { name: /investidores/i });
    fireEvent.click(botaoInvestidores);
    expect(botaoInvestidores).toHaveAttribute('aria-pressed', 'true');

    // 3. Testa o filtro <select> de "Setor" (ex: Fintech)
    const selectSetor = screen.getByLabelText(/setor/i);
    fireEvent.change(selectSetor, { target: { value: 'Fintech' } });
    expect(selectSetor.value).toBe('Fintech');
  });
});