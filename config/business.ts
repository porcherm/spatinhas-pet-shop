/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Spatinhas Pet Shop e Adestramento",
  brand: "Spatinhas",
  label: "Pet shop",
  theme: "spatinhas",
  headline: "Tudo começa com cuidado.",
  subtitle:
    "Produtos, higiene e soluções para a rotina do pet. Consulte disponibilidade e localização da Spatinhas.",
  cta: "Ligar para consultar",
  listing: "Catálogo",
  route: "catalogo",
  phone: "(51) 99122-0491",
  number: "5551991220491",
  whatsapp: false,
  address: "Endereço a confirmar com a loja",
  district: "Bairro a confirmar",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Diretórios apresentam Spatinhas como pet shop e adestramento, com serviços de banho, tosa e transporte mencionados. Confirme a oferta atual.",
  photo: "Cão e gato próximos a acessórios para pets, fotografia ilustrativa.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Higiene", "Consulte banho e tosa."],
    ["Produtos", "Confira estoque e itens para pets."],
    ["Transporte", "Confirme a existência e as condições."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "SP",
  phoneNumber: "5551991220491",
  addressConfirmed: false,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
