/**
 * ============================================================
 *  StyleSync — Lógica de aplicação
 *  Autora   : Maria Eduarda Vasconcellos de Souza
 *  Versão   : 1.0.0
 *
 *  Módulos:
 *  01. CONFIG         — Constantes e mapeamentos
 *  02. NavigationController — Gerencia troca de telas
 *  03. ClothingController   — Seleção de peças (Montar Look)
 *  04. FavoritesController  — Toggle de favoritos
 *  05. TabController        — Abas de Favoritos
 *  06. UIUtils              — Utilitários de DOM
 *  07. App                  — Bootstrap e event delegation
 * ============================================================
 */

'use strict';

/* ============================================================
   01. CONFIG
============================================================ */
const CONFIG = {
  /** Mapeamento: nome da tela → id do elemento */
  SCREEN_IDS: {
    login:     'screen-login',
    home:      'screen-home',
    perfil:    'screen-perfil',
    montar:    'screen-montar',
    favoritos: 'screen-favoritos',
  },

  /** Imagem padrão do modelo */
  DEFAULT_MODEL_IMG: 'assets/images/model/model-default.svg',

  /** CSS class de tela ativa */
  CLASS_ACTIVE: 'screen--active',

  /** Atributos de dados */
  ATTR_NAV:            'data-nav',
  ATTR_ACTION:         'data-action',
  ATTR_CLOTHING_GROUP: 'data-clothing-group',
  ATTR_IMG:            'data-img',
  ATTR_TAB:            'data-tab',
};


/* ============================================================
   02. NavigationController
   Responsabilidade: mostrar/ocultar telas e atualizar nav bar
============================================================ */
const NavigationController = (() => {

  /** Cache de elementos de tela */
  let _screens = {};

  /**
   * Inicializa o controller: faz cache de todas as telas.
   */
  function init() {
    Object.entries(CONFIG.SCREEN_IDS).forEach(([name, id]) => {
      const el = document.getElementById(id);
      if (!el) {
        console.warn(`[NavigationController] Tela não encontrada: #${id}`);
        return;
      }
      _screens[name] = el;
    });
  }

  /**
   * Navega para uma tela pelo nome.
   * @param {string} targetName - chave em CONFIG.SCREEN_IDS
   */
  function navigateTo(targetName) {
    const target = _screens[targetName];
    if (!target) {
      console.error(`[NavigationController] Tela desconhecida: "${targetName}"`);
      return;
    }

    // Desativa todas as telas
    Object.values(_screens).forEach((screen) => {
      screen.classList.remove(CONFIG.CLASS_ACTIVE);
      screen.hidden = true;
    });

    // Ativa a tela destino
    target.hidden = false;

    // Força reflow antes de adicionar a classe (garante a animação CSS)
    void target.offsetWidth;
    target.classList.add(CONFIG.CLASS_ACTIVE);

    // Reseta scroll
    const body = target.querySelector('.screen__body');
    if (body) body.scrollTop = 0;

    // Atualiza estado da nav bar dentro da tela ativa
    _updateNavBar(target, targetName);
  }

  /**
   * Atualiza os botões da bottom-nav na tela ativa.
   * @param {HTMLElement} screenEl
   * @param {string} activeScreen
   */
  function _updateNavBar(screenEl, activeScreen) {
    const navTabs = screenEl.querySelectorAll('.bottom-nav__tab');
    navTabs.forEach((tab) => {
      const navTarget = tab.getAttribute(CONFIG.ATTR_NAV);
      const isActive  = navTarget === activeScreen;
      tab.classList.toggle('bottom-nav__tab--active', isActive);
      tab.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  return { init, navigateTo };
})();


/* ============================================================
   03. ClothingController
   Responsabilidade: seleção de peças e atualização do modelo
============================================================ */
const ClothingController = (() => {

  /** Referência ao elemento <img> do modelo */
  let _modelImg = null;

  function init() {
    _modelImg = document.getElementById('model-img');
    if (!_modelImg) {
      console.warn('[ClothingController] Elemento #model-img não encontrado.');
    }
  }

  /**
   * Seleciona uma peça de roupa dentro de um grupo.
   * @param {HTMLElement} itemEl  - o <li> clicado
   * @param {string}       group  - 'top' ou 'bottom'
   */
  function selectItem(itemEl, group) {
    // Encontra o container do grupo pelo atributo
    const container = itemEl.closest(`[${CONFIG.ATTR_CLOTHING_GROUP}="${group}"]`);
    if (!container) return;

    // Remove seleção de todos os itens do grupo
    container.querySelectorAll('.clothing-item').forEach((el) => {
      el.classList.remove('clothing-item--selected');
      el.setAttribute('aria-selected', 'false');
    });

    // Seleciona o item clicado
    itemEl.classList.add('clothing-item--selected');
    itemEl.setAttribute('aria-selected', 'true');

    // Troca a imagem do modelo com fade
    const newSrc = itemEl.getAttribute(CONFIG.ATTR_IMG);
    if (newSrc && _modelImg) {
      _fadeChangeImage(_modelImg, newSrc);
    }
  }

  /**
   * Reseta as seleções para o estado inicial.
   */
  function reset() {
    const screen = document.getElementById(CONFIG.SCREEN_IDS.montar);
    if (!screen) return;

    // Para cada grupo, seleciona o primeiro item
    screen.querySelectorAll(`[${CONFIG.ATTR_CLOTHING_GROUP}]`).forEach((group) => {
      const items = group.querySelectorAll('.clothing-item');
      items.forEach((el, idx) => {
        const isFirst = idx === 0;
        el.classList.toggle('clothing-item--selected', isFirst);
        el.setAttribute('aria-selected', isFirst ? 'true' : 'false');
      });
    });

    // Volta imagem padrão
    if (_modelImg) {
      _fadeChangeImage(_modelImg, CONFIG.DEFAULT_MODEL_IMG);
    }
  }

  /**
   * Troca o src de uma imagem com transição de opacidade.
   * @param {HTMLImageElement} imgEl
   * @param {string} newSrc
   */
  function _fadeChangeImage(imgEl, newSrc) {
    imgEl.style.opacity = '0';
    imgEl.style.transition = 'opacity 200ms ease';

    setTimeout(() => {
      imgEl.src = newSrc;
      imgEl.style.opacity = '1';
    }, 200);
  }

  return { init, selectItem, reset };
})();


/* ============================================================
   04. FavoritesController
   Responsabilidade: toggle de estado favorito em cards
============================================================ */
const FavoritesController = (() => {

  /**
   * Alterna o estado de favorito de um card.
   * @param {HTMLElement} heartBtn - o botão de coração clicado
   */
  function toggle(heartBtn) {
    const isLiked = heartBtn.getAttribute('aria-pressed') === 'true';
    const nextState = !isLiked;

    heartBtn.setAttribute('aria-pressed', String(nextState));
    heartBtn.setAttribute('aria-label', nextState ? 'Remover dos favoritos' : 'Adicionar aos favoritos');

    const svg  = heartBtn.querySelector('path');
    const icon = heartBtn.querySelector('svg');
    if (!svg || !icon) return;

    // Alterna aparência: preenchido ↔ contorno
    if (nextState) {
      icon.style.fill   = 'var(--color-pink)';
      icon.style.stroke = 'var(--color-pink)';
    } else {
      icon.style.fill   = 'none';
      icon.style.stroke = 'var(--color-black-40)';
    }

    // Micro-animação de pulso
    heartBtn.style.transform = 'scale(1.25)';
    setTimeout(() => { heartBtn.style.transform = ''; }, 200);
  }

  return { toggle };
})();


/* ============================================================
   05. TabController
   Responsabilidade: alternância de abas (Favoritos)
============================================================ */
const TabController = (() => {

  /**
   * Ativa uma aba e exibe o painel correspondente.
   * @param {HTMLElement} clickedTab - botão da aba clicada
   */
  function activate(clickedTab) {
    const tabsContainer = clickedTab.closest('.tabs');
    if (!tabsContainer) return;

    const tabName = clickedTab.getAttribute(CONFIG.ATTR_TAB);

    // Desativa todas as abas do container
    tabsContainer.querySelectorAll('.tabs__btn').forEach((btn) => {
      btn.classList.remove('tabs__btn--active');
      btn.setAttribute('aria-selected', 'false');
    });

    // Ativa a aba clicada
    clickedTab.classList.add('tabs__btn--active');
    clickedTab.setAttribute('aria-selected', 'true');

    // Troca o painel visível
    const screen = clickedTab.closest('.screen');
    if (!screen) return;

    screen.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
      const panelId = panel.id; // ex: "tab-looks"
      panel.hidden = !panelId.endsWith(tabName);
    });
  }

  return { activate };
})();


/* ============================================================
   06. UIUtils
   Responsabilidade: funções de DOM reutilizáveis
============================================================ */
const UIUtils = (() => {

  /**
   * Toggle de visibilidade de senha.
   * @param {HTMLElement} toggleBtn - botão de olho
   */
  function togglePasswordVisibility(toggleBtn) {
    const wrapper = toggleBtn.closest('.form-field__wrapper');
    if (!wrapper) return;
    const input = wrapper.querySelector('input[type="password"], input[type="text"]');
    if (!input) return;

    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggleBtn.setAttribute('aria-label', isPassword ? 'Ocultar senha' : 'Mostrar senha');
  }

  return { togglePasswordVisibility };
})();


/* ============================================================
   07. App — Bootstrap e Event Delegation
============================================================ */
const App = (() => {

  /**
   * Inicializa todos os controllers e registra event listeners.
   * Chamado após DOMContentLoaded.
   */
  function init() {
    // Inicializa controllers
    NavigationController.init();
    ClothingController.init();

    // Ativa a tela de login sem animação inicial
    const loginScreen = document.getElementById(CONFIG.SCREEN_IDS.login);
    if (loginScreen) {
      loginScreen.hidden = false;
      loginScreen.classList.add(CONFIG.CLASS_ACTIVE);
    }

    // Registra event delegation no documento
    document.addEventListener('click', _handleClick);
    document.addEventListener('keydown', _handleKeydown);
  }

  /**
   * Handler central de cliques — delega para o controller correto.
   * @param {MouseEvent} event
   */
  function _handleClick(event) {
    const target = event.target;

    // --- Navegação: [data-nav] ---
    const navTrigger = target.closest(`[${CONFIG.ATTR_NAV}]`);
    if (navTrigger) {
      const destination = navTrigger.getAttribute(CONFIG.ATTR_NAV);
      NavigationController.navigateTo(destination);
      return;
    }

    // --- Ações: [data-action] ---
    const actionTrigger = target.closest(`[${CONFIG.ATTR_ACTION}]`);
    if (actionTrigger) {
      const action = actionTrigger.getAttribute(CONFIG.ATTR_ACTION);
      _dispatchAction(action, actionTrigger, event);
      return;
    }

    // --- Seleção de peça de roupa ---
    const clothingItem = target.closest('.clothing-item');
    if (clothingItem) {
      const group = clothingItem.closest(`[${CONFIG.ATTR_CLOTHING_GROUP}]`)
                              ?.getAttribute(CONFIG.ATTR_CLOTHING_GROUP);
      if (group) {
        ClothingController.selectItem(clothingItem, group);
      }
      return;
    }

    // --- Coração de favorito ---
    const heartBtn = target.closest('.fav-card__heart');
    if (heartBtn) {
      event.stopPropagation();
      FavoritesController.toggle(heartBtn);
      return;
    }

    // --- Tab de favoritos ---
    const tabBtn = target.closest('.tabs__btn');
    if (tabBtn) {
      TabController.activate(tabBtn);
      return;
    }
  }

  /**
   * Despacha ações nomeadas (data-action).
   * @param {string}      action
   * @param {HTMLElement} el
   * @param {Event}       event
   */
  function _dispatchAction(action, el, event) {
    switch (action) {
      case 'toggle-password':
        UIUtils.togglePasswordVisibility(el);
        break;

      case 'reset-look':
        ClothingController.reset();
        break;

      case 'toggle-fav': {
        // Botão de coração na tela Montar Look
        const isActive = el.getAttribute('aria-pressed') === 'true';
        el.setAttribute('aria-pressed', String(!isActive));
        const svgPath = el.querySelector('path');
        if (svgPath) {
          svgPath.closest('svg').style.fill   = isActive ? 'none' : 'var(--color-pink)';
          svgPath.closest('svg').style.stroke = 'var(--color-pink)';
        }
        break;
      }

      default:
        console.warn(`[App] Ação desconhecida: "${action}"`);
    }
  }

  /**
   * Suporte a teclado: Enter/Space em elementos com role="button".
   * @param {KeyboardEvent} event
   */
  function _handleKeydown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const el = event.target;
    if (el.getAttribute('role') === 'button' || el.tagName === 'BUTTON') return;
    if (el.hasAttribute(CONFIG.ATTR_NAV)) {
      event.preventDefault();
      el.click();
    }
  }

  return { init };
})();


/* ============================================================
   BOOTSTRAP
   Aguarda o DOM estar pronto antes de inicializar.
============================================================ */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', App.init);
} else {
  // DOM já carregado (ex: script no final do body)
  App.init();
}
