export interface StorefrontProduct {
  sku: string;
  name: string;
  basePriceUsd: number;
  isSubscription: boolean;
  inStock: boolean;
}

export interface MarketTaxConfig {
  countryCode: 'US' | 'UK' | 'DE' | 'IN';
  currency: 'USD' | 'GBP' | 'EUR' | 'INR';
  conversionRate: number;
  vatRate: number; // e.g., 0.20 = 20% VAT
}

export const STOREFRONT_PRODUCTS: StorefrontProduct[] = [
  {
    sku: 'SN-BOOK-101',
    name: 'Computational Data Science Hardcover',
    basePriceUsd: 100.0,
    isSubscription: false,
    inStock: true,
  },
  {
    sku: 'SN-SUB-202',
    name: 'Annual Digital Journal Access',
    basePriceUsd: 250.0,
    isSubscription: true,
    inStock: true,
  },
  {
    sku: 'SN-MONO-303',
    name: 'Quantum Systems Monograph',
    basePriceUsd: 80.0,
    isSubscription: false,
    inStock: false,
  },
];

export const INTERNATIONAL_MARKETS: MarketTaxConfig[] = [
  { countryCode: 'US', currency: 'USD', conversionRate: 1.0, vatRate: 0.0 },
  { countryCode: 'UK', currency: 'GBP', conversionRate: 0.78, vatRate: 0.20 },
  { countryCode: 'DE', currency: 'EUR', conversionRate: 0.92, vatRate: 0.19 },
  { countryCode: 'IN', currency: 'INR', conversionRate: 84.0, vatRate: 0.18 },
];

export const calculateTotalWithTax = (
  basePriceUsd: number,
  market: MarketTaxConfig
): number => {
  const convertedSubtotal = basePriceUsd * market.conversionRate;
  const totalWithTax = convertedSubtotal * (1 + market.vatRate);
  return Number(totalWithTax.toFixed(2));
};