import sofa from "@/assets/product-sofa.jpg";
import chair from "@/assets/product-chair.jpg";
import bed from "@/assets/product-bed.jpg";
import dining from "@/assets/product-dining.jpg";
import desk from "@/assets/product-desk.jpg";
import lamp from "@/assets/product-lamp.jpg";
import coffee from "@/assets/product-coffee.jpg";
import heroChair from "@/assets/hero-chair.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  colors: { name: string; hex: string }[];
  description: string;
  specs: { material: string; dimensions: string; weight: string; warranty: string };
  trending?: boolean;
};

export const products: Product[] = [
  {
    id: "kavya-sofa",
    name: "Kavya 3-Seater Sofa",
    price: 38999,
    originalPrice: 49999,
    rating: 4.8,
    reviews: 248,
    image: sofa,
    category: "sofa",
    colors: [{ name: "Beige", hex: "#d9c9a8" }, { name: "Charcoal", hex: "#3a3a3a" }, { name: "Olive", hex: "#7d8a5a" }],
    description: "Crafted by master artisans in Jodhpur, the Kavya sofa pairs solid sheesham wood legs with hand-tailored upholstery. The deep cushions are filled with high-resilience foam wrapped in soft cotton — perfect for long Sunday afternoons in your Indian home.",
    specs: { material: "Sheesham wood frame, cotton-linen upholstery", dimensions: '78"W x 34"D x 32"H', weight: "42 kg", warranty: "5 Years" },
    trending: true,
  },
  {
    id: "ananta-chair",
    name: "Ananta Accent Chair",
    price: 14999,
    originalPrice: 18999,
    rating: 4.9,
    reviews: 412,
    image: heroChair,
    category: "chairs",
    colors: [{ name: "Teal", hex: "#2c7a7b" }, { name: "Mustard", hex: "#d69e2e" }],
    description: "An elegant statement chair that brings a pop of colour to any modern Indian flat. Premium velvet upholstery with brass-tipped solid wood legs.",
    specs: { material: "Velvet, solid mango wood", dimensions: '30"W x 32"D x 34"H', weight: "14 kg", warranty: "3 Years" },
    trending: true,
  },
  {
    id: "rajwada-bed",
    name: "Rajwada King Bed",
    price: 54999,
    originalPrice: 69999,
    rating: 4.7,
    reviews: 186,
    image: bed,
    category: "beds",
    colors: [{ name: "Walnut", hex: "#5d4037" }],
    description: "Inspired by Rajasthani heritage, this king-size bed features a tufted upholstered headboard and solid sheesham wood frame.",
    specs: { material: "Solid sheesham wood, fabric headboard", dimensions: "King 78\" x 72\"", weight: "85 kg", warranty: "7 Years" },
    trending: true,
  },
  {
    id: "saanjh-dining",
    name: "Saanjh 6-Seater Dining Set",
    price: 64999,
    originalPrice: 84999,
    rating: 4.8,
    reviews: 132,
    image: dining,
    category: "dining",
    colors: [{ name: "Honey", hex: "#a0673a" }],
    description: "Bring family together around the Saanjh dining set — handcrafted from solid sheesham with hand-carved chair backs.",
    specs: { material: "Solid sheesham wood", dimensions: '72"L x 36"W x 30"H', weight: "95 kg", warranty: "5 Years" },
    trending: true,
  },
  {
    id: "kaarya-desk",
    name: "Kaarya Work Desk",
    price: 22999,
    rating: 4.6,
    reviews: 88,
    image: desk,
    category: "office",
    colors: [{ name: "Walnut", hex: "#6d4423" }],
    description: "A premium home-office desk with five drawers and clean mid-century lines. Perfect for the modern Indian work-from-home setup.",
    specs: { material: "Engineered + solid wood", dimensions: '55"W x 24"D x 30"H', weight: "38 kg", warranty: "3 Years" },
  },
  {
    id: "diya-lamp",
    name: "Diya Brass Tripod Lamp",
    price: 8499,
    originalPrice: 10999,
    rating: 4.9,
    reviews: 305,
    image: lamp,
    category: "decor",
    colors: [{ name: "Brass", hex: "#b08d57" }],
    description: "Hand-finished brass tripod lamp with a soft linen shade. Adds warm, ambient light to any corner.",
    specs: { material: "Solid brass, linen shade", dimensions: 'H 60"', weight: "5 kg", warranty: "2 Years" },
  },
  {
    id: "marble-coffee",
    name: "Aaina Marble Coffee Table",
    price: 18999,
    originalPrice: 23999,
    rating: 4.7,
    reviews: 142,
    image: coffee,
    category: "decor",
    colors: [{ name: "White Marble", hex: "#f5f1ea" }],
    description: "Italian-style marble top on a hand-turned teakwood base. A timeless centrepiece for your living room.",
    specs: { material: "Marble + teakwood", dimensions: 'Ø 36" x 18"H', weight: "28 kg", warranty: "3 Years" },
  },
  {
    id: "vintage-chair",
    name: "Vintage Dining Chair",
    price: 6999,
    originalPrice: 8999,
    rating: 4.5,
    reviews: 96,
    image: chair,
    category: "chairs",
    colors: [{ name: "Teakwood", hex: "#a0673a" }],
    description: "Hand-carved solid wood dining chair with a cushioned seat. Sold individually.",
    specs: { material: "Solid sheesham wood", dimensions: '18"W x 20"D x 36"H', weight: "7 kg", warranty: "3 Years" },
  },
];

export const categories = [
  { slug: "sofa", name: "Sofas", count: products.filter(p => p.category === "sofa").length },
  { slug: "chairs", name: "Chairs", count: products.filter(p => p.category === "chairs").length },
  { slug: "beds", name: "Beds", count: products.filter(p => p.category === "beds").length },
  { slug: "dining", name: "Dining", count: products.filter(p => p.category === "dining").length },
  { slug: "office", name: "Office", count: products.filter(p => p.category === "office").length },
  { slug: "decor", name: "Decor", count: products.filter(p => p.category === "decor").length },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
