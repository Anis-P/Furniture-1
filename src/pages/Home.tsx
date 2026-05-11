import { Link } from "react-router-dom";
import { ArrowRight, Truck, RefreshCw, Award, Leaf, Sparkles, Star } from "lucide-react";
import heroChair from "@/assets/hero-chair.jpg";
import saleSofa from "@/assets/sale-sofa.jpg";
import living from "@/assets/lifestyle-living.jpg";
import bedroom from "@/assets/lifestyle-bedroom.jpg";
import dining from "@/assets/lifestyle-dining.jpg";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import { useEffect, useState } from "react";

const features = [
  { icon: Truck, title: "Free Delivery", text: "Across India" },
  { icon: RefreshCw, title: "Easy Returns", text: "7-day no-questions" },
  { icon: Leaf, title: "Made in India", text: "Crafted by artisans" },
  { icon: Award, title: "Premium Wood", text: "Solid sheesham & teak" },
];

const reviews = [
  { name: "Aanya Sharma", city: "Mumbai", text: "The Kavya sofa is the centrepiece of our living room now. Quality is just outstanding for the price.", rating: 5 },
  { name: "Rohan Iyer", city: "Bengaluru", text: "Delivery was prompt across India and the assembly was seamless. Genuine sheesham wood, very impressed.", rating: 5 },
  { name: "Priya Menon", city: "Pune", text: "Beautiful craftsmanship and the colours are exactly as shown. UrbanSutra is now my go-to brand.", rating: 5 },
];

const blogs = [
  { title: "5 Vastu Tips for Arranging Your Living Room", img: living, date: "12 April 2026" },
  { title: "Sheesham vs Teak: Choosing the Right Wood for Indian Homes", img: bedroom, date: "28 March 2026" },
  { title: "Small Flat? 7 Space-Saving Furniture Ideas", img: dining, date: "10 March 2026" },
];

const Countdown = () => {
  const [t, setT] = useState({ h: 23, m: 59, s: 59 });
  useEffect(() => {
    const i = setInterval(() => {
      setT(p => {
        let { h, m, s } = p;
        s--; if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="flex gap-3">
      {([["Hours", t.h], ["Mins", t.m], ["Secs", t.s]] as const).map(([l, v]) => (
        <div key={l} className="bg-primary text-primary-foreground rounded-xl px-4 py-3 min-w-[70px] text-center">
          <div className="text-2xl font-bold tabular-nums">{String(v).padStart(2, "0")}</div>
          <div className="text-[10px] uppercase tracking-wider opacity-70">{l}</div>
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const trending = products.filter(p => p.trending);
  return (
    <>
      {/* HERO */}
      <section className="gradient-hero overflow-hidden">
        <div className="container grid lg:grid-cols-2 gap-10 items-center py-16 lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-accent uppercase tracking-wider mb-5">
              <Sparkles size={16} /> Trendy Collections
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05] text-primary">
              Make Your Interior <span className="text-accent italic">Unique</span> & Modern
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed">
              Premium handcrafted furniture for the modern Indian home. Solid wood, soulful design, delivered free across India.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition-smooth shadow-soft">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/categories" className="inline-flex items-center gap-2 border-2 border-primary text-primary px-7 py-3.5 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth">
                Explore Collection
              </Link>
            </div>
            <div className="flex items-center gap-4 mt-10">
              <div className="flex -space-x-2">
                {["bg-accent","bg-gold","bg-sage"].map((c,i) => <div key={i} className={`w-9 h-9 rounded-full border-2 border-background ${c}`} />)}
              </div>
              <p className="text-sm text-muted-foreground">Trusted by <span className="font-semibold text-primary">10,000+</span> Indian homes</p>
            </div>
          </div>
          <div className="relative animate-fade-in">
            <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl" />
            <img src={heroChair} alt="Premium teal accent chair" className="relative w-full max-w-xl mx-auto animate-float rounded-3xl shadow-elegant" />
            <div className="absolute bottom-6 left-6 bg-card rounded-xl shadow-elegant p-4 hidden md:block">
              <div className="text-xs text-muted-foreground">Featured</div>
              <div className="font-semibold text-primary">Ananta Chair</div>
              <div className="text-accent font-bold">₹14,999</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map(f => (
          <div key={f.title} className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-card">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent shrink-0">
              <f.icon size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-primary text-sm">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="container py-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif font-bold text-primary">Shop by Category</h2>
          <p className="text-muted-foreground mt-2">Curated collections for every corner of your home</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(c => (
            <Link key={c.slug} to={`/categories/${c.slug}`} className="group p-6 bg-card rounded-2xl text-center shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth">
              <div className="w-16 h-16 mx-auto rounded-full gradient-hero flex items-center justify-center mb-3 group-hover:gradient-accent transition-smooth">
                <span className="text-2xl">🪑</span>
              </div>
              <h3 className="font-serif font-semibold text-primary">{c.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{c.count} items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="container py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-4xl font-serif font-bold text-primary">Trending Products</h2>
            <p className="text-muted-foreground mt-2">Most loved pieces this season</p>
          </div>
          <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-smooth">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* SHOWCASE GRID */}
      <section className="container py-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif font-bold text-primary">Discover Our Showcase</h2>
          <p className="text-muted-foreground mt-2">A curated mix of décor & statement pieces</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/product/diya-lamp" className="row-span-2 relative rounded-2xl overflow-hidden group min-h-[400px]">
            <img src={products[5].image} alt="Lamp" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-smooth" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-5 left-5 text-primary-foreground">
              <div className="text-sm opacity-80">Decor</div>
              <h3 className="font-serif text-2xl font-semibold">Diya Lamp</h3>
            </div>
          </Link>
          {[products[1], products[6], products[3], products[7]].map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="relative rounded-2xl overflow-hidden group aspect-square">
              <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-smooth" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              <div className="absolute bottom-3 left-3 text-primary-foreground opacity-0 group-hover:opacity-100 transition-smooth">
                <h3 className="font-serif text-lg font-semibold">{p.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SALE */}
      <section className="container py-12">
        <div className="rounded-3xl bg-gradient-to-br from-secondary to-muted p-8 md:p-14 grid md:grid-cols-2 gap-8 items-center overflow-hidden relative">
          <div>
            <span className="text-accent font-semibold uppercase tracking-wider text-sm">Limited Time</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-3">Sale Ends in 24 Hours</h2>
            <p className="text-muted-foreground mt-3 max-w-md">Up to 30% off on best-selling sofas. Bring home Indian craftsmanship at unbeatable prices.</p>
            <div className="mt-6"><Countdown /></div>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-semibold hover:bg-accent transition-smooth mt-7">
              Order Now <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative">
            <img src={saleSofa} alt="Sale Sofa" loading="lazy" className="w-full max-w-md mx-auto animate-float" />
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="gradient-hero py-20 mt-12">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-primary">Why Choose UrbanSutra</h2>
            <p className="text-muted-foreground mt-2">Built on tradition, designed for today</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "10K+", l: "Indian Homes" },
              { n: "500+", l: "Master Artisans" },
              { n: "4.8★", l: "Avg Rating" },
              { n: "7Y", l: "Wood Warranty" },
            ].map(s => (
              <div key={s.l} className="bg-card rounded-2xl p-8 text-center shadow-card">
                <div className="text-4xl font-serif font-bold text-accent">{s.n}</div>
                <div className="text-sm text-muted-foreground mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container py-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif font-bold text-primary">What Our Customers Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map(r => (
            <div key={r.name} className="bg-card rounded-2xl p-7 shadow-card">
              <div className="flex gap-1 mb-3">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}</div>
              <p className="text-foreground/80 leading-relaxed">"{r.text}"</p>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-primary">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.city}, India</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="container py-12">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif font-bold text-primary">From Our Journal</h2>
          <p className="text-muted-foreground mt-2">Interior design inspiration for Indian homes</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map(b => (
            <article key={b.title} className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth group cursor-pointer">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={b.img} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
              </div>
              <div className="p-6">
                <div className="text-xs text-accent font-semibold uppercase tracking-wider">{b.date}</div>
                <h3 className="font-serif text-xl font-semibold text-primary mt-2 group-hover:text-accent transition-smooth">{b.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container pb-20">
        <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Join the UrbanSutra Family</h2>
          <p className="opacity-80 mt-3 max-w-lg mx-auto">Subscribe for early access to drops, festive offers and design tips.</p>
          <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6">
            <input type="email" required placeholder="your@email.com" className="flex-1 px-5 py-3 rounded-full text-foreground bg-background outline-none" />
            <button className="bg-accent text-accent-foreground px-7 py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
