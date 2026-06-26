# DIGITALMAX

Site profissional da DIGITALMAX criado com Next.js, React e Tailwind CSS.

## Como rodar

Instale as dependências:

```bash
npm install
```

Inicie o servidor local:

```bash
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Onde alterar WhatsApp, Instagram, e-mail e textos

Edite o arquivo:

```text
config/site.ts
```

Principais campos:

- `siteConfig.whatsapp`
- `siteConfig.instagram`
- `siteConfig.email`
- `siteConfig.budgetMessage`
- `siteConfig.hero`
- arrays `services`, `packages`, `benefits`, `results` e `faqs`

## Imagem do hero

A imagem principal está em:

```text
public/images/digitalmax-hero.png
```

Para trocar, substitua o arquivo mantendo o mesmo nome ou altere o caminho no componente:

```text
components/digitalmax-landing.tsx
```

## Publicar na Vercel

1. Envie o projeto para um repositório GitHub.
2. Acesse `https://vercel.com/new`.
3. Importe o repositório.
4. Mantenha o preset `Next.js`.
5. Clique em `Deploy`.

## Publicar na Netlify

1. Envie o projeto para um repositório GitHub.
2. Acesse `https://app.netlify.com/start`.
3. Importe o repositório.
4. Use:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Instale/ative o plugin oficial `@netlify/plugin-nextjs` se a Netlify solicitar.
