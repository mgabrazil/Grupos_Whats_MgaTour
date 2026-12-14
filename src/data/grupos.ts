import type { GrupoUnidade } from "@/types";

/**
 * Os grupos de WhatsApp da MGA Tour. É o único arquivo que precisa mudar
 * para incluir, editar, reordenar ou remover um grupo — a lista da página
 * se ajusta sozinha.
 *
 * O link é o convite do grupo: no WhatsApp, Dados do grupo → Convidar via
 * link → Copiar link (https://chat.whatsapp.com/...).
 */
export const grupos: GrupoUnidade[] = [
  {
    id: "resorts-cruzeiros",
    nome: "Resorts & Cruzeiros",
    link: "https://chat.whatsapp.com/ItjANLZL8JW7gEigaLHMF5",
  },
  {
    id: "nacionais",
    nome: "Nacionais",
    link: "https://chat.whatsapp.com/Cnj5zkC7mSu23Xx5uw3bAN",
  },
  {
    id: "internacionais",
    nome: "Internacionais",
    link: "https://chat.whatsapp.com/BYSGMarmR5cJr36FFPOJ2s",
  },
  {
    id: "executiva-primeira-classe",
    nome: "Executiva & Primeira Classe",
    link: "https://chat.whatsapp.com/Bk49H95wsCD6lUAeQZ8Bjn",
  },
];
