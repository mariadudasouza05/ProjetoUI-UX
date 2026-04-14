# StyleSync

> **Seu estilo, sincronizado com você.**  
> Protótipo interativo de aplicativo mobile de moda

**Colaboradores:** Anaysa Nascimento, Jehad Alshoura e Maria Eduarda de Souza
**Versão:** 1.0.0  
**Tecnologias:** HTML5 · CSS3 · JavaScript (ES6+, vanilla)  

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Paleta de Cores](#paleta-de-cores)
3. [Pré-requisitos](#pré-requisitos)
4. [Como Rodar Localmente](#como-rodar-localmente)
5. [Estrutura do Projeto](#estrutura-do-projeto)
6. [Telas Implementadas](#telas-implementadas)
7. [Arquitetura do Código](#arquitetura-do-código)
8. [Imagens](#imagens)
9. [Decisões de Design](#decisões-de-design)
10. [Checklist de Qualidade](#checklist-de-qualidade)
11. [Changelog](#changelog)

---

## Visão Geral

StyleSync é um **protótipo de alta fidelidade** de aplicativo mobile de moda,
criado como representação interativa de wireframes. O projeto simula 5 telas
de um app real com navegação funcional, animações CSS e seleção de peças.

**Funcionalidades implementadas:**
- ✅ Navegação entre as 5 telas via bottom-nav e botões
- ✅ Seleção de peças de roupa (Montar Look) com troca de modelo
- ✅ Toggle de favoritos nos cards
- ✅ Abas Looks/Peças em Favoritos
- ✅ Animações de entrada por tela
- ✅ Toggle de visibilidade de senha
- ✅ Acessibilidade com ARIA labels
- ✅ Responsivo (adapta para tela de celular real)

---

## Paleta de Cores

| Nome   | Hex       | Uso                                      |
|--------|-----------|------------------------------------------|
| Preto  | `#111111` | Textos, fundo do frame, botão primário   |
| Branco | `#FFFFFF` | Cards, inputs, fundos de tela            |
| Cinza  | `#F5F5F5` | Fundo da página, inputs, fundo de abas   |
| Rosa   | `#FF4FA3` | Acento principal, CTAs, seleções, ativo  |

Derivadas geradas internamente via CSS Variables:
- `--color-pink-dark: #E0357E` — hover/pressed do rosa
- `--color-pink-soft: #FFE8F2` — fundo rosa suave (chips, foco de input)
- `--color-black-80: #3A3A3A` — texto secundário
- `--color-black-40: #888888` — texto terciário / ícones inativos
- `--color-black-08: #EBEBEB` — bordas

---

## Pré-requisitos

- [VS Code](https://code.visualstudio.com/) instalado
- Extensão **Live Server** instalada no VS Code
  - ID: `ritwickdey.LiveServer`
  - Instalar via: `Ctrl+Shift+X` → pesquise "Live Server"
- Conexão com internet (para carregar a fonte Poppins do Google Fonts)

> **Sem Node.js, sem npm, sem build step.** O projeto é 100% HTML/CSS/JS puro.

---

## Como Rodar Localmente

### Opção 1 — Live Server (recomendado)

```bash
# 1. Abra a pasta no VS Code
code stylesync/

# 2. Com o arquivo index.html aberto, clique em:
#    "Go Live" (canto inferior direito do VS Code)
#    OU pressione: Alt+L, Alt+O
```

O browser abrirá automaticamente em `http://127.0.0.1:5500`

### Opção 2 — Abrir arquivo diretamente

```bash
# No macOS
open index.html

# No Linux
xdg-open index.html

# No Windows
start index.html
```

> ⚠️ Abrir diretamente como `file://` pode bloquear fontes externas em alguns
> browsers. Use o Live Server para melhor experiência.

---

## Estrutura do Projeto

```
stylesync/
│
├── index.html                      # Ponto de entrada — todas as 5 telas
│
├── assets/
│   ├── css/
│   │   └── styles.css              # Estilos completos (tokens → componentes)
│   │
│   ├── js/
│   │   └── app.js                  # Lógica JS modular (sem dependências)
│   │
│   └── images/
│       ├── profile/
│       │   └── avatar-duda.svg     # Foto de perfil da usuária
│       │
│       ├── looks/
│       │   ├── look-casual.svg     # Card "Casual"
│       │   ├── look-street.svg     # Card "Street"
│       │   ├── look-elegante.svg   # Card "Elegante"
│       │   └── look-party.svg      # Card "Party"
│       │
│       ├── inspire/
│       │   ├── inspire-01.svg      # Imagem de inspiração 1
│       │   ├── inspire-02.svg      # Imagem de inspiração 2
│       │   ├── inspire-03.svg      # Imagem de inspiração 3
│       │   └── inspire-04.svg      # Imagem de inspiração 4
│       │
│       ├── clothing/
│       │   ├── tops/
│       │   │   ├── top-rosa.svg    # Blusa rosa (selecionada por padrão)
│       │   │   ├── top-preto.svg   # Top preto
│       │   │   ├── top-branco.svg  # Jaqueta/blusa branca
│       │   │   ├── top-azul.svg    # Camisa azul
│       │   │   └── top-floral.svg  # Blusa floral
│       │   │
│       │   └── bottoms/
│       │       ├── bottom-jeans.svg      # Calça jeans (padrão)
│       │       ├── bottom-preto.svg      # Calça preta
│       │       ├── bottom-saia-rosa.svg  # Saia rosa
│       │       ├── bottom-bege.svg       # Calça bege
│       │       └── bottom-branco.svg     # Calça branca
│       │
│       ├── favorites/
│       │   ├── fav-look-01.svg     # Favorito 1
│       │   ├── fav-look-02.svg     # Favorito 2
│       │   ├── fav-look-03.svg     # Favorito 3
│       │   └── fav-look-04.svg     # Favorito 4
│       │
│       └── model/
│           └── model-default.svg   # Foto principal do modelo (Montar Look)
│
├── .vscode/
│   ├── settings.json               # Live Server configurado para porta 5500
│   └── extensions.json             # Extensões recomendadas
│
├── README.md                       # Este arquivo
└── IMAGES.md                       # Guia de substituição de imagens
```

---

## Telas Implementadas

### Tela 1 — Login (`screen-login`)
- Logo SVG do cabide com coração
- Campo e-mail com ícone e validação visual
- Campo senha com toggle de visibilidade
- Botão "Entrar" (navega para Home)
- Login social: Google, Apple, Facebook
- Link "Criar conta"

### Tela 2 — Home (`screen-home`)
- Saudação personalizada + botão de notificação
- Banner hero "Monte seu look" com SVG de manequim
- Scroll horizontal de Looks Populares (Casual, Street, Elegante, Party)
- Seção "Inspire-se" com scroll horizontal

### Tela 3 — Perfil (`screen-perfil`)
- Avatar com botão de edição
- Nome, @username e chip de estilo editável
- Estatísticas: Looks / Peças / Favoritos
- Grid 2×2 do closet (Partes de cima, Partes de baixo, Vestidos, Calçados)
- Botão "Editar perfil"

### Tela 4 — Montar Look (`screen-montar`)
- Foto central do modelo (troca ao selecionar peça)
- Botões flutuantes: Salvar (rosa) e Resetar (cinza)
- Scroll horizontal: Parte de cima (5 opções)
- Scroll horizontal: Parte de baixo (5 opções)
- Seleção com borda rosa + aria-selected

### Tela 5 — Favoritos (`screen-favoritos`)
- Título + ícone de coração
- Abas "Looks" / "Peças" com troca de painel
- Grid 2 colunas com cards e corações toggleáveis

---

## Arquitetura do Código

### CSS — Design Tokens + BEM

```
styles.css
├── Design Tokens     :root { --color-*, --space-*, --font-*, ... }
├── Reset & Base      box-sizing, font, body
├── Utilitários       .u-sr-only, .link--pink
├── Phone Frame       .phone-frame, .phone-frame__notch
├── Status Bar        .status-bar
├── Screen System     .screen, .screen--active, .screen__body
├── Bottom Nav        .bottom-nav, .bottom-nav__tab, --active
├── Componentes       .logo, .btn, .form-field, .icon-btn, ...
└── Telas             .login__*, .home__*, .profile__*, .montar__*, .fav__*
```

Convenção de nomenclatura: **BEM** (Block__Element--Modifier)

### JavaScript — Módulo IIFE

```
app.js
├── CONFIG              Constantes e seletores CSS centralizados
├── NavigationController  navigateTo(name), _updateNavBar()
├── ClothingController    selectItem(el, group), reset(), _fadeChangeImage()
├── FavoritesController   toggle(heartBtn)
├── TabController         activate(tabBtn)
├── UIUtils               togglePasswordVisibility(btn)
└── App                   init(), _handleClick(), _handleKeydown()
```

**Event Delegation:** um único listener no `document` roteia todos os cliques
para o controller correto baseado em atributos `data-nav`, `data-action` e
classes CSS. Isso evita múltiplos listeners e facilita manutenção.

---

## Imagens

Todas as imagens estão na pasta `assets/images/`.  
Os arquivos `.svg` atuais são **placeholders visuais** — substitua-os por fotos reais.

📄 Veja o guia completo em **[IMAGES.md](IMAGES.md)**.

---

## Decisões de Design

| Decisão | Justificativa |
|---------|---------------|
| Sem framework JS | Projeto de protótipo: zero dependências = zero complexidade de setup |
| CSS Variables para paleta | Troca de tema em um único lugar; tokens explícitos e rastreáveis |
| BEM no CSS | Nomes autodocumentados, sem especificidade wars |
| ARIA em todos os interativos | Acessibilidade como requisito, não adorno |
| Event Delegation | Um listener > N listeners; melhor para DOM dinâmico futuro |
| Placeholders SVG | Projeto funciona offline e mostra proporções corretas das imagens |
| `hidden` no HTML + classe CSS | Semântica correta: `hidden` para acessibilidade, classe para animação |

---

## Checklist de Qualidade

- [x] Nenhum estilo inline no HTML (exceto cores de background dinâmicas nos itens de roupa)
- [x] Nenhuma variável global exposta (`'use strict'`, padrão IIFE)
- [x] ARIA labels em todos os botões interativos
- [x] Alt text descritivo em todas as imagens
- [x] Focus management correto (tab order natural)
- [x] Transições CSS para todas as animações (performance: GPU)
- [x] Sem `!important` no CSS
- [x] Todas as cores via CSS Variables (não hardcoded)
- [x] Comentários JSDoc nos métodos públicos
- [x] Rollback trivial: projeto é HTML puro, basta abrir o arquivo anterior

---

## Changelog

### v1.0.0 — Lançamento inicial
- 5 telas implementadas e navegáveis
- Paleta: Preto `#111111`, Branco `#FFFFFF`, Cinza `#F5F5F5`, Rosa `#FF4FA3`
- Sistema de navegação por event delegation
- Seleção de peças com troca de modelo (fade)
- Toggle de favoritos com feedback visual
- Placeholders SVG para todas as imagens
- Documentação completa (README + IMAGES.md)
