/* =========================================================
   main.js — Geovanna Sasaki Portfolio
   Funcionalidades:
     1. Persistência do tema claro/escuro (localStorage)
     2. Toggle de tema (botão)
     3. Menu hambúrguer responsivo
     4. Animação de entrada na viewport (timeline + barras)
     5. Filtro de projetos (portfólio)
     6. Validação e envio simulado do formulário de contato
     7. Modal de confirmação
   ========================================================= */

/* ========================
   1. TEMA CLARO / ESCURO
   ======================== */

/**
 * Aplica o tema ao <body> e atualiza o localStorage
 * @param {string} theme — 'light-theme' | 'dark-theme'
 */
function applyTheme(theme) {
  document.body.classList.remove('light-theme', 'dark-theme');
  document.body.classList.add(theme);
  localStorage.setItem('gs-theme', theme); // persiste entre páginas
}

/** Ao carregar a página, restaura o tema salvo (ou usa claro por padrão) */
(function initTheme() {
  const saved = localStorage.getItem('gs-theme') || 'light-theme';
  applyTheme(saved);
})();

/** Botão de toggle */
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-theme');
    applyTheme(isDark ? 'light-theme' : 'dark-theme');
  });
}


/* ========================
   2. MENU HAMBÚRGUER (mobile)
   ======================== */

const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');   // alterna visibilidade
    hamburger.classList.toggle('open', isOpen);    // anima as 3 linhas
    hamburger.setAttribute('aria-expanded', isOpen); // acessibilidade
  });

  // Fecha o menu ao clicar em qualquer link (importante em mobile)
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });
}


/* ========================
   3. ANIMAÇÕES NA VIEWPORT
      (timeline items + barras de progresso)
   ======================== */

/**
 * Usa IntersectionObserver para disparar animações
 * quando o elemento entra na área visível da tela.
 */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Timeline items: recebem classe 'visible'
      if (entry.target.hasAttribute('data-animate')) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // anima apenas uma vez
      }

      // Barras de progresso: set da largura via data-width
      if (entry.target.classList.contains('bar-fill')) {
        const targetWidth = entry.target.getAttribute('data-width');
        entry.target.style.width = targetWidth + '%';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 } // dispara quando 15% do elemento está visível
);

// Observa todos os itens da timeline
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
// Observa todas as barras de progresso
document.querySelectorAll('.bar-fill').forEach(el => observer.observe(el));


/* ========================
   4. FILTRO DE PROJETOS
   ======================== */

const filterBtns    = document.querySelectorAll('.filter-btn');
const projectCards  = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Marca o botão ativo
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';

      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden'); // exibe o card
      } else {
        card.classList.add('hidden');    // oculta o card
      }
    });
  });
});


/* ========================
   5. FORMULÁRIO DE CONTATO
      Validação + envio simulado
   ======================== */

const btnEnviar = document.getElementById('btnEnviar');

if (btnEnviar) {
  btnEnviar.addEventListener('click', handleFormSubmit);
}

function handleFormSubmit() {
  // Limpa erros anteriores antes de revalidar
  clearErrors();

  const nome     = document.getElementById('nome');
  const email    = document.getElementById('email');
  const mensagem = document.getElementById('mensagem');

  let valid = true; // flag de validação geral

  // --- Valida nome ---
  if (!nome.value.trim()) {
    showError(nome, 'erroNome', 'Por favor, informe seu nome.');
    valid = false;
  }

  // --- Valida e-mail (formato usuario@dominio.com) ---
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    showError(email, 'erroEmail', 'Por favor, informe seu e-mail.');
    valid = false;
  } else if (!emailRegex.test(email.value.trim())) {
    showError(email, 'erroEmail', 'E-mail inválido. Ex.: usuario@dominio.com');
    valid = false;
  }

  // --- Valida mensagem ---
  if (!mensagem.value.trim()) {
    showError(mensagem, 'erroMensagem', 'Por favor, escreva uma mensagem.');
    valid = false;
  }

  // Se todos os campos estão válidos, simula o envio
  if (valid) {
    simulateSubmit(nome, email, mensagem);
  }
}

/**
 * Marca o campo com borda de erro e exibe a mensagem inline.
 */
function showError(input, errorId, message) {
  input.classList.add('error');
  const errEl = document.getElementById(errorId);
  if (errEl) errEl.textContent = message;
}

/**
 * Remove todas as marcações de erro do formulário.
 */
function clearErrors() {
  document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(el => {
    el.classList.remove('error');
  });
  document.querySelectorAll('.field-error').forEach(el => {
    el.textContent = '';
  });
}

/**
 * Simula o envio:
 *   1. Desabilita o botão para evitar cliques duplos
 *   2. Limpa os campos
 *   3. Exibe o modal de confirmação
 */
function simulateSubmit(nome, email, mensagem) {
  // Feedback visual de "enviando"
  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando…';

  // Simula delay de rede (1.2s)
  setTimeout(() => {
    // Limpa os campos
    nome.value = '';
    email.value = '';
    mensagem.value = '';

    // Restaura o botão
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Enviar mensagem ✉️';

    // Exibe modal de sucesso
    openModal();
  }, 1200);
}


/* ========================
   6. MODAL DE CONFIRMAÇÃO
   ======================== */

const modal      = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

/** Abre o modal removendo o atributo 'hidden' */
function openModal() {
  if (!modal) return;
  modal.removeAttribute('hidden');
  // Move o foco para o botão de fechar (acessibilidade)
  if (modalClose) modalClose.focus();
}

/** Fecha o modal adicionando o atributo 'hidden' */
function closeModal() {
  if (!modal) return;
  modal.setAttribute('hidden', '');
}

// Fecha ao clicar no botão "Fechar"
if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

// Fecha ao clicar fora do modal-box (no overlay)
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

// Fecha com tecla Escape (acessibilidade)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) {
    closeModal();
  }
});
