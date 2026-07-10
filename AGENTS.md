# AGENTS.md — Arquitetura do Projeto

## Visão Geral

Landing page de página única (SPA com SSR) para profissional de medicina estética. Construída com TanStack Start sobre Vite, renderizando uma rota principal (`/`) que contém todas as seções da página.

## Estrutura de Diretórios

```
src/
  routes/
    __root.tsx     # Layout raiz: html, head, meta, Google Fonts carregadas aqui
    index.tsx      # Toda a landing page — todos os componentes inline neste arquivo
  styles.css       # Variáveis CSS, animações, classes utilitárias globais
public/
  placeholder.png  # Placeholder para foto da médica (substituir em produção)
```

## Stack Técnico

| Camada      | Tecnologia                      |
|-------------|--------------------------------|
| Framework   | TanStack Start (React + SSR)   |
| Roteamento  | TanStack Router v1             |
| Build       | Vite 7                         |
| Styling     | Tailwind CSS v4 + CSS Variables|
| Tipografia  | Google Fonts (Cormorant Garamond + Jost) |
| Deployment  | Netlify                        |
| Linguagem   | TypeScript 5                   |

## Decisões Arquiteturais

### Componentes Inline em `index.tsx`
Todos os componentes da landing page vivem em um único arquivo. Isso é intencional: a página é um documento de marketing sem roteamento interno. Extrair componentes para arquivos separados criaria overhead sem benefício real.

### CSS Custom Properties vs. Tailwind
A paleta de cores usa variáveis CSS (`--cream`, `--gold`, `--ink`, etc.) em `:root` em vez de classes Tailwind. Isso garante consistência entre elementos que usam `style={{}}` inline (necessário para valores dinâmicos) e classes utilitárias.

### Estilos Inline vs. Classes CSS
- **Inline styles**: usados para valores dinâmicos baseados em estado, ou onde a especificidade precisa ser garantida sem cascade
- **Classes CSS** (em `styles.css`): usadas para animações, pseudo-elementos (`::after`, `::before`), hover com transições, e responsive com media queries

### Formulário de Contato → WhatsApp
O formulário não envia dados para um backend. Ao submeter, abre `wa.me` com os dados pré-preenchidos. Elimina necessidade de infraestrutura de backend para captação simples.

### Ícones SVG Inline
Todos os ícones são componentes React com SVG inline, sem dependência de biblioteca externa (zero bundle overhead).

## Paleta de Cores

| Variável         | Valor     | Uso                        |
|-----------------|-----------|----------------------------|
| `--cream`       | #FDF8F2   | Background principal       |
| `--white`       | #FFFCF9   | Cards e seções claras      |
| `--ink`         | #2A1F1A   | Texto primário / hero bg   |
| `--ink-muted`   | #5C4A3E   | Texto secundário           |
| `--gold`        | #C9A96E   | Acentos dourados           |
| `--rose-warm`   | #D4896E   | Acentos rosados            |
| `--rose-light`  | #F8EDE8   | Backgrounds de seção       |

## Tipografia

- **Cormorant Garamond** — headings, display text (elegância editorial serif)
- **Jost** — body text, labels, CTAs (leveza contemporânea sans-serif)

## Seções da Página (em ordem)

1. `Navbar` — navegação fixa com blur on scroll
2. `Hero` — fullscreen com estatísticas
3. `SobreSection` — perfil + credenciais
4. `ProcedimentosSection` — 4 cards de tratamento
5. `ResultadosSection` — before/after grid
6. `ProcessSection` — metodologia 4 etapas
7. `TestimonialsSection` — depoimentos + rating
8. `ContatoSection` — formulário + info de contato
9. `Footer` — links + dados da clínica
10. `WhatsAppButton` — botão flutuante fixo

## Personalização em Produção

Buscar e substituir as seguintes strings em `src/routes/index.tsx`:

- `5511999999999` → número de WhatsApp real
- `Dra. Isabella Fontana` → nome da profissional
- `CRM 12.345` → número do CRM real
- `Rua Oscar Freire, 900` → endereço real
- `contato@draisabellafontana.com.br` → e-mail real

Substituir `/public/placeholder.png` pela foto real da profissional.

## Convenções de Código

- Componentes: PascalCase, seções sufixadas com `Section`
- Sem biblioteca de gerenciamento de estado — `useState` local por componente
- Sem biblioteca de ícones — SVG inline como componentes React
- Responsividade via media queries em `<style>` tags dentro de cada componente (colocalizadas)
