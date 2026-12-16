import type {
  MenuItem,
  MenuOptionGroup,
  ShiftContent,
  ShiftMode,
} from "@/features/public/types/menu";

/**
 * Configuración del menú (los datos de contacto y redes viven centralizados en @/data).
 */
export const RESTAURANT_CONFIG = {
  name: "Los 7 Machos",
  currencySymbol: "S/",
  daySchedule: "11:00 a.m. – 5:00 p.m.",
  nightSchedule: "6:00 p.m. – 11:30 p.m.",
} as const;

/**
 * Grupos de personalización de prueba (Día: Cevichería)
 */
export const DAY_DEFAULT_OPTION_GROUPS: MenuOptionGroup[] = [
  {
    id: "picante",
    title: "Escoge el picante",
    subtitle: "Elige una opción",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "sin-aji", label: "Sin ají" },
      { id: "aji-normal", label: "Ají Normal" },
      { id: "bien-picante", label: "Bien Picante" },
    ],
  },
  {
    id: "cubiertos",
    title: "¿Desea cubiertos?",
    subtitle: "Escoge",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "sin-cubierto", label: "Sin Cubierto" },
      { id: "con-cubierto", label: "Con Cubierto" },
    ],
  },
  {
    id: "bebida-extra",
    title: "¿Desea agregar bebida?",
    subtitle: "Si eliges opciones: Selecciona al menos 1",
    required: false,
    type: "quantity",
    options: [
      { id: "inca-500", label: "Inca 500 ml.", price: 6.5 },
      { id: "coca-500", label: "Coca 500 ml.", price: 6.5 },
      { id: "morada-500", label: "Morada Vaso 500 ml.", price: 8.0 },
      { id: "jora-500", label: "Jora Vaso 500 ml.", price: 8.0 },
    ],
  },
  {
    id: "postre-extra",
    title: "Agrega postre",
    subtitle: "Selecciona hasta 2",
    required: false,
    type: "multiple",
    maxSelect: 2,
    options: [
      { id: "torta-chocolate", label: "Torta de Chocolate", price: 13.9 },
      { id: "pie-manzana", label: "Pie de Manzana", price: 13.9 },
      { id: "cheesecake-fresa", label: "Cheesecake de fresa", price: 13.9 },
      {
        id: "cheesecake-maracuya",
        label: "Cheesecake de maracuyá",
        price: 13.9,
      },
    ],
  },
];

/**
 * Grupos de personalización de prueba (Noche: Fast Food)
 */
export const NIGHT_DEFAULT_OPTION_GROUPS: MenuOptionGroup[] = [
  {
    id: "cremas",
    title: "Escoge tus cremas",
    subtitle: "Elige una opción",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "todas-cremas", label: "Todas las cremas" },
      { id: "solo-mayo-ketchup", label: "Solo mayonesa y ketchup" },
      { id: "sin-cremas", label: "Sin cremas" },
    ],
  },
  {
    id: "cubiertos-noche",
    title: "¿Desea cubiertos?",
    subtitle: "Escoge",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "sin-cubierto", label: "Sin Cubierto" },
      { id: "con-cubierto", label: "Con Cubierto" },
    ],
  },
  {
    id: "bebida-extra-noche",
    title: "¿Desea agregar bebida?",
    subtitle: "Si eliges opciones: Selecciona al menos 1",
    required: false,
    type: "quantity",
    options: [
      { id: "inca-500", label: "Inca 500 ml.", price: 6.5 },
      { id: "coca-500", label: "Coca 500 ml.", price: 6.5 },
      { id: "sprite-500", label: "Sprite 500 ml.", price: 6.5 },
      { id: "milkshake-oreo", label: "Milkshake de Oreo 16 oz", price: 15.0 },
    ],
  },
  {
    id: "postre-extra-noche",
    title: "Agrega postre",
    subtitle: "Selecciona hasta 2",
    required: false,
    type: "multiple",
    maxSelect: 2,
    options: [
      { id: "torta-chocolate", label: "Torta de Chocolate", price: 13.9 },
      { id: "pie-manzana", label: "Pie de Manzana", price: 13.9 },
      { id: "cheesecake-fresa", label: "Cheesecake de fresa", price: 13.9 },
      {
        id: "cheesecake-maracuya",
        label: "Cheesecake de maracuyá",
        price: 13.9,
      },
    ],
  },
];

export const SHIFT_DATA: Record<ShiftMode, ShiftContent> = {
  day: {
    mode: "day",
    brandName: "Los 7 Machos y una Concha",
    brandSubtitle: "Restaurant · Cevichería",
    logo: "/images/logos/icon-01.webp",
    toggleLabel: "Día · Cevichería",
    scheduleLabel: RESTAURANT_CONFIG.daySchedule,
    badgeText: "Cevichería Fresca · Delivery y Recojo",
    heroTitle: "Ceviche Fresco,\nSabores del Mar &",
    heroHighlight: "Puro Sazón",
    heroDescription:
      "Pesca del día preparada al instante. Elige tus platos favoritos de nuestra carta digital y envía tu pedido directo por WhatsApp.",
    heroImage: "/images/hero-plate-day.webp",
    promoBanner: {
      tag: "Recomendado del Mediodía",
      title: "Dúo Marino Clásico + Chicha 1L",
      description:
        "Ceviche de pescado fresco + chicharrón de pota crocante con salsa criolla y tártara.",
      itemId: "day-duo-marino",
    },
    highlights: [
      {
        id: "hl-day-duos",
        title: "Arma tu dúo",
        subtitle: "Dúos, tríos y arroces",
        categoryId: "duos",
        image: "/images/dish-arroz-mariscos.webp",
      },
      {
        id: "hl-day-ceviches",
        title: "Ceviches frescos",
        subtitle: "Pesca del día al limón",
        categoryId: "ceviches",
        image: "/images/hero-plate-day.webp",
      },
      {
        id: "hl-day-jaleas",
        title: "Jaleas & crocantes",
        subtitle: "Chicharrones para compartir",
        categoryId: "jaleas",
        image: "/images/dish-jalea.webp",
      },
      {
        id: "hl-day-bebidas",
        title: "Bebidas heladas",
        subtitle: "Chicha y limonada frozen",
        categoryId: "bebidas",
        image: "/images/dish-chicha.webp",
      },
    ],
    categories: [
      { id: "all", label: "Todo", emoji: "🌊" },
      { id: "ceviches", label: "Ceviches", emoji: "🍋" },
      { id: "jaleas", label: "Chicharrones & Jaleas", emoji: "🍤" },
      { id: "duos", label: "Dúos & Arroces", emoji: "🥘" },
      { id: "bebidas", label: "Bebidas", emoji: "🥤" },
    ],
    items: [
      {
        id: "day-ceviche-clasico",
        slug: "ceviche-clasico-de-pescado",
        shift: "day",
        categoryId: "ceviches",
        name: "Ceviche Clásico de Pescado",
        description:
          "Pesca fresca del día marinada al momento en limón sutil, ají limo, cebolla roja, camote glaseado, choclo y cancha serrana. Incluye aguadito de pescado gratis (sujeto a stock).",
        price: 32,
        originalPrice: 34,
        badge: "Más pedido",
        spicyLevel: 2,
        serves: "1 persona",
        accentIcon: "🍋",
        image: "/images/hero-plate-day.webp",
      },
      {
        id: "day-ceviche-mixto",
        slug: "ceviche-mixto-especial",
        shift: "day",
        categoryId: "ceviches",
        name: "Ceviche Mixto Especial",
        description:
          "Plato con pesca fresca y mixtura de mariscos en jugo de ceviche. Incluye aguadito de pescado gratis (sujeto a stock).",
        price: 38,
        spicyLevel: 2,
        serves: "1 persona",
        accentIcon: "🐙",
        image: "/images/hero-plate-day.webp",
      },
      {
        id: "day-leche-tigre",
        slug: "leche-de-tigre-poderosa",
        shift: "day",
        categoryId: "ceviches",
        name: "Leche de Tigre Poderosa",
        description:
          "Copa bien despachada con cubos de pescado, chicharrón de pota crocante, choclo y rocoto fresco.",
        price: 22,
        badge: "Clásico",
        spicyLevel: 3,
        serves: "1 persona",
        accentIcon: "🌶️",
        image: "/images/hero-plate-day.webp",
      },
      {
        id: "day-chicharron-mixto",
        slug: "chicharron-mixto-crocante",
        shift: "day",
        categoryId: "jaleas",
        name: "Chicharrón Mixto Crocante",
        description:
          "Pescado, calamar y langostinos dorados a la perfección, acompañados de yuca frita, salsa criolla y tártara artesanal.",
        price: 36,
        serves: "1-2 personas",
        accentIcon: "🍤",
        image: "/images/dish-jalea.webp",
      },
      {
        id: "day-jalea-familiar",
        slug: "jalea-real-para-compartir",
        shift: "day",
        categoryId: "jaleas",
        name: "Jalea Real para Compartir",
        description:
          "Generosa fuente marina crocante con chicharrón de pescado y mariscos, yucas doradas, zarza criolla y doble tártara.",
        price: 68,
        originalPrice: 75,
        badge: "Para compartir",
        serves: "2-3 personas",
        accentIcon: "🐟",
        image: "/images/dish-jalea.webp",
      },
      {
        id: "day-duo-marino",
        slug: "duo-marino-clasico",
        shift: "day",
        categoryId: "duos",
        name: "Dúo Marino Clásico",
        description:
          "La combinación perfecta: Ceviche de pescado fresco + Chicharrón de pota crocante con yuca y zarza.",
        price: 39,
        originalPrice: 44,
        badge: "Promo",
        spicyLevel: 1,
        serves: "1-2 personas",
        accentIcon: "⭐",
        image: "/images/dish-arroz-mariscos.webp",
      },
      {
        id: "day-arroz-mariscos",
        slug: "arroz-con-mariscos-norteno",
        shift: "day",
        categoryId: "duos",
        name: "Arroz con Mariscos Norteño",
        description:
          "Arroz cremoso salteado al wok con mix de mariscos, chicha de jora, ají amarillo y toque de parmesano.",
        price: 35,
        serves: "1 persona",
        accentIcon: "🥘",
        image: "/images/dish-arroz-mariscos.webp",
      },
      {
        id: "day-trio-marino",
        slug: "trio-marino-de-la-casa",
        shift: "day",
        categoryId: "duos",
        name: "Trío Marino de la Casa",
        description:
          "Ceviche clásico + Arroz con mariscos + Chicharrón de pescado. Ideal para los que lo quieren todo.",
        price: 49,
        badge: "Favorito",
        serves: "2 personas",
        accentIcon: "🏆",
        image: "/images/dish-jalea.webp",
      },
      {
        id: "day-chicha-jarra",
        slug: "chicha-morada-helada-1l",
        shift: "day",
        categoryId: "bebidas",
        name: "Chicha Morada Helada (1 Litro)",
        description:
          "Preparada con maíz morado, piña, canela, clavo y toque de limón fresco.",
        price: 16,
        serves: "3-4 vasos",
        accentIcon: "🟣",
        image: "/images/dish-chicha.webp",
      },
      {
        id: "day-limonada-frozen",
        slug: "limonada-frozen-de-hierbabuena",
        shift: "day",
        categoryId: "bebidas",
        name: "Limonada Frozen de Hierbabuena",
        description:
          "Refrescante vaso frozen de limón recién exprimido con hojas de hierbabuena.",
        price: 10,
        serves: "1 vaso",
        accentIcon: "🧊",
        image: "/images/dish-chicha.webp",
      },
    ],
  },

  night: {
    mode: "night",
    brandName: "7 Machos Fast Food",
    brandSubtitle: "La carne es débil · Burgers & Fast Food",
    logo: "/images/logos/icon-02.webp",
    toggleLabel: "Noche · Fast Food",
    scheduleLabel: RESTAURANT_CONFIG.nightSchedule,
    badgeText: "Al Fuego & Al Toque · Delivery y Recojo",
    heroTitle: "Burgers Jugosas,\nAlitas & Antojos",
    heroHighlight: "de Noche",
    heroDescription:
      "La carne es débil: burgers smash, salchipapas bravas y combos calientes listos para pedir por WhatsApp en segundos.",
    heroImage: "/images/hero-plate-night.webp",
    promoBanner: {
      tag: "Combo Nocturno",
      title: "Combo Doble Smash + Papas + Gaseosa",
      description:
        "Doble carne smash con queso cheddar fundido, tocino crocante, papas artesanales y bebida helada.",
      itemId: "night-combo-doble",
    },
    highlights: [
      {
        id: "hl-night-combos",
        title: "Arma tu combo",
        subtitle: "Boxes y promos nocturnas",
        categoryId: "combos",
        image: "/images/dish-combo-night.webp",
      },
      {
        id: "hl-night-burgers",
        title: "Burgers smash",
        subtitle: "Doble carne y cheddar",
        categoryId: "burgers",
        image: "/images/hero-plate-night.webp",
      },
      {
        id: "hl-night-salchipapas",
        title: "Salchipapas & alitas",
        subtitle: "Crocantes con cremas",
        categoryId: "salchipapas",
        image: "/images/dish-salchipapa.webp",
      },
      {
        id: "hl-night-bebidas",
        title: "Shakes & frías",
        subtitle: "Milkshakes y gaseosas",
        categoryId: "bebidas",
        image: "/images/dish-milkshake.webp",
      },
    ],
    categories: [
      { id: "all", label: "Todo", emoji: "🔥" },
      { id: "burgers", label: "Burgers", emoji: "🍔" },
      { id: "salchipapas", label: "Salchipapas & Alitas", emoji: "🍟" },
      { id: "combos", label: "Combos", emoji: "⚡" },
      { id: "bebidas", label: "Bebidas", emoji: "🥤" },
    ],
    items: [
      {
        id: "night-smash-clasica",
        slug: "royal-smash-clasica",
        shift: "night",
        categoryId: "burgers",
        name: "Royal Smash Clásica",
        description:
          "Carne 100% res a la plancha (150g), doble queso cheddar fundido, huevo frito, lechuga, tomate, salsa secreta y papas fritas.",
        price: 24,
        originalPrice: 26,
        badge: "Más pedida",
        serves: "Incluye papas",
        accentIcon: "🍔",
        image: "/images/hero-plate-night.webp",
      },
      {
        id: "night-bacon-bbq",
        slug: "doble-cheddar-tocino-bbq",
        shift: "night",
        categoryId: "burgers",
        name: "Doble Cheddar & Tocino BBQ",
        description:
          "Doble medallón smash jugoso, cheddar derretido, tocino ahumado crocante, aros de cebolla y salsa BBQ artesanal.",
        price: 29,
        badge: "Top Ventas",
        serves: "Incluye papas",
        accentIcon: "🥓",
        image: "/images/hero-plate-night.webp",
      },
      {
        id: "night-crispy-chicken",
        slug: "crispy-chicken-burger",
        shift: "night",
        categoryId: "burgers",
        name: "Crispy Chicken Burger",
        description:
          "Pechuga extra crocante marinada en especias, queso cheddar, coleslaw cremoso y mayonesa ahumada en pan brioche.",
        price: 23,
        serves: "Incluye papas",
        accentIcon: "🍗",
        image: "/images/hero-plate-night.webp",
      },
      {
        id: "night-salchipapa-brava",
        slug: "salchipapa-brava-con-cheddar",
        shift: "night",
        categoryId: "salchipapas",
        name: "Salchipapa Brava con Cheddar",
        description:
          "Papas nativas crujientes, hot dog frankfurter, chorizo a la parrilla, baño de salsa cheddar y huevo montado.",
        price: 22,
        badge: "Favorita",
        serves: "1-2 personas",
        accentIcon: "🍟",
        image: "/images/dish-salchipapa.webp",
      },
      {
        id: "night-alitas-x8",
        slug: "alitas-crocantes-x8",
        shift: "night",
        categoryId: "salchipapas",
        name: "Alitas Crocantes x8",
        description:
          "8 piezas bañadas en salsa a elección (BBQ, Acevichada o Búfalo Picante), servidas con papas fritas y dip ranch.",
        price: 28,
        spicyLevel: 2,
        serves: "1-2 personas",
        accentIcon: "🔥",
        image: "/images/dish-combo-night.webp",
      },
      {
        id: "night-broaster-pecho",
        slug: "pollo-broaster-crujiente",
        shift: "night",
        categoryId: "salchipapas",
        name: "Pollo Broaster Crujiente",
        description:
          "1/4 de pollo broaster dorado y jugoso con papas fritas abundantes, ensalada fresca y todas las cremas.",
        price: 21,
        serves: "1 persona",
        accentIcon: "🍗",
        image: "/images/dish-salchipapa.webp",
      },
      {
        id: "night-combo-doble",
        slug: "combo-doble-smash-papas-gaseosa",
        shift: "night",
        categoryId: "combos",
        name: "Combo Doble Smash + Papas + Gaseosa",
        description:
          "Nuestra Doble Cheddar & Tocino BBQ acompañada de papas artesanales crocantes y gaseosa personal bien helada.",
        price: 33,
        originalPrice: 38,
        badge: "Ahorra S/ 5",
        serves: "1 persona",
        accentIcon: "⚡",
        image: "/images/dish-combo-night.webp",
      },
      {
        id: "night-combo-patas",
        slug: "box-nocturno-para-2",
        shift: "night",
        categoryId: "combos",
        name: "Box Nocturno para 2",
        description:
          "2 Royal Smash Clásicas + 6 Alitas BBQ + Papas familiares con cheddar + 2 gaseosas personales.",
        price: 64,
        originalPrice: 74,
        badge: "Promo",
        serves: "2 personas",
        accentIcon: "🎉",
        image: "/images/dish-combo-night.webp",
      },
      {
        id: "night-gaseosa-personal",
        slug: "gaseosa-helada-500ml",
        shift: "night",
        categoryId: "bebidas",
        name: "Gaseosa Helada 500 ml",
        description:
          "Inca Kola, Coca-Cola o Sprite bien fría (indica tu sabor en notas).",
        price: 6,
        serves: "500 ml",
        accentIcon: "🥤",
        image: "/images/dish-milkshake.webp",
      },
      {
        id: "night-milkshake-oreo",
        slug: "milkshake-cremoso-de-oreo",
        shift: "night",
        categoryId: "bebidas",
        name: "Milkshake Cremoso de Oreo",
        description:
          "Helado artesanal batido con galletas Oreo, crema chantilly y fudge de chocolate.",
        price: 15,
        serves: "16 oz",
        accentIcon: "🥛",
        image: "/images/dish-milkshake.webp",
      },
    ],
  },
};

export const ALL_MENU_ITEMS: MenuItem[] = [
  ...SHIFT_DATA.day.items,
  ...SHIFT_DATA.night.items,
];

export function getMenuItemBySlug(slug: string): MenuItem | undefined {
  return ALL_MENU_ITEMS.find((item) => item.slug === slug);
}

export function getOptionGroupsForItem(item: MenuItem): MenuOptionGroup[] {
  if (item.optionGroups) return item.optionGroups;
  return item.shift === "day"
    ? DAY_DEFAULT_OPTION_GROUPS
    : NIGHT_DEFAULT_OPTION_GROUPS;
}
