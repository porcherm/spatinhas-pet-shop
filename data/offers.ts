export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "banho",
    name: "Banho",
    category: "Estética",
    description: "Consulte banho adequado ao porte e à pelagem do seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tosa",
    name: "Tosa",
    category: "Estética",
    description: "Confirme os tipos de tosa e a disponibilidade para seu pet.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "produtos",
    name: "Produtos para pets",
    category: "Loja",
    description: "Consulte a variedade de itens disponíveis para cães e gatos.",
    icon: "ShoppingBag",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "transporte",
    name: "Transporte de pets",
    category: "Serviços",
    description: "Consulte se há transporte, área atendida e condições.",
    icon: "Truck",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "adestramento",
    name: "Adestramento",
    category: "Serviços",
    description:
      "O nome comercial menciona adestramento; confirme se o serviço está disponível.",
    icon: "CalendarDays",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
