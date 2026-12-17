import type { MenuOptionGroup } from "@/types";

export const CEVICHERIA_OPTION_GROUPS: MenuOptionGroup[] = [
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

export const BURGERS_OPTION_GROUPS: MenuOptionGroup[] = [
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
    id: "extras-burger",
    title: "¿Extras para tu burger?",
    subtitle: "Selecciona hasta 2",
    required: false,
    type: "multiple",
    maxSelect: 2,
    options: [
      { id: "cheddar-extra", label: "Extra queso cheddar", price: 4.0 },
      { id: "tocino-extra", label: "Extra tocino ahumado", price: 5.5 },
      { id: "huevo-montado", label: "Huevo frito montado", price: 3.5 },
      { id: "aros-cebolla", label: "Aros de cebolla (4 u.)", price: 6.0 },
    ],
  },
  {
    id: "bebida-extra-burgers",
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
];

export const POLLERIA_OPTION_GROUPS: MenuOptionGroup[] = [
  {
    id: "presa-polleria",
    title: "Preferencia de presa",
    subtitle: "Elige una opción",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "mixto", label: "Mixto / Surtido" },
      { id: "parte-pecho", label: "Parte pecho" },
      { id: "parte-pierna", label: "Parte pierna" },
    ],
  },
  {
    id: "cremas-polleria",
    title: "Cremas de la casa",
    subtitle: "Elige una opción",
    required: true,
    type: "single",
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: "todas-salsas", label: "Ají pollero, mayonesa y huacatay" },
      { id: "solo-aji-mayo", label: "Solo ají pollero y mayonesa" },
      { id: "sin-cremas", label: "Sin cremas" },
    ],
  },
  {
    id: "adicionales-brasa",
    title: "Agrega adicionales",
    subtitle: "Selecciona hasta 2",
    required: false,
    type: "multiple",
    maxSelect: 2,
    options: [
      { id: "porcion-papas", label: "Porción extra de papas", price: 12.0 },
      { id: "arroz-chaufa", label: "Porción de arroz chaufa", price: 11.0 },
      { id: "ensalada-fresca", label: "Ensalada fresca adicional", price: 9.0 },
    ],
  },
  {
    id: "bebida-extra-polleria",
    title: "¿Desea agregar bebida?",
    subtitle: "Si eliges opciones: Selecciona al menos 1",
    required: false,
    type: "quantity",
    options: [
      { id: "inca-1l", label: "Inca Kola 1.5 L", price: 14.0 },
      { id: "coca-1l", label: "Coca-Cola 1.5 L", price: 14.0 },
      { id: "chicha-1l", label: "Jarra Chicha Morada 1 L", price: 18.0 },
      { id: "gaseosa-500", label: "Gaseosa Personal 500 ml", price: 6.5 },
    ],
  },
];
