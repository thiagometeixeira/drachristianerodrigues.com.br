# Dra. Isabella Fontana — Landing Page de Harmonização Facial

Landing page profissional para médica estética especialista em harmonização facial, botox, fios PDO e preenchimento.

## Tecnologias Utilizadas

- **TanStack Start** (React + TypeScript) — framework full-stack com SSR
- **Tailwind CSS v4** — utilitários de estilo
- **Google Fonts** — Cormorant Garamond (display) + Jost (corpo)
- **Netlify** — hospedagem e deploy automático

## Seções da Página

1. **Hero** — Apresentação com tagline, CTA e estatísticas
2. **Sobre** — Perfil da profissional e credenciais
3. **Procedimentos** — Cards interativos: Botox, Fios PDO, Preenchimento, Harmonização Facial
4. **Antes & Depois** — Casos ilustrativos de resultados
5. **Processo** — Metodologia em 4 etapas
6. **Depoimentos** — Avaliações de pacientes
7. **Contato** — Formulário que abre WhatsApp + informações de contato
8. **Footer** — Navegação e dados da clínica

## Como Rodar Localmente

```bash
npm install
npm run dev
```

O servidor sobe em `http://localhost:3000`.

## Personalização

- Troque o número do WhatsApp buscando por `5511999999999` nos arquivos
- Atualize o CRM, endereço e e-mail nos componentes `Footer` e `ContatoSection`
- Substitua a imagem `/public/placeholder.png` pela foto da profissional
- Ajuste nome, credenciais e textos dentro de `src/routes/index.tsx`
