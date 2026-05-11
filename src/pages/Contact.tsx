import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:noemail@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client…");
  };
  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold text-primary">Get in Touch</h1>
        <p className="text-muted-foreground mt-3">We'd love to hear from you. Drop us a line below.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-5">
          {[
            { I: MapPin, t: "Visit Us", d: "Bengaluru, Karnataka, India" },
            { I: Phone, t: "Call Us", d: "+91 1234567890" },
            { I: Mail, t: "Email Us", d: "noemail@gmail.com" },
          ].map(c => (
            <div key={c.t} className="flex gap-4 p-6 bg-card rounded-2xl shadow-card">
              <div className="w-12 h-12 rounded-full gradient-accent text-accent-foreground flex items-center justify-center shrink-0"><c.I size={20} /></div>
              <div>
                <h3 className="font-semibold text-primary">{c.t}</h3>
                <p className="text-muted-foreground text-sm mt-1">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="bg-card rounded-2xl p-8 shadow-card space-y-4">
          <div>
            <label className="text-sm font-semibold text-primary">Name</label>
            <input required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-accent" />
          </div>
          <div>
            <label className="text-sm font-semibold text-primary">Email</label>
            <input type="email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-accent" />
          </div>
          <div>
            <label className="text-sm font-semibold text-primary">Message</label>
            <textarea required rows={5} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-background outline-none focus:border-accent" />
          </div>
          <button className="w-full bg-accent text-accent-foreground py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
