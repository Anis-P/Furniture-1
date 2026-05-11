import { Link } from "react-router-dom";
import { categories, products } from "@/data/products";

const cover = (slug: string) => products.find(p => p.category === slug)?.image;

const Categories = () => (
  <div className="container py-12">
    <div className="text-center mb-10">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">Browse Categories</h1>
      <p className="text-muted-foreground mt-3">Curated furniture for every space in your Indian home</p>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(c => (
        <Link key={c.slug} to={`/categories/${c.slug}`} className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
          <img src={cover(c.slug)} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-smooth" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
          <div className="absolute bottom-6 left-6 text-primary-foreground">
            <h3 className="font-serif text-2xl font-bold">{c.name}</h3>
            <p className="text-sm opacity-90 mt-1">{c.count} items · Shop now →</p>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

export default Categories;
