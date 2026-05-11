import { useParams, Link } from "react-router-dom";
import { products, categories, formatINR } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useState } from "react";

const Shop = () => {
  const { slug } = useParams();
  const [sort, setSort] = useState("featured");
  let list = slug ? products.filter(p => p.category === slug) : products;
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  const cat = categories.find(c => c.slug === slug);

  return (
    <div className="container py-12">
      <div className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:text-accent">Home</Link> / <Link to="/shop" className="hover:text-accent">Shop</Link>
        {cat && <> / <span className="text-primary">{cat.name}</span></>}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">{cat ? cat.name : "All Furniture"}</h1>
          <p className="text-muted-foreground mt-2">{list.length} premium pieces · {formatINR(Math.min(...list.map(p=>p.price)))} onwards</p>
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="px-4 py-2 rounded-full border border-border bg-card text-sm">
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      <div className="flex gap-2 flex-wrap mb-8">
        <Link to="/shop" className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth ${!slug ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground"}`}>All</Link>
        {categories.map(c => (
          <Link key={c.slug} to={`/categories/${c.slug}`} className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth ${slug === c.slug ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground"}`}>{c.name}</Link>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {list.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Shop;
