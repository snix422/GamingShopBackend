import type { ProductType } from "../types/Product";
import type { LeagueType } from "../types/League";
import type { CartItemPayload } from "../types/CartItem";

const createSizes = (basePrice: number, xlQuantity = 3) => [
  { size: "S", price: basePrice - 10, quantity: 6 },
  { size: "M", price: basePrice - 10, quantity: 8 },
  { size: "L", price: basePrice, quantity: 5 },
  { size: "XL", price: basePrice + 10, quantity: xlQuantity },
];

export const productsFixture: ProductType[] = [
  {
    id: "prod-dortmund",
    name: "Koszulka domowa Borussia Dortmund 26/27",
    sizes: createSizes(339.99),
    imageUrl: "https://placehold.co/600x750?text=Dortmund",
    description: "Żółto-czarna koszulka Borussii.",
    teamName: "Borussia Dortmund",
    leagueName: "Bundesliga",
  },
  {
    id: "prod-real",
    name: "Koszulka domowa Real Madrid 26/27",
    sizes: createSizes(389.99, 0),
    imageUrl: "https://placehold.co/600x750?text=Real+Madrid",
    description: "Biała koszulka Realu Madryt.",
    teamName: "Real Madrid",
    leagueName: "La Liga",
  },
  {
    id: "prod-barca",
    name: "Koszulka domowa FC Barcelona 26/27",
    sizes: createSizes(379.99),
    imageUrl: "https://placehold.co/600x750?text=Barcelona",
    description: "Koszulka FC Barcelona.",
    teamName: "FC Barcelona",
    leagueName: "La Liga",
  },
];

export const leaguesFixture: LeagueType[] = [
  {
    id: "league-bundesliga",
    name: "Bundesliga",
    country: "Niemcy",
    imageUrl: "",
  },
  {
    id: "league-laliga",
    name: "La Liga",
    country: "Hiszpania",
    imageUrl: "",
  },
];

export const cartItemFixture: CartItemPayload = {
  id: "prod-real",
  name: "Koszulka domowa Real Madrid 26/27",
  league: "La Liga",
  isRecommended: false,
  image: "https://placehold.co/600x750?text=Real+Madrid",
  description: "Biała koszulka Realu Madryt.",
  slug: "real-madrid",
  size: "L",
  price: 389.99,
  stock: 5,
};
