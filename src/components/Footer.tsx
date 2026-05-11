import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-20">
    <div className="container py-16 grid md:grid-cols-4 gap-10">
      <div>
        <h3 className="text-2xl font-serif font-bold mb-4">UrbanSutra</h3>
        <p className="text-sm text-primary-foreground/70 leading-relaxed">Handcrafted premium furniture, made in India for the modern Indian home.</p>
        <div className="flex gap-3 mt-5">
          {[Facebook, Instagram, Twitter].map((I, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"><I size={16} /></a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-base">Shop</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/70">
          <li><Link to="/shop" className="hover:text-accent">All Furniture</Link></li>
          <li><Link to="/categories/sofa" className="hover:text-accent">Sofas</Link></li>
          <li><Link to="/categories/beds" className="hover:text-accent">Beds</Link></li>
          <li><Link to="/categories/dining" className="hover:text-accent">Dining</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-base">Company</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/70">
          <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
          <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          <li><a href="#" className="hover:text-accent">Shipping</a></li>
          <li><a href="#" className="hover:text-accent">Returns</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-base">Get in Touch</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/70">
          <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> Bengaluru, Karnataka, India</li>
          <li className="flex gap-2"><Phone size={16} /> +91 1234567890</li>
          <li className="flex gap-2"><Mail size={16} /> hello@urbansutra.in</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
      © {new Date().getFullYear()} UrbanSutra Furniture · Made with ❤️ in India
    </div>
  </footer>
);
