import { Link } from "react-router-dom";
import { Star, ShoppingBag } from "lucide-react";
import { Product, formatINR } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export const ProductCard = ({ product }: { product: Product }) => {
  const { add } = useCart();
  const discount = product.originalPrice ? Math.round(100 - (product.price / product.originalPrice) * 100) : 0;
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
      <Link to={`/product/${product.id}`} className="block relative aspect-square bg-secondary overflow-hidden">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-semibold px-2.5 py-1 rounded-full">{discount}% OFF</span>
        )}
      </Link>
      <div className="p-5">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold text-primary truncate hover:text-accent transition-smooth">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 mt-1 text-sm">
          <Star size={14} className="fill-gold text-gold" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-primary">{formatINR(product.price)}</span>
            {product.originalPrice && <span className="ml-2 text-xs text-muted-foreground line-through">{formatINR(product.originalPrice)}</span>}
          </div>
          <button
            onClick={(e) => { e.preventDefault(); add(product); toast.success(`${product.name} added to cart`); }}
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground hover:bg-accent flex items-center justify-center transition-smooth"
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
