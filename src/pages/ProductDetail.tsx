import { Link, useParams, useNavigate } from "react-router-dom";
import { products, formatINR } from "@/data/products";
import { Star, Minus, Plus, Heart, Truck, Shield, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const product = products.find(p => p.id === id);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product?.colors[0].name);
  const [tab, setTab] = useState<"desc" | "info" | "rev">("desc");
  const { add } = useCart();

  if (!product) return <div className="container py-20 text-center">Product not found. <Link to="/shop" className="text-accent">Back to shop</Link></div>;

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = (buy = false) => {
    add(product, qty, color);
    toast.success(`Added ${qty} × ${product.name}`);
    if (buy) nav("/cart");
  };

  return (
    <div className="container py-10">
      <div className="text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-accent">Home</Link> / <Link to="/shop" className="hover:text-accent">Shop</Link> / <Link to={`/categories/${product.category}`} className="hover:text-accent capitalize">{product.category}</Link> / <span className="text-primary">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="bg-secondary rounded-3xl aspect-square overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer ${i === 0 ? "border-accent" : "border-transparent"}`}>
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm text-accent uppercase tracking-wider font-semibold capitalize">{product.category}</div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mt-2">{product.name}</h1>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className={i < Math.round(product.rating) ? "fill-gold text-gold" : "text-muted"} />)}</div>
            <span className="text-sm text-muted-foreground">{product.rating} · {product.reviews} reviews</span>
          </div>
          <div className="flex items-end gap-3 mt-5">
            <span className="text-4xl font-bold text-primary">{formatINR(product.price)}</span>
            {product.originalPrice && <span className="text-lg text-muted-foreground line-through pb-1">{formatINR(product.originalPrice)}</span>}
            {product.originalPrice && <span className="text-sm bg-accent/15 text-accent px-2 py-1 rounded-full font-semibold">Save {formatINR(product.originalPrice - product.price)}</span>}
          </div>
          <p className="text-muted-foreground mt-5 leading-relaxed">{product.description}</p>

          <div className="mt-6">
            <div className="text-sm font-semibold text-primary mb-2">Color: <span className="text-muted-foreground font-normal">{color}</span></div>
            <div className="flex gap-2">
              {product.colors.map(c => (
                <button key={c.name} onClick={() => setColor(c.name)} className={`w-10 h-10 rounded-full border-2 transition-smooth ${color === c.name ? "border-accent scale-110" : "border-border"}`} style={{ backgroundColor: c.hex }} aria-label={c.name} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <div className="flex items-center border border-border rounded-full">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center hover:text-accent"><Minus size={16} /></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center hover:text-accent"><Plus size={16} /></button>
            </div>
            <button onClick={() => handleAdd()} className="flex-1 min-w-[140px] bg-primary text-primary-foreground py-3 px-6 rounded-full font-semibold hover:bg-accent transition-smooth">Add to Cart</button>
            <button onClick={() => handleAdd(true)} className="flex-1 min-w-[140px] bg-accent text-accent-foreground py-3 px-6 rounded-full font-semibold hover:opacity-90 transition-smooth">Buy Now</button>
            <button className="w-12 h-12 rounded-full border border-border hover:text-accent flex items-center justify-center" aria-label="Wishlist"><Heart size={18} /></button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
            {[{ I: Truck, t: "Free Delivery" }, { I: RefreshCw, t: "7-Day Returns" }, { I: Shield, t: `${product.specs.warranty} Warranty` }].map(x => (
              <div key={x.t} className="flex items-center gap-2 p-3 bg-secondary rounded-xl">
                <x.I size={18} className="text-accent" /><span className="font-medium text-primary">{x.t}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-xs text-muted-foreground">SKU: USF-{product.id.toUpperCase()} · Ships from Jaipur, India</div>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-16">
        <div className="flex gap-6 border-b border-border">
          {[["desc", "Description"], ["info", "Specifications"], ["rev", "Reviews"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k as any)} className={`pb-3 font-semibold transition-smooth ${tab === k ? "text-accent border-b-2 border-accent" : "text-muted-foreground"}`}>{l}</button>
          ))}
        </div>
        <div className="py-8">
          {tab === "desc" && (
            <div className="prose max-w-3xl text-foreground/80 leading-relaxed">
              <p>{product.description}</p>
              <p className="mt-4">Each piece is hand-finished by master karigars in Rajasthan, ensuring no two are exactly alike. Our wood is FSC-certified and naturally seasoned for over 90 days to prevent warping in Indian climates.</p>
            </div>
          )}
          {tab === "info" && (
            <table className="w-full max-w-2xl border border-border rounded-xl overflow-hidden">
              <tbody>
                {Object.entries(product.specs).map(([k, v], i) => (
                  <tr key={k} className={i % 2 ? "bg-secondary" : "bg-card"}>
                    <td className="p-4 font-semibold text-primary capitalize w-1/3">{k}</td>
                    <td className="p-4 text-muted-foreground">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === "rev" && (
            <div className="space-y-5 max-w-2xl">
              {[
                { n: "Meera Kapoor", c: "Delhi", t: "Absolutely stunning. Worth every rupee." },
                { n: "Arjun Reddy", c: "Hyderabad", t: "Solid wood, quality finish. Highly recommend." },
              ].map(r => (
                <div key={r.n} className="p-5 bg-card rounded-2xl shadow-card">
                  <div className="flex gap-1 mb-2">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}</div>
                  <p className="text-foreground/80">"{r.t}"</p>
                  <div className="text-xs text-muted-foreground mt-2">{r.n} · {r.c}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl font-serif font-bold text-primary mb-6">Related Products</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
