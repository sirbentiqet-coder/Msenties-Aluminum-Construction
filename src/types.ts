export type ActiveSection = 'home' | 'services' | 'estimator' | 'portfolio' | 'reviews' | 'quote';

export type ProfileColor = 'charcoal' | 'bronze' | 'natural' | 'white';

export interface ProfileOption {
  id: ProfileColor;
  name: string;
  hex: string;
  description: string;
  premiumFactor: number; // multiplier for raw material quality
}

export type GlassType = 'clear' | 'tinted' | 'toughened' | 'double';

export interface GlassOption {
  id: GlassType;
  name: string;
  description: string;
  pricePerSqm: number;
}

export type ProductType = 'folding-door' | 'sliding-door' | 'window-casement' | 'shopfront' | 'balustrade' | 'custom-gate';

export interface ProductOption {
  id: ProductType;
  name: string;
  basePricePerSqm: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
  defaultWidth: number;
  defaultHeight: number;
  description: string;
}

export interface EstimatorState {
  productType: ProductType;
  profileColor: ProfileColor;
  glassType: GlassType;
  width: number; // in meters
  height: number; // in meters
  includeInstallation: boolean;
  requiresDemolition: boolean;
}

export interface EstimateResult {
  baseCost: number;
  profilePremium: number;
  glassCost: number;
  demolitionCost: number;
  installationCost: number;
  vatAmount: number;
  subtotal: number;
  total: number;
  minEstimatedDays: number;
  maxEstimatedDays: number;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  location: string;
  specs: string;
  profile: string;
  imageTheme: string; // fallback color styling gradient for card placeholder
  imageUrl: string;
  description: string;
  tags: string[];
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}
