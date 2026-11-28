export interface Product {
  handle: string;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

const img = (h: string) => `/images/products/${h}.svg`;

export const products: Product[] = [
  { handle: "compounded-semaglutide", title: "Compounded Semaglutide", price: 296, category: "Weight Loss", image: img("semaglutide"), description: "A once-weekly GLP-1 injection that helps reduce appetite and supports steady, sustainable weight loss." },
  { handle: "compounded-tirzepatide", title: "Compounded Tirzepatide", price: 396, category: "Weight Loss", image: img("tirzepatide"), description: "A dual GLP-1/GIP agonist for patients who want a more powerful approach to weight management." },
  { handle: "nad-plus", title: "NAD+ Injections", price: 149, category: "Anti-Aging", image: img("nad-plus"), description: "Support cellular energy, focus and healthy aging with a coenzyme found in every cell of your body." },
  { handle: "sermorelin", title: "Sermorelin", price: 199, category: "Strength", image: img("sermorelin"), description: "A peptide that encourages your body's natural growth hormone production for recovery and lean muscle." },
  { handle: "finasteride", title: "Finasteride", price: 25, category: "Hair Growth", image: img("finasteride"), description: "A daily tablet clinically shown to slow hair loss and help regrow hair at the crown." },
  { handle: "oral-minoxidil", title: "Oral Minoxidil", price: 35, category: "Hair Growth", image: img("minoxidil"), description: "Low-dose oral minoxidil that promotes fuller, thicker hair without the mess of topicals." },
  { handle: "glutathione", title: "Glutathione", price: 129, category: "Anti-Aging", image: img("glutathione"), description: "The body's master antioxidant, supporting detoxification, skin clarity and immune health." },
  { handle: "bupropion", title: "Bupropion", price: 45, category: "Mood", image: img("bupropion"), description: "A clinician-prescribed option for mood support that's weight-neutral and non-sedating." },
];

export const getProduct = (handle: string) => products.find((p) => p.handle === handle);
