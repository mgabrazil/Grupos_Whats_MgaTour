# Grupos WhatsApp — MGA Tour

Landing page de uma tela só, usada como link na bio e nos vídeos do
Instagram da MGA Tour. Leva o visitante direto ao grupo de WhatsApp que
ele escolher:

- Resorts & Cruzeiros
- Nacionais
- Internacionais
- Executiva & Primeira Classe

Adaptado do linkbio das unidades
([linkbio_whatsapp_unidades](https://github.com/mgabrazil/linkbio_whatsapp_unidades)).

## Onde mudar cada coisa

| O quê                                | Arquivo                                                 |
| ------------------------------------ | ------------------------------------------------------- |
| Grupos (nome e link de convite)      | `src/data/grupos.ts`                                    |
| Nome e descrição do site             | `src/config/site.ts`                                    |
| Cores (creme, azul-marinho, dourado) | `src/app/globals.css`                                   |
| Textos da página                     | `src/app/page.tsx` e `src/components/containermain.tsx` |
| Logo e slogan                        | `public/images/`                                        |
| Ícone da aba e do iPhone             | `src/app/icon.png` e `src/app/apple-icon.png`           |

O link de cada grupo é o convite do WhatsApp: Dados do grupo → Convidar via
link → Copiar link (`https://chat.whatsapp.com/...`). Se o link do grupo
for redefinido no WhatsApp, o antigo para de funcionar e precisa ser
trocado em `src/data/grupos.ts`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## Hospedagem

Ainda não publicado. Duas formas de publicar:

- **Vercel** (padrão): `npm run build`.
- **Hostinger** (hospedagem compartilhada): `npm run build:static` gera o
  site em HTML puro na pasta `out/`, pronto para subir.
