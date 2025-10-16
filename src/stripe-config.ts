export interface StripeProduct {
  id: string;
  priceId: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  mode: 'payment' | 'subscription';
}

export const STRIPE_PRODUCTS: StripeProduct[] = [
  {
    id: 'prod_TEMai7z3q6ECk4',
    priceId: 'price_1SHtqzJl50FvYXbpJVmu6aWy',
    name: 'Holy Mate™ Yerba Mate Matte Latte',
    description: 'Meet Holy Mate™, the world\'s first super powder latte designed to help you burn fat, boost energy, and sharpen your mind — naturally. Powered by Yerba Mate and Yaupon Tea, this clean plant-based formula works with your body to enhance metabolism, focus, and inner balance — without sugar crashes or synthetic caffeine. Each scoop transforms into a creamy, energizing Matte Latte, packed with antioxidants, amino acids, and natural adaptogens that help you feel lighter, brighter.',
    price: 49.99,
    currency: 'usd',
    mode: 'subscription'
  },
  {
    id: 'prod_glow_gummies',
    priceId: 'price_glow_gummies_sub',
    name: 'Holy Mate Glow Gummies — Strawberry Hibiscus',
    description: 'Experience radiant skin and natural vitality in every bite. Holy Mate Glow Gummies combine the beauty-boosting power of strawberry and hibiscus with antioxidants, hydration support, and skin-loving nutrients. Crafted with care, this premium formula helps nourish from within — making wellness delicious, easy, and glow-worthy.',
    price: 34.99,
    currency: 'usd',
    mode: 'subscription'
  }
];

export const stripeProducts = STRIPE_PRODUCTS;

export function getProductByPriceId(priceId: string): StripeProduct | undefined {
  return stripeProducts.find(product => product.priceId === priceId);
}