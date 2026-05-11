import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

const Cart = () => {
  const { items, setQty, remove, total, clear } = useCart();
  if (items.length === 0)
    return (
      <div className="container py-24 text-center">
        <ShoppingBag size={64} className="mx-auto text-muted-foreground" />
        <h1 className="text-3xl font-serif font-bold text-primary mt-6">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2">Discover our handcrafted Indian furniture collection.</p>
        <Link to="/shop" className="inline-block mt-6 bg-accent text-accent-foreground px-7 py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">Continue Shopping</Link>
      </div>
    );
  const shipping = total > 25000 ? 0 : 499;
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-serif font-bold text-primary mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(i => (
            <div key={i.product.id} className="flex gap-4 p-4 bg-card rounded-2xl shadow-card">
              <Link to={`/product/${i.product.id}`} className="w-28 h-28 bg-secondary rounded-xl overflow-hidden shrink-0">
                <img src={i.product.image} alt={i.product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1">
                <Link to={`/product/${i.product.id}`} className="font-serif text-lg font-semibold text-primary hover:text-accent">{i.product.name}</Link>
                {i.color && <div className="text-xs text-muted-foreground mt-1">Color: {i.color}</div>}
                <div className="text-accent font-bold mt-1">{formatINR(i.product.price)}</div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => remove(i.product.id)} className="text-muted-foreground hover:text-destructive"><Trash2 size={18} /></button>
                <div className="flex items-center border border-border rounded-full">
                  <button onClick={() => setQty(i.product.id, i.qty - 1)} className="w-8 h-8 flex items-center justify-center"><Minus size={14} /></button>
                  <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                  <button onClick={() => setQty(i.product.id, i.qty + 1)} className="w-8 h-8 flex items-center justify-center"><Plus size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl p-6 shadow-card h-fit sticky top-24">
          <h2 className="font-serif text-xl font-bold text-primary mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatINR(total)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="font-semibold">{shipping === 0 ? "FREE" : formatINR(shipping)}</span></div>
            <div className="border-t border-border pt-3 mt-3 flex justify-between text-lg"><span className="font-bold text-primary">Total</span><span className="font-bold text-accent">{formatINR(total + shipping)}</span></div>
          </div>
          <button onClick={() => { toast.success("Order placed! We'll contact you shortly."); clear(); }} className="w-full mt-5 bg-accent text-accent-foreground py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">Checkout</button>
          <Link to="/shop" className="block text-center text-sm text-muted-foreground mt-3 hover:text-accent">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
