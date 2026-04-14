# Guia de Imagens — StyleSync

> Este documento descreve cada arquivo de imagem do projeto,
> suas dimensões ideais, e qual foto real deve substituir o placeholder.

---

## Como substituir

1. Encontre a foto desejada (celular, banco de imagens, etc.)
2. Recorte/redimensione para as dimensões indicadas
3. **Salve com exatamente o mesmo nome** do arquivo placeholder
4. Substitua o arquivo `.svg` pelo seu `.jpg`, `.png` ou `.webp`
5. Atualize o `src` no `index.html` para a nova extensão

**Exemplo:**
```html
<!-- Antes -->
<img src="assets/images/profile/avatar-duda.svg" ...>

<!-- Depois (com foto real .jpg) -->
<img src="assets/images/profile/avatar-duda.jpg" ...>
```

---

## 📁 profile/

### `avatar-duda.svg` → substituir por foto de perfil

| Campo       | Valor                         |
|-------------|-------------------------------|
| Dimensões   | **200 × 200 px** (quadrado)   |
| Formato     | `.jpg` ou `.webp`             |
| Descrição   | Foto de rosto — olhar para frente, fundo neutro ou desfocado |
| Proporção   | 1:1 (quadrado — será exibido recortado em círculo) |

---

## 📁 looks/

Cards de categoria na tela Home → seção "Looks Populares"

| Arquivo              | Dimensões          | Foto ideal                                      |
|----------------------|--------------------|-------------------------------------------------|
| `look-casual.svg`    | **200 × 260 px**   | Pessoa com look casual: jeans + camiseta básica |
| `look-street.svg`    | **200 × 260 px**   | Look street/urbano: tênis, moletom, sneakers    |
| `look-elegante.svg`  | **200 × 260 px**   | Look elegante: blazer, vestido de festa, salto  |
| `look-party.svg`     | **200 × 260 px**   | Look de balada/festa: brilhos, recortes, preto  |

> Proporção: **3:4** (retrato). Fundo pode ser de ambiente ou desfocado.

---

## 📁 inspire/

Cards da seção "Inspire-se" na tela Home

| Arquivo          | Dimensões          | Foto ideal                                  |
|------------------|--------------------|---------------------------------------------|
| `inspire-01.svg` | **240 × 320 px**   | Look editorial — ambiente externo (rua/café)|
| `inspire-02.svg` | **240 × 320 px**   | Look com acessórios em destaque              |
| `inspire-03.svg` | **240 × 320 px**   | Look minimalista — cores neutras            |
| `inspire-04.svg` | **240 × 320 px**   | Look colorido / estampado                   |

> Proporção: **3:4** (retrato). Imagem escura por baixo funciona melhor
> (o gradiente sobreposto no card clareia o texto).

---

## 📁 clothing/tops/

Itens de **parte de cima** na tela Montar Look

| Arquivo          | Dimensões        | Foto ideal                                        |
|------------------|------------------|---------------------------------------------------|
| `top-rosa.svg`   | **150 × 150 px** | Blusa ou camiseta **rosa** — fundo branco/cinza   |
| `top-preto.svg`  | **150 × 150 px** | Top ou camiseta **preta** — fundo branco           |
| `top-branco.svg` | **150 × 150 px** | Jaqueta ou blusa **branca** — fundo cinza claro   |
| `top-azul.svg`   | **150 × 150 px** | Camisa ou blusa **azul** — fundo branco           |
| `top-floral.svg` | **150 × 150 px** | Blusa com estampa **floral** — cores variadas     |

> Proporção: **1:1** (quadrado). Peça centralizada, fundo limpo (flat lay ou produto).

---

## 📁 clothing/bottoms/

Itens de **parte de baixo** na tela Montar Look

| Arquivo                  | Dimensões        | Foto ideal                                         |
|--------------------------|------------------|----------------------------------------------------|
| `bottom-jeans.svg`       | **150 × 150 px** | Calça **jeans azul** — fundo branco               |
| `bottom-preto.svg`       | **150 × 150 px** | Calça **preta** slim ou reta — fundo branco        |
| `bottom-saia-rosa.svg`   | **150 × 150 px** | Saia **rosa** midi ou curta — fundo branco/cinza  |
| `bottom-bege.svg`        | **150 × 150 px** | Calça **bege** ou nude — fundo branco             |
| `bottom-branco.svg`      | **150 × 150 px** | Calça **branca** — fundo cinza claro               |

> Proporção: **1:1** (quadrado). Peça dobrada ou plana sobre fundo neutro.

---

## 📁 favorites/

Cards na tela Favoritos → grid 2 colunas

| Arquivo          | Dimensões          | Foto ideal                                      |
|------------------|--------------------|------------------------------------------------|
| `fav-look-01.svg`| **300 × 400 px**   | Look de corpo inteiro — estilo casual/street   |
| `fav-look-02.svg`| **300 × 400 px**   | Look de corpo inteiro — estilo elegante        |
| `fav-look-03.svg`| **300 × 400 px**   | Look de corpo inteiro — estilo street          |
| `fav-look-04.svg`| **300 × 400 px**   | Look de corpo inteiro — estilo colorido        |

> Proporção: **3:4** (retrato). Foto de corpo inteiro funciona melhor.

---

## 📁 model/

Imagem central da tela Montar Look

| Arquivo               | Dimensões          | Foto ideal                                             |
|-----------------------|--------------------|-------------------------------------------------------|
| `model-default.svg`   | **316 × 448 px**   | Pessoa em pose neutra — corpo inteiro, fundo simples  |

> Proporção: **~9:13**. Fundo claro ou rosa-suave combina com o card.  
> Esta imagem é a que **troca quando o usuário seleciona uma peça**.
> Para múltiplas combinações, crie arquivos adicionais e atualize o
> atributo `data-img` nos `<li>` de roupa no `index.html`.

---

## Dicas de busca de imagens

**Bancos de imagens gratuitos:**
- [Unsplash](https://unsplash.com) — busque por "fashion", "outfit", "street style"
- [Pexels](https://pexels.com) — busque por "moda", "look", "roupa"
- [Pixabay](https://pixabay.com)

**Ferramentas de recorte/redimensionamento:**
- [Squoosh](https://squoosh.app) — redimensiona e converte para `.webp`
- [remove.bg](https://remove.bg) — remove fundo para fotos de peças
- Canva / Figma / Photoshop para ajuste de proporção

**Formato recomendado:** `.webp` (melhor compressão) ou `.jpg` (maior compatibilidade)
