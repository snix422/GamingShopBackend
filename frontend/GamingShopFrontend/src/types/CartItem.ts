export type CartItemPayload = {
  id: string | number;
  name: string;
  league: string;
  isRecommended: boolean;
  image: string;
  description: string;
  slug: string;
  size: string;
  price: number;
  stock: number;
};

export interface CartItemType extends CartItemPayload {
  amount: number;
}
