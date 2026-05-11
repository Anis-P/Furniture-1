import living from "@/assets/lifestyle-living.jpg";
import { Award, Leaf, Heart, Users } from "lucide-react";

const About = () => (
  <>
    <section className="gradient-hero py-20">
      <div className="container text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary">Our Story</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-5">A modern Indian furniture brand rooted in centuries-old craftsmanship.</p>
      </div>
    </section>
    <section className="container py-16 grid md:grid-cols-2 gap-12 items-center">
      <img src={living} alt="UrbanSutra workshop" loading="lazy" className="rounded-3xl shadow-elegant" />
      <div>
        <h2 className="text-3xl font-serif font-bold text-primary">Crafted in India, for Indian homes</h2>
        <p className="text-muted-foreground mt-4 leading-relaxed">Founded in 2019 in Jaipur, UrbanSutra began with a simple belief — every Indian home deserves furniture that honours our craft heritage while fitting beautifully into modern apartments and villas.</p>
        <p className="text-muted-foreground mt-3 leading-relaxed">Today we work with 500+ master karigars across Rajasthan, Gujarat and Karnataka, blending traditional joinery with contemporary design.</p>
      </div>
    </section>
    <section className="bg-secondary py-16">
      <div className="container grid md:grid-cols-4 gap-6">
        {[
          { I: Leaf, t: "Sustainable", d: "FSC-certified solid woods, naturally seasoned." },
          { I: Award, t: "Premium", d: "5–7 year warranty on every wooden frame." },
          { I: Heart, t: "Made in India", d: "100% manufactured by Indian artisans." },
          { I: Users, t: "10K+ Homes", d: "Trusted across 200+ Indian cities." },
        ].map(v => (
          <div key={v.t} className="bg-card rounded-2xl p-7 text-center shadow-card">
            <v.I className="mx-auto text-accent" size={32} />
            <h3 className="font-serif text-xl font-bold text-primary mt-3">{v.t}</h3>
            <p className="text-sm text-muted-foreground mt-2">{v.d}</p>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default About;
